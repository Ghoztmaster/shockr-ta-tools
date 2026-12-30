// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
// Portions derived from blacha/st (Shockr Tools), Copyright (c) 2020 Blayne Chard, MIT; see NOTICE.
/**
 * layout-scanner.js — scan nearby FG base layouts and POST to alliance server.
 *
 * - Only scans when player is truly idle (20 min inactive)
 * - Paused while the player's own status is "Online" (lib/online-state.js):
 *   no new automatic batch starts and a running one stops at its next base;
 *   resumes on Away/Offline. Manual /st scan is never paused
 * - Manual scan via /st scan (always works)
 * - Restores original city view after scanning
 * - 100 ms between base scans on the world map, 2 s in any other view
 *   (there set_CurrentCityId swaps the displayed base - avoids flicker)
 * - Skips if player is in a base/battle view
 * - Waits while another scanner (AllianceScanner, another script) uses the current city
 *
 * Config keys:
 *   api.url  — server URL (e.g. https://packetlab.nl/shockr)
 *   api.key  — alliance API key
 */
import { chatMessage } from '../lib/main.js';
import { t } from '../lib/i18n.js';
import { textWithGuide } from '../lib/guide-link.js';
import { getAllNearbyObjects, waitForCity } from '../lib/city-util.js';
import { extractScan, scanDelayMs, acquireScanLock, releaseScanLock, scanBlocker, waitForScanLock, restoreCity } from '../lib/scanner-util.js';

const SCAN_INTERVAL_MS = 3600000; // re-scan every 60 minutes when idle

/** Local version cache to avoid re-scanning identical bases. */
const scannedVersions = new Map();
const MAX_CACHED_VERSIONS = 500;   // cap the cache; oldest entries drop first

export class LayoutScanner {
    /** Short description for `/st help`. */
    get description() { return t('descLayoutScanner'); }

    constructor(config, cli, apiClient, idleDetect, onlineWatch) {
        this.name = 'LayoutScanner';
        this.config = config;
        this.cli = cli;
        this.api = apiClient;
        this.idle = idleDetect;
        this.online = onlineWatch;
        this.running = false;
        this._scanning = false;
        this._scanInterval = null;
    }

    async start() {
        // Register CLI command first — works even without API config
        this.cli.register('scan', () => {
            if (!this.api.isConfigured) {
                chatMessage(`[ST] ${t('scanNotConfigured')}`);
                return;
            }
            if (this._scanning) {
                chatMessage(`[ST] ${t('scanInProgress')}`);
                return;
            }
            const holder = scanBlocker();
            if (holder) {
                chatMessage(`[ST] ${t('allianceScanLocked', { holder })}`);
                return;
            }
            chatMessage(`[ST] ${t('scanManualStarted')}`);
            this.scanAll({ manual: true });
        });

        if (!this.api.isConfigured) {
            console.log('[ST] LayoutScanner: no API configured — scanner inactive');
            chatMessage(`[ST] ${textWithGuide('scanNoServer')}`);
            this.running = true;
            return;
        }

        // Show consent notice on first enable
        const consentShown = this.config.get('layoutscanner.consent', false);
        if (!consentShown) {
            chatMessage(`[ST] ${t('scanConsent', { url: this.api._url })}`);
            this.config.set('layoutscanner.consent', true);
        }

        // Only scan on idle — never immediately
        this.idle.on('idle', () => this._autoScan());
        this.online.on('resume', () => this._autoScan());
        this._scanInterval = setInterval(() => this._autoScan(), SCAN_INTERVAL_MS);

        this.running = true;
        console.log('[ST] LayoutScanner: started (server: ' + this.api._url + ')');
    }

    stop() {
        this.running = false;
        this.cli.unregister('scan');
        if (this._scanInterval) {
            clearInterval(this._scanInterval);
            this._scanInterval = null;
        }
    }

    /** Automatic trigger: only when idle and not paused by the online status. */
    async _autoScan() {
        const allowed = () => this.running && this.idle.isIdle && !this.online.isPaused;
        if (!allowed() || this._scanning) return;
        if (scanBlocker() && !await waitForScanLock(allowed)) return;
        this.scanAll({ manual: false });
    }

    /** Scan all nearby FG objects. */
    async scanAll({ manual = false } = {}) {
        if (this._scanning) return;
        if (!this.api.isConfigured) return;
        if (!acquireScanLock(this.name)) return;

        this._scanning = true;
        /** window.__stScannerActive = true; */
        const startTime = Date.now();
        let scanned = 0;
        let skipped = 0;
        let aborted = false;
        let loaded = 0;
        let loadMs = 0;
        let loadFailed = 0;

        // Remember current city so we can restore it after scanning
        let originalCityId = null;
        let lastLoadedId = null;
        try {
            const cities = ClientLib.Data.MainData.GetInstance().get_Cities();
            originalCityId = cities.get_CurrentCityId();
        } catch { /* ignore */ }

        try {
            const nearbyObjects = getAllNearbyObjects();

            for (const obj of nearbyObjects) {
                // Automatic batches stop as soon as the player is Online
                if (!manual && this.online.isPaused) {
                    aborted = true;
                    break;
                }

                // Only NPC bases and camps (type 2 = NPCBase, type 3 = NPCCamp)
                if (obj.object.Type !== 2 && obj.object.Type !== 3) continue;

                // Skip destroyed camps
                if (typeof obj.object.$CampType !== 'undefined' && obj.object.$CampType === 0) continue;

                const cityId = obj.id;

                // Quick version check before loading the city
                // (avoid switching view if we already have this version)
                try {
                    const existingCity = ClientLib.Data.MainData.GetInstance().get_Cities().GetCity(cityId);
                    if (existingCity) {
                        const version = existingCity.get_Version();
                        if (scannedVersions.get(cityId) === version) {
                            skipped++;
                            continue;
                        }
                    }
                } catch { /* continue with full load */ }

                // Load city data
                const cities = ClientLib.Data.MainData.GetInstance().get_Cities();
                cities.set_CurrentCityId(cityId);
                lastLoadedId = cityId;

                const loadStart = Date.now();
                const city = await waitForCity(cityId);
                if (!city) { loadFailed++; continue; }
                loadMs += Date.now() - loadStart;
                loaded++;

                // Version-based dedup (double check after load)
                const version = city.get_Version();
                if (scannedVersions.get(cityId) === version) {
                    skipped++;
                    continue;
                }

                // Extract and send
                const payload = extractScan(city);
                if (!payload) continue;

                this.api.send(payload);
                scannedVersions.set(cityId, version);
                if (scannedVersions.size > MAX_CACHED_VERSIONS) {
                    const excess = scannedVersions.size - MAX_CACHED_VERSIONS;
                    let i = 0;
                    for (const key of scannedVersions.keys()) {
                        if (i++ >= excess) break;
                        scannedVersions.delete(key);
                    }
                }
                scanned++;

                await sleep(scanDelayMs());
            }

            // Flush remaining
            await this.api.flush();

            const duration = ((Date.now() - startTime) / 1000).toFixed(1);
            if (scanned > 0) {
                chatMessage(`[ST] ${t('scanComplete', { scanned, skipped, duration })}`);
            }
            console.log(`[ST] LayoutScanner: ${scanned} sent, ${skipped} skipped, ${duration}s, city load avg ${loaded ? Math.round(loadMs / loaded) : '-'} ms (${loadFailed} not loaded)${aborted ? ' (aborted: player online)' : ''}`);

        } catch (e) {
            console.error('[ST] LayoutScanner error:', e);
            chatMessage(`[ST] ${t('scanFailed', { error: e.message })}`);
        } finally {
            // Restore original city view
            restoreCity(originalCityId, lastLoadedId);
            // window.__stScannerActive = false;
            this._scanning = false;
            releaseScanLock(this.name);
        }
    }
}

function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}
