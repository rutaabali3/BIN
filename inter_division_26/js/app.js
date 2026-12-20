/**
 * ═══════════════════════════════════════════════════════════════════
 *  Sports Memories Gallery – app.js
 *  Production-ready, client-side-only photo & video gallery
 *  Technologies: Vanilla JS + Bootstrap 5.3.3
 * ═══════════════════════════════════════════════════════════════════
 */

'use strict';

/* ═══════════════════════════════════════════════════════════════════
   1. MEDIA CATALOGUE  – auto-generated from ./media/ contents
      src paths use encodeURIComponent so spaces in filenames work.
      To add more files: copy a block and update src/filename/date.
   ═══════════════════════════════════════════════════════════════════ */
const MEDIA_CATALOGUE = [
    // ── PHOTOS (324 files) ──────────────────────────────────────────
    { id: 1, type: 'photo', src: 'media/1795806996362.avif', filename: '1795806996362.avif', date: '2026-11-28' },
    { id: 2, type: 'photo', src: 'media/1795806996375.avif', filename: '1795806996375.avif', date: '2026-11-28' },
    { id: 3, type: 'photo', src: 'media/1795806996384.avif', filename: '1795806996384.avif', date: '2026-11-28' },
    { id: 4, type: 'photo', src: 'media/1795806996413.avif', filename: '1795806996413.avif', date: '2026-11-28' },
    { id: 5, type: 'photo', src: 'media/1795806996430.avif', filename: '1795806996430.avif', date: '2026-11-28' },
    { id: 6, type: 'photo', src: 'media/1795806996449.avif', filename: '1795806996449.avif', date: '2026-11-28' },
    { id: 7, type: 'photo', src: 'media/1795806996458.avif', filename: '1795806996458.avif', date: '2026-11-28' },
    { id: 8, type: 'photo', src: 'media/1795806996469.avif', filename: '1795806996469.avif', date: '2026-11-28' },
    { id: 9, type: 'photo', src: 'media/1795806996481.avif', filename: '1795806996481.avif', date: '2026-11-28' },
    { id: 10, type: 'photo', src: 'media/1795806996490.avif', filename: '1795806996490.avif', date: '2026-11-28' },
    { id: 11, type: 'photo', src: 'media/1795806996500.avif', filename: '1795806996500.avif', date: '2026-11-28' },
    { id: 12, type: 'photo', src: 'media/1795806996508.avif', filename: '1795806996508.avif', date: '2026-11-28' },
    { id: 13, type: 'photo', src: 'media/1795806996515.avif', filename: '1795806996515.avif', date: '2026-11-28' },
    { id: 14, type: 'photo', src: 'media/1795806996523.avif', filename: '1795806996523.avif', date: '2026-11-28' },
    { id: 15, type: 'photo', src: 'media/1795806996530.avif', filename: '1795806996530.avif', date: '2026-11-28' },
    { id: 16, type: 'photo', src: 'media/1795806996537.avif', filename: '1795806996537.avif', date: '2026-11-28' },
    { id: 17, type: 'photo', src: 'media/1795806996545.avif', filename: '1795806996545.avif', date: '2026-11-28' },
    { id: 18, type: 'photo', src: 'media/1795806996553.avif', filename: '1795806996553.avif', date: '2026-11-28' },
    { id: 19, type: 'photo', src: 'media/1795806996560.avif', filename: '1795806996560.avif', date: '2026-11-28' },
    { id: 20, type: 'photo', src: 'media/1795806996569.avif', filename: '1795806996569.avif', date: '2026-11-28' },
    { id: 21, type: 'photo', src: 'media/1795806996578.avif', filename: '1795806996578.avif', date: '2026-11-28' },
    { id: 22, type: 'photo', src: 'media/1795806996588.avif', filename: '1795806996588.avif', date: '2026-11-28' },
    { id: 23, type: 'photo', src: 'media/1795806996595.avif', filename: '1795806996595.avif', date: '2026-11-28' },
    { id: 24, type: 'photo', src: 'media/1795806996603.avif', filename: '1795806996603.avif', date: '2026-11-28' },
    { id: 25, type: 'photo', src: 'media/1795806996610.avif', filename: '1795806996610.avif', date: '2026-11-28' },
    { id: 26, type: 'photo', src: 'media/1795806996617.avif', filename: '1795806996617.avif', date: '2026-11-28' },
    { id: 27, type: 'photo', src: 'media/1795806996625.avif', filename: '1795806996625.avif', date: '2026-11-28' },
    { id: 28, type: 'photo', src: 'media/1795806996632.avif', filename: '1795806996632.avif', date: '2026-11-28' },
    { id: 29, type: 'photo', src: 'media/1795806996640.avif', filename: '1795806996640.avif', date: '2026-11-28' },
    { id: 30, type: 'photo', src: 'media/1795806996649.avif', filename: '1795806996649.avif', date: '2026-11-28' },
    { id: 31, type: 'photo', src: 'media/1795806996693.avif', filename: '1795806996693.avif', date: '2026-11-28' },
    { id: 32, type: 'photo', src: 'media/1795806996753.avif', filename: '1795806996753.avif', date: '2026-11-28' },
    { id: 33, type: 'photo', src: 'media/1795806996787.avif', filename: '1795806996787.avif', date: '2026-11-28' },
    { id: 34, type: 'photo', src: 'media/1795806996795.avif', filename: '1795806996795.avif', date: '2026-11-28' },
    { id: 35, type: 'photo', src: 'media/1795806996803.avif', filename: '1795806996803.avif', date: '2026-11-28' },
    { id: 36, type: 'photo', src: 'media/1795806996818.avif', filename: '1795806996818.avif', date: '2026-11-28' },
    { id: 37, type: 'photo', src: 'media/1795806996827.avif', filename: '1795806996827.avif', date: '2026-11-28' },
    { id: 38, type: 'photo', src: 'media/1795806996835.avif', filename: '1795806996835.avif', date: '2026-11-28' },
    { id: 39, type: 'photo', src: 'media/1795806996843.avif', filename: '1795806996843.avif', date: '2026-11-28' },
    { id: 40, type: 'photo', src: 'media/1795806996852.avif', filename: '1795806996852.avif', date: '2026-11-28' },
    { id: 41, type: 'photo', src: 'media/1795806996860.avif', filename: '1795806996860.avif', date: '2026-11-28' },
    { id: 42, type: 'photo', src: 'media/1795806996867.avif', filename: '1795806996867.avif', date: '2026-11-28' },
    { id: 43, type: 'photo', src: 'media/1795806996878.avif', filename: '1795806996878.avif', date: '2026-11-28' },
    { id: 44, type: 'photo', src: 'media/1795806996885.avif', filename: '1795806996885.avif', date: '2026-11-28' },
    { id: 45, type: 'photo', src: 'media/1795806996892.avif', filename: '1795806996892.avif', date: '2026-11-28' },
    { id: 46, type: 'photo', src: 'media/1795806996899.avif', filename: '1795806996899.avif', date: '2026-11-28' },
    { id: 47, type: 'photo', src: 'media/1795806996909.avif', filename: '1795806996909.avif', date: '2026-11-28' },
    { id: 48, type: 'photo', src: 'media/1795806996917.avif', filename: '1795806996917.avif', date: '2026-11-28' },
    { id: 49, type: 'photo', src: 'media/1795806996940.avif', filename: '1795806996940.avif', date: '2026-11-28' },
    { id: 50, type: 'photo', src: 'media/1795806996952.avif', filename: '1795806996952.avif', date: '2026-11-28' },
    { id: 51, type: 'photo', src: 'media/1795806996963.avif', filename: '1795806996963.avif', date: '2026-11-28' },
    { id: 52, type: 'photo', src: 'media/1795806996972.avif', filename: '1795806996972.avif', date: '2026-11-28' },
    { id: 53, type: 'photo', src: 'media/1795806997022.avif', filename: '1795806997022.avif', date: '2026-11-28' },
    { id: 54, type: 'photo', src: 'media/1795806997031.avif', filename: '1795806997031.avif', date: '2026-11-28' },
    { id: 55, type: 'photo', src: 'media/1795806997045.avif', filename: '1795806997045.avif', date: '2026-11-28' },
    { id: 56, type: 'photo', src: 'media/1795806997057.avif', filename: '1795806997057.avif', date: '2026-11-28' },
    { id: 57, type: 'photo', src: 'media/1795806997071.avif', filename: '1795806997071.avif', date: '2026-11-28' },
    { id: 58, type: 'photo', src: 'media/1795806997080.avif', filename: '1795806997080.avif', date: '2026-11-28' },
    { id: 59, type: 'photo', src: 'media/1795806997107.avif', filename: '1795806997107.avif', date: '2026-11-28' },
    { id: 60, type: 'photo', src: 'media/1795806997115.avif', filename: '1795806997115.avif', date: '2026-11-28' },
    { id: 61, type: 'photo', src: 'media/1795806997124.avif', filename: '1795806997124.avif', date: '2026-11-28' },
    { id: 62, type: 'photo', src: 'media/1795806997131.avif', filename: '1795806997131.avif', date: '2026-11-28' },
    { id: 63, type: 'photo', src: 'media/1795806997138.avif', filename: '1795806997138.avif', date: '2026-11-28' },
    { id: 64, type: 'photo', src: 'media/1795806997145.avif', filename: '1795806997145.avif', date: '2026-11-28' },
    { id: 65, type: 'photo', src: 'media/1795806997152.avif', filename: '1795806997152.avif', date: '2026-11-28' },
    { id: 66, type: 'photo', src: 'media/1795806997160.avif', filename: '1795806997160.avif', date: '2026-11-28' },
    { id: 67, type: 'photo', src: 'media/1795806997167.avif', filename: '1795806997167.avif', date: '2026-11-28' },
    { id: 68, type: 'photo', src: 'media/1795806997179.avif', filename: '1795806997179.avif', date: '2026-11-28' },
    { id: 69, type: 'photo', src: 'media/1795806997187.avif', filename: '1795806997187.avif', date: '2026-11-28' },
    { id: 70, type: 'photo', src: 'media/1795806997194.avif', filename: '1795806997194.avif', date: '2026-11-28' },
    { id: 71, type: 'photo', src: 'media/1795806997200.avif', filename: '1795806997200.avif', date: '2026-11-28' },
    { id: 72, type: 'photo', src: 'media/1795806997229.avif', filename: '1795806997229.avif', date: '2026-11-28' },
    { id: 73, type: 'photo', src: 'media/1795806997237.avif', filename: '1795806997237.avif', date: '2026-11-28' },
    { id: 74, type: 'photo', src: 'media/1795806997246.avif', filename: '1795806997246.avif', date: '2026-11-28' },
    { id: 75, type: 'photo', src: 'media/1795806997253.avif', filename: '1795806997253.avif', date: '2026-11-28' },
    { id: 76, type: 'photo', src: 'media/1795806997260.avif', filename: '1795806997260.avif', date: '2026-11-28' },
    { id: 77, type: 'photo', src: 'media/1795806997267.avif', filename: '1795806997267.avif', date: '2026-11-28' },
    { id: 78, type: 'photo', src: 'media/1795806997274.avif', filename: '1795806997274.avif', date: '2026-11-28' },
    { id: 79, type: 'photo', src: 'media/1795806997281.avif', filename: '1795806997281.avif', date: '2026-11-28' },
    { id: 80, type: 'photo', src: 'media/1795806997289.avif', filename: '1795806997289.avif', date: '2026-11-28' },
    { id: 81, type: 'photo', src: 'media/1795806997297.avif', filename: '1795806997297.avif', date: '2026-11-28' },
    { id: 82, type: 'photo', src: 'media/1795806997304.avif', filename: '1795806997304.avif', date: '2026-11-28' },
    { id: 83, type: 'photo', src: 'media/1795806997311.avif', filename: '1795806997311.avif', date: '2026-11-28' },
    { id: 84, type: 'photo', src: 'media/1795806997336.avif', filename: '1795806997336.avif', date: '2026-11-28' },
    { id: 85, type: 'photo', src: 'media/1795806997344.avif', filename: '1795806997344.avif', date: '2026-11-28' },
    { id: 86, type: 'photo', src: 'media/1795806997350.avif', filename: '1795806997350.avif', date: '2026-11-28' },
    { id: 87, type: 'photo', src: 'media/1795806997358.avif', filename: '1795806997358.avif', date: '2026-11-28' },
    { id: 88, type: 'photo', src: 'media/1795806997365.avif', filename: '1795806997365.avif', date: '2026-11-28' },
    { id: 89, type: 'photo', src: 'media/1795806997371.avif', filename: '1795806997371.avif', date: '2026-11-28' },
    { id: 90, type: 'photo', src: 'media/1795806997379.avif', filename: '1795806997379.avif', date: '2026-11-28' },
    { id: 91, type: 'photo', src: 'media/1795806997386.avif', filename: '1795806997386.avif', date: '2026-11-28' },
    { id: 92, type: 'photo', src: 'media/1795806997394.avif', filename: '1795806997394.avif', date: '2026-11-28' },
    { id: 93, type: 'photo', src: 'media/1795806997403.avif', filename: '1795806997403.avif', date: '2026-11-28' },
    { id: 94, type: 'photo', src: 'media/1795806997410.avif', filename: '1795806997410.avif', date: '2026-11-28' },
    { id: 95, type: 'photo', src: 'media/1795806997417.avif', filename: '1795806997417.avif', date: '2026-11-28' },
    { id: 96, type: 'photo', src: 'media/1795806997424.avif', filename: '1795806997424.avif', date: '2026-11-28' },
    { id: 97, type: 'photo', src: 'media/1795806997431.avif', filename: '1795806997431.avif', date: '2026-11-28' },
    { id: 98, type: 'photo', src: 'media/1795806997438.avif', filename: '1795806997438.avif', date: '2026-11-28' },
    { id: 99, type: 'photo', src: 'media/1795806997446.avif', filename: '1795806997446.avif', date: '2026-11-28' },
    { id: 100, type: 'photo', src: 'media/1795806997457.avif', filename: '1795806997457.avif', date: '2026-11-28' },
    { id: 101, type: 'photo', src: 'media/1795806997464.avif', filename: '1795806997464.avif', date: '2026-11-28' },
    { id: 102, type: 'photo', src: 'media/1795806997473.avif', filename: '1795806997473.avif', date: '2026-11-28' },
    { id: 103, type: 'photo', src: 'media/1795806997481.avif', filename: '1795806997481.avif', date: '2026-11-28' },
    { id: 104, type: 'photo', src: 'media/1795806997490.avif', filename: '1795806997490.avif', date: '2026-11-28' },
    { id: 105, type: 'photo', src: 'media/1795806997500.avif', filename: '1795806997500.avif', date: '2026-11-28' },
    { id: 106, type: 'photo', src: 'media/1795806997509.avif', filename: '1795806997509.avif', date: '2026-11-28' },
    { id: 107, type: 'photo', src: 'media/1795806997521.avif', filename: '1795806997521.avif', date: '2026-11-28' },
    { id: 108, type: 'photo', src: 'media/1795806997541.avif', filename: '1795806997541.avif', date: '2026-11-28' },
    { id: 109, type: 'photo', src: 'media/1795806997564.avif', filename: '1795806997564.avif', date: '2026-11-28' },
    { id: 110, type: 'photo', src: 'media/1795806997599.avif', filename: '1795806997599.avif', date: '2026-11-28' },
    { id: 111, type: 'photo', src: 'media/1795806997621.avif', filename: '1795806997621.avif', date: '2026-11-28' },
    { id: 112, type: 'photo', src: 'media/1795806997643.avif', filename: '1795806997643.avif', date: '2026-11-28' },
    { id: 113, type: 'photo', src: 'media/1795806997650.avif', filename: '1795806997650.avif', date: '2026-11-28' },
    { id: 114, type: 'photo', src: 'media/1795806997659.avif', filename: '1795806997659.avif', date: '2026-11-28' },
    { id: 115, type: 'photo', src: 'media/1795806997667.avif', filename: '1795806997667.avif', date: '2026-11-28' },
    { id: 116, type: 'photo', src: 'media/1795806997674.avif', filename: '1795806997674.avif', date: '2026-11-28' },
    { id: 117, type: 'photo', src: 'media/1795806997683.avif', filename: '1795806997683.avif', date: '2026-11-28' },
    { id: 118, type: 'photo', src: 'media/1795806997691.avif', filename: '1795806997691.avif', date: '2026-11-28' },
    { id: 119, type: 'photo', src: 'media/1795806997697.avif', filename: '1795806997697.avif', date: '2026-11-28' },
    { id: 120, type: 'photo', src: 'media/1795806997705.avif', filename: '1795806997705.avif', date: '2026-11-28' },
    { id: 121, type: 'photo', src: 'media/1795806997712.avif', filename: '1795806997712.avif', date: '2026-11-28' },
    { id: 122, type: 'photo', src: 'media/1795806997719.avif', filename: '1795806997719.avif', date: '2026-11-28' },
    { id: 123, type: 'photo', src: 'media/1795806997726.avif', filename: '1795806997726.avif', date: '2026-11-28' },
    { id: 124, type: 'photo', src: 'media/1795806997733.avif', filename: '1795806997733.avif', date: '2026-11-28' },
    { id: 125, type: 'photo', src: 'media/1795806997741.avif', filename: '1795806997741.avif', date: '2026-11-28' },
    { id: 126, type: 'photo', src: 'media/1795806997749.avif', filename: '1795806997749.avif', date: '2026-11-28' },
    { id: 127, type: 'photo', src: 'media/1795806997757.avif', filename: '1795806997757.avif', date: '2026-11-28' },
    { id: 128, type: 'photo', src: 'media/1795806997764.avif', filename: '1795806997764.avif', date: '2026-11-28' },
    { id: 129, type: 'photo', src: 'media/1795806997778.avif', filename: '1795806997778.avif', date: '2026-11-28' },
    { id: 130, type: 'photo', src: 'media/1795806997785.avif', filename: '1795806997785.avif', date: '2026-11-28' },
    { id: 131, type: 'photo', src: 'media/1795806997792.avif', filename: '1795806997792.avif', date: '2026-11-28' },
    { id: 132, type: 'photo', src: 'media/1795806997799.avif', filename: '1795806997799.avif', date: '2026-11-28' },
    { id: 133, type: 'photo', src: 'media/1795806997806.avif', filename: '1795806997806.avif', date: '2026-11-28' },
    { id: 134, type: 'photo', src: 'media/1795806997813.avif', filename: '1795806997813.avif', date: '2026-11-28' },
    { id: 135, type: 'photo', src: 'media/1795806997819.avif', filename: '1795806997819.avif', date: '2026-11-28' },
    { id: 136, type: 'photo', src: 'media/1795806997826.avif', filename: '1795806997826.avif', date: '2026-11-28' },
    { id: 137, type: 'photo', src: 'media/1795806997833.avif', filename: '1795806997833.avif', date: '2026-11-28' },
    { id: 138, type: 'photo', src: 'media/1795806997840.avif', filename: '1795806997840.avif', date: '2026-11-28' },
    { id: 139, type: 'photo', src: 'media/1795806997860.avif', filename: '1795806997860.avif', date: '2026-11-28' },
    { id: 140, type: 'photo', src: 'media/1795806997867.avif', filename: '1795806997867.avif', date: '2026-11-28' },
    { id: 141, type: 'photo', src: 'media/1795806997874.avif', filename: '1795806997874.avif', date: '2026-11-28' },
    { id: 142, type: 'photo', src: 'media/1795806997882.avif', filename: '1795806997882.avif', date: '2026-11-28' },
    { id: 143, type: 'photo', src: 'media/1795806997896.avif', filename: '1795806997896.avif', date: '2026-11-28' },
    { id: 144, type: 'photo', src: 'media/1795806997904.avif', filename: '1795806997904.avif', date: '2026-11-28' },
    { id: 145, type: 'photo', src: 'media/1795806997982.avif', filename: '1795806997982.avif', date: '2026-11-28' },
    { id: 146, type: 'photo', src: 'media/1795806998005.avif', filename: '1795806998005.avif', date: '2026-11-28' },
    { id: 147, type: 'photo', src: 'media/1795806998013.avif', filename: '1795806998013.avif', date: '2026-11-28' },
    { id: 148, type: 'photo', src: 'media/1795806998021.avif', filename: '1795806998021.avif', date: '2026-11-28' },
    { id: 149, type: 'photo', src: 'media/1795806998028.avif', filename: '1795806998028.avif', date: '2026-11-28' },
    { id: 150, type: 'photo', src: 'media/1795806998036.avif', filename: '1795806998036.avif', date: '2026-11-28' },
    { id: 151, type: 'photo', src: 'media/1795806998044.avif', filename: '1795806998044.avif', date: '2026-11-28' },
    { id: 152, type: 'photo', src: 'media/1795806998075.avif', filename: '1795806998075.avif', date: '2026-11-28' },
    { id: 153, type: 'photo', src: 'media/1795806998082.avif', filename: '1795806998082.avif', date: '2026-11-28' },
    { id: 154, type: 'photo', src: 'media/1795806998094.avif', filename: '1795806998094.avif', date: '2026-11-28' },
    { id: 155, type: 'photo', src: 'media/1795806998103.avif', filename: '1795806998103.avif', date: '2026-11-28' },
    { id: 156, type: 'photo', src: 'media/1795806998111.avif', filename: '1795806998111.avif', date: '2026-11-28' },
    { id: 157, type: 'photo', src: 'media/1795806998118.avif', filename: '1795806998118.avif', date: '2026-11-28' },
    { id: 158, type: 'photo', src: 'media/1795806998125.avif', filename: '1795806998125.avif', date: '2026-11-28' },
    { id: 159, type: 'photo', src: 'media/1795806998138.avif', filename: '1795806998138.avif', date: '2026-11-28' },
    { id: 160, type: 'photo', src: 'media/1795806998166.avif', filename: '1795806998166.avif', date: '2026-11-28' },
    { id: 161, type: 'photo', src: 'media/1795806998173.avif', filename: '1795806998173.avif', date: '2026-11-28' },
    { id: 162, type: 'photo', src: 'media/1795806998180.avif', filename: '1795806998180.avif', date: '2026-11-28' },
    { id: 163, type: 'photo', src: 'media/1795806998187.avif', filename: '1795806998187.avif', date: '2026-11-28' },
    { id: 164, type: 'photo', src: 'media/1795806998194.avif', filename: '1795806998194.avif', date: '2026-11-28' },
    { id: 165, type: 'photo', src: 'media/1795806998201.avif', filename: '1795806998201.avif', date: '2026-11-28' },
    { id: 166, type: 'photo', src: 'media/1795806998208.avif', filename: '1795806998208.avif', date: '2026-11-28' },
    { id: 167, type: 'photo', src: 'media/1795806998214.avif', filename: '1795806998214.avif', date: '2026-11-28' },
    { id: 168, type: 'photo', src: 'media/1795806998221.avif', filename: '1795806998221.avif', date: '2026-11-28' },
    { id: 169, type: 'photo', src: 'media/1795806998236.avif', filename: '1795806998236.avif', date: '2026-11-28' },
    { id: 170, type: 'photo', src: 'media/1795806998243.avif', filename: '1795806998243.avif', date: '2026-11-28' },
    { id: 171, type: 'photo', src: 'media/1795806998256.avif', filename: '1795806998256.avif', date: '2026-11-28' },
    { id: 172, type: 'photo', src: 'media/1795806998263.avif', filename: '1795806998263.avif', date: '2026-11-28' },
    { id: 173, type: 'photo', src: 'media/1795806998270.avif', filename: '1795806998270.avif', date: '2026-11-28' },
    { id: 174, type: 'photo', src: 'media/1795806998277.avif', filename: '1795806998277.avif', date: '2026-11-28' },
    { id: 175, type: 'photo', src: 'media/1795806998285.avif', filename: '1795806998285.avif', date: '2026-11-28' },
    { id: 176, type: 'photo', src: 'media/1795806998292.avif', filename: '1795806998292.avif', date: '2026-11-28' },
    { id: 177, type: 'photo', src: 'media/1795806998301.avif', filename: '1795806998301.avif', date: '2026-11-28' },
    { id: 178, type: 'photo', src: 'media/1795806998307.avif', filename: '1795806998307.avif', date: '2026-11-28' },
    { id: 179, type: 'photo', src: 'media/1795806998315.avif', filename: '1795806998315.avif', date: '2026-11-28' },
    { id: 180, type: 'photo', src: 'media/1795806998322.avif', filename: '1795806998322.avif', date: '2026-11-28' },
    { id: 181, type: 'photo', src: 'media/1795806998329.avif', filename: '1795806998329.avif', date: '2026-11-28' },
    { id: 182, type: 'photo', src: 'media/1795806998335.avif', filename: '1795806998335.avif', date: '2026-11-28' },
    { id: 183, type: 'photo', src: 'media/1795806998343.avif', filename: '1795806998343.avif', date: '2026-11-28' },
    { id: 184, type: 'photo', src: 'media/1795806998350.avif', filename: '1795806998350.avif', date: '2026-11-28' },
    { id: 185, type: 'photo', src: 'media/1795806998357.avif', filename: '1795806998357.avif', date: '2026-11-28' },
    { id: 186, type: 'photo', src: 'media/1795806998364.avif', filename: '1795806998364.avif', date: '2026-11-28' },
    { id: 187, type: 'photo', src: 'media/1795806998371.avif', filename: '1795806998371.avif', date: '2026-11-28' },
    { id: 188, type: 'photo', src: 'media/1795806998392.avif', filename: '1795806998392.avif', date: '2026-11-28' },
    { id: 189, type: 'photo', src: 'media/1795806998414.avif', filename: '1795806998414.avif', date: '2026-11-28' },
    { id: 190, type: 'photo', src: 'media/1795806998421.avif', filename: '1795806998421.avif', date: '2026-11-28' },
    { id: 191, type: 'photo', src: 'media/1795806998432.avif', filename: '1795806998432.avif', date: '2026-11-28' },
    { id: 192, type: 'photo', src: 'media/1795806998453.avif', filename: '1795806998453.avif', date: '2026-11-28' },
    { id: 193, type: 'photo', src: 'media/1795806998473.avif', filename: '1795806998473.avif', date: '2026-11-28' },
    { id: 194, type: 'photo', src: 'media/1795806998481.avif', filename: '1795806998481.avif', date: '2026-11-28' },
    { id: 195, type: 'photo', src: 'media/1795806998488.avif', filename: '1795806998488.avif', date: '2026-11-28' },
    { id: 196, type: 'photo', src: 'media/1795806998496.avif', filename: '1795806998496.avif', date: '2026-11-28' },
    { id: 197, type: 'photo', src: 'media/1795806998503.avif', filename: '1795806998503.avif', date: '2026-11-28' },
    { id: 198, type: 'photo', src: 'media/1795806998510.avif', filename: '1795806998510.avif', date: '2026-11-28' },
    { id: 199, type: 'photo', src: 'media/1795806998519.avif', filename: '1795806998519.avif', date: '2026-11-28' },
    { id: 200, type: 'photo', src: 'media/1795806998527.avif', filename: '1795806998527.avif', date: '2026-11-28' },
    { id: 201, type: 'photo', src: 'media/1795806998535.avif', filename: '1795806998535.avif', date: '2026-11-28' },
    { id: 202, type: 'photo', src: 'media/1795806998542.avif', filename: '1795806998542.avif', date: '2026-11-28' },
    { id: 203, type: 'photo', src: 'media/1795806998570.avif', filename: '1795806998570.avif', date: '2026-11-28' },
    { id: 204, type: 'photo', src: 'media/1795806998577.avif', filename: '1795806998577.avif', date: '2026-11-28' },
    { id: 205, type: 'photo', src: 'media/1795806998584.avif', filename: '1795806998584.avif', date: '2026-11-28' },
    { id: 206, type: 'photo', src: 'media/1795806998591.avif', filename: '1795806998591.avif', date: '2026-11-28' },
    { id: 207, type: 'photo', src: 'media/1795806998598.avif', filename: '1795806998598.avif', date: '2026-11-28' },
    { id: 208, type: 'photo', src: 'media/1795806998605.avif', filename: '1795806998605.avif', date: '2026-11-28' },
    { id: 209, type: 'photo', src: 'media/1795806998612.avif', filename: '1795806998612.avif', date: '2026-11-28' },
    { id: 210, type: 'photo', src: 'media/1795806998620.avif', filename: '1795806998620.avif', date: '2026-11-28' },
    { id: 211, type: 'photo', src: 'media/1795806998626.avif', filename: '1795806998626.avif', date: '2026-11-28' },
    { id: 212, type: 'photo', src: 'media/1795806998633.avif', filename: '1795806998633.avif', date: '2026-11-28' },
    { id: 213, type: 'photo', src: 'media/1795806998640.avif', filename: '1795806998640.avif', date: '2026-11-28' },
    { id: 214, type: 'photo', src: 'media/1795806998647.avif', filename: '1795806998647.avif', date: '2026-11-28' },
    { id: 215, type: 'photo', src: 'media/1795806998654.avif', filename: '1795806998654.avif', date: '2026-11-28' },
    { id: 216, type: 'photo', src: 'media/1795806998662.avif', filename: '1795806998662.avif', date: '2026-11-28' },
    { id: 217, type: 'photo', src: 'media/1795806998669.avif', filename: '1795806998669.avif', date: '2026-11-28' },
    { id: 218, type: 'photo', src: 'media/1795806998676.avif', filename: '1795806998676.avif', date: '2026-11-28' },
    { id: 219, type: 'photo', src: 'media/1795806998682.avif', filename: '1795806998682.avif', date: '2026-11-28' },
    { id: 220, type: 'photo', src: 'media/1795806998690.avif', filename: '1795806998690.avif', date: '2026-11-28' },
    { id: 221, type: 'photo', src: 'media/1795806998697.avif', filename: '1795806998697.avif', date: '2026-11-28' },
    { id: 222, type: 'photo', src: 'media/1795806998704.avif', filename: '1795806998704.avif', date: '2026-11-28' },
    { id: 223, type: 'photo', src: 'media/1795806998712.avif', filename: '1795806998712.avif', date: '2026-11-28' },
    { id: 224, type: 'photo', src: 'media/1795806998718.avif', filename: '1795806998718.avif', date: '2026-11-28' },
    { id: 225, type: 'photo', src: 'media/1795806998726.avif', filename: '1795806998726.avif', date: '2026-11-28' },
    { id: 226, type: 'photo', src: 'media/1795806998733.avif', filename: '1795806998733.avif', date: '2026-11-28' },
    { id: 227, type: 'photo', src: 'media/1795806998740.avif', filename: '1795806998740.avif', date: '2026-11-28' },
    { id: 228, type: 'photo', src: 'media/1795806998747.avif', filename: '1795806998747.avif', date: '2026-11-28' },
    { id: 229, type: 'photo', src: 'media/1795806998754.avif', filename: '1795806998754.avif', date: '2026-11-28' },
    { id: 230, type: 'photo', src: 'media/1795806998761.avif', filename: '1795806998761.avif', date: '2026-11-28' },
    { id: 231, type: 'photo', src: 'media/1795806998768.avif', filename: '1795806998768.avif', date: '2026-11-28' },
    { id: 232, type: 'photo', src: 'media/1795806998775.avif', filename: '1795806998775.avif', date: '2026-11-28' },
    { id: 233, type: 'photo', src: 'media/1795806998782.avif', filename: '1795806998782.avif', date: '2026-11-28' },
    { id: 234, type: 'photo', src: 'media/1795806998789.avif', filename: '1795806998789.avif', date: '2026-11-28' },
    { id: 235, type: 'photo', src: 'media/1795806998797.avif', filename: '1795806998797.avif', date: '2026-11-28' },
    { id: 236, type: 'photo', src: 'media/1795806998805.avif', filename: '1795806998805.avif', date: '2026-11-28' },
    { id: 237, type: 'photo', src: 'media/1795806998812.avif', filename: '1795806998812.avif', date: '2026-11-28' },
    { id: 238, type: 'photo', src: 'media/1795806998821.avif', filename: '1795806998821.avif', date: '2026-11-28' },
    { id: 239, type: 'photo', src: 'media/1795806998829.avif', filename: '1795806998829.avif', date: '2026-11-28' },
    { id: 240, type: 'photo', src: 'media/1795806998836.avif', filename: '1795806998836.avif', date: '2026-11-28' },
    { id: 241, type: 'photo', src: 'media/1795806998844.avif', filename: '1795806998844.avif', date: '2026-11-28' },
    { id: 242, type: 'photo', src: 'media/1795806998852.avif', filename: '1795806998852.avif', date: '2026-11-28' },
    { id: 243, type: 'photo', src: 'media/1795806998859.avif', filename: '1795806998859.avif', date: '2026-11-28' },
    { id: 244, type: 'photo', src: 'media/1795806998866.avif', filename: '1795806998866.avif', date: '2026-11-28' },
    { id: 245, type: 'photo', src: 'media/1795806998874.avif', filename: '1795806998874.avif', date: '2026-11-28' },
    { id: 246, type: 'photo', src: 'media/1795806998881.avif', filename: '1795806998881.avif', date: '2026-11-28' },
    { id: 247, type: 'photo', src: 'media/1795806998888.avif', filename: '1795806998888.avif', date: '2026-11-28' },
    { id: 248, type: 'photo', src: 'media/1795806998904.avif', filename: '1795806998904.avif', date: '2026-11-28' },
    { id: 249, type: 'photo', src: 'media/1795806998920.avif', filename: '1795806998920.avif', date: '2026-11-28' },
    { id: 250, type: 'photo', src: 'media/1795806998934.avif', filename: '1795806998934.avif', date: '2026-11-28' },
    { id: 251, type: 'photo', src: 'media/1795806998942.avif', filename: '1795806998942.avif', date: '2026-11-28' },
    { id: 252, type: 'photo', src: 'media/1795806998956.avif', filename: '1795806998956.avif', date: '2026-11-28' },
    { id: 253, type: 'photo', src: 'media/1795806998962.avif', filename: '1795806998962.avif', date: '2026-11-28' },
    { id: 254, type: 'photo', src: 'media/1795806998970.avif', filename: '1795806998970.avif', date: '2026-11-28' },
    { id: 255, type: 'photo', src: 'media/1795806998977.avif', filename: '1795806998977.avif', date: '2026-11-28' },
    { id: 256, type: 'photo', src: 'media/1795806998984.avif', filename: '1795806998984.avif', date: '2026-11-28' },
    { id: 257, type: 'photo', src: 'media/1795806998991.avif', filename: '1795806998991.avif', date: '2026-11-28' },
    { id: 258, type: 'photo', src: 'media/1795806998998.avif', filename: '1795806998998.avif', date: '2026-11-28' },
    { id: 259, type: 'photo', src: 'media/1795806999005.avif', filename: '1795806999005.avif', date: '2026-11-28' },
    { id: 260, type: 'photo', src: 'media/1795806999012.avif', filename: '1795806999012.avif', date: '2026-11-28' },
    { id: 261, type: 'photo', src: 'media/1795806999019.avif', filename: '1795806999019.avif', date: '2026-11-28' },
    { id: 262, type: 'photo', src: 'media/1795806999026.avif', filename: '1795806999026.avif', date: '2026-11-28' },
    { id: 263, type: 'photo', src: 'media/1795806999033.avif', filename: '1795806999033.avif', date: '2026-11-28' },
    { id: 264, type: 'photo', src: 'media/1795806999040.avif', filename: '1795806999040.avif', date: '2026-11-28' },
    { id: 265, type: 'photo', src: 'media/1795806999048.avif', filename: '1795806999048.avif', date: '2026-11-28' },
    { id: 266, type: 'photo', src: 'media/1795806999055.avif', filename: '1795806999055.avif', date: '2026-11-28' },
    { id: 267, type: 'photo', src: 'media/1795806999062.avif', filename: '1795806999062.avif', date: '2026-11-28' },
    { id: 268, type: 'photo', src: 'media/1795806999069.avif', filename: '1795806999069.avif', date: '2026-11-28' },
    { id: 269, type: 'photo', src: 'media/1795806999076.avif', filename: '1795806999076.avif', date: '2026-11-28' },
    { id: 270, type: 'photo', src: 'media/1795806999083.avif', filename: '1795806999083.avif', date: '2026-11-28' },
    { id: 271, type: 'photo', src: 'media/1795806999090.avif', filename: '1795806999090.avif', date: '2026-11-28' },
    { id: 272, type: 'photo', src: 'media/1795806999097.avif', filename: '1795806999097.avif', date: '2026-11-28' },
    { id: 273, type: 'photo', src: 'media/1795806999104.avif', filename: '1795806999104.avif', date: '2026-11-28' },
    { id: 274, type: 'photo', src: 'media/1795806999111.avif', filename: '1795806999111.avif', date: '2026-11-28' },
    { id: 275, type: 'photo', src: 'media/1795806999118.avif', filename: '1795806999118.avif', date: '2026-11-28' },
    { id: 276, type: 'photo', src: 'media/1795806999153.avif', filename: '1795806999153.avif', date: '2026-11-28' },
    { id: 277, type: 'photo', src: 'media/1795806999169.avif', filename: '1795806999169.avif', date: '2026-11-28' },
    { id: 278, type: 'photo', src: 'media/1795806999176.avif', filename: '1795806999176.avif', date: '2026-11-28' },
    { id: 279, type: 'photo', src: 'media/1795806999184.avif', filename: '1795806999184.avif', date: '2026-11-28' },
    { id: 280, type: 'photo', src: 'media/1795806999192.avif', filename: '1795806999192.avif', date: '2026-11-28' },
    { id: 281, type: 'photo', src: 'media/1795806999199.avif', filename: '1795806999199.avif', date: '2026-11-28' },
    { id: 282, type: 'photo', src: 'media/1795806999207.avif', filename: '1795806999207.avif', date: '2026-11-28' },
    { id: 283, type: 'photo', src: 'media/1795806999214.avif', filename: '1795806999214.avif', date: '2026-11-28' },
    { id: 284, type: 'photo', src: 'media/1795806999222.avif', filename: '1795806999222.avif', date: '2026-11-28' },
    { id: 285, type: 'photo', src: 'media/1795806999229.avif', filename: '1795806999229.avif', date: '2026-11-28' },
    { id: 286, type: 'photo', src: 'media/1795806999236.avif', filename: '1795806999236.avif', date: '2026-11-28' },
    { id: 287, type: 'photo', src: 'media/1795806999244.avif', filename: '1795806999244.avif', date: '2026-11-28' },
    { id: 288, type: 'photo', src: 'media/1795806999252.avif', filename: '1795806999252.avif', date: '2026-11-28' },
    { id: 289, type: 'photo', src: 'media/1795806999259.avif', filename: '1795806999259.avif', date: '2026-11-28' },
    { id: 290, type: 'photo', src: 'media/1795806999268.avif', filename: '1795806999268.avif', date: '2026-11-28' },
    { id: 291, type: 'photo', src: 'media/1795806999276.avif', filename: '1795806999276.avif', date: '2026-11-28' },
    { id: 292, type: 'photo', src: 'media/1795806999283.avif', filename: '1795806999283.avif', date: '2026-11-28' },
    { id: 293, type: 'photo', src: 'media/1795806999291.avif', filename: '1795806999291.avif', date: '2026-11-28' },
    { id: 294, type: 'photo', src: 'media/1795806999298.avif', filename: '1795806999298.avif', date: '2026-11-28' },
    { id: 295, type: 'photo', src: 'media/1795806999313.avif', filename: '1795806999313.avif', date: '2026-11-28' },
    { id: 296, type: 'photo', src: 'media/1795806999320.avif', filename: '1795806999320.avif', date: '2026-11-28' },
    { id: 297, type: 'photo', src: 'media/1795806999327.avif', filename: '1795806999327.avif', date: '2026-11-28' },
    { id: 298, type: 'photo', src: 'media/1795806999335.avif', filename: '1795806999335.avif', date: '2026-11-28' },
    { id: 299, type: 'photo', src: 'media/1795806999343.avif', filename: '1795806999343.avif', date: '2026-11-28' },
    { id: 300, type: 'photo', src: 'media/1795806999352.avif', filename: '1795806999352.avif', date: '2026-11-28' },
    { id: 301, type: 'photo', src: 'media/1795806999359.avif', filename: '1795806999359.avif', date: '2026-11-28' },
    { id: 302, type: 'photo', src: 'media/1795806999366.avif', filename: '1795806999366.avif', date: '2026-11-28' },
    { id: 303, type: 'photo', src: 'media/1795806999372.avif', filename: '1795806999372.avif', date: '2026-11-28' },
    { id: 304, type: 'photo', src: 'media/1795806999379.avif', filename: '1795806999379.avif', date: '2026-11-28' },
    { id: 305, type: 'photo', src: 'media/1795806999386.avif', filename: '1795806999386.avif', date: '2026-11-28' },
    { id: 306, type: 'photo', src: 'media/1795806999393.avif', filename: '1795806999393.avif', date: '2026-11-28' },
    { id: 307, type: 'photo', src: 'media/1795806999400.avif', filename: '1795806999400.avif', date: '2026-11-28' },
    { id: 308, type: 'photo', src: 'media/1795806999407.avif', filename: '1795806999407.avif', date: '2026-11-28' },
    { id: 309, type: 'photo', src: 'media/1795806999416.avif', filename: '1795806999416.avif', date: '2026-11-28' },
    { id: 310, type: 'photo', src: 'media/1795806999422.avif', filename: '1795806999422.avif', date: '2026-11-28' },
    { id: 311, type: 'photo', src: 'media/1795806999429.avif', filename: '1795806999429.avif', date: '2026-11-28' },
    { id: 312, type: 'photo', src: 'media/1795806999436.avif', filename: '1795806999436.avif', date: '2026-11-28' },
    { id: 313, type: 'photo', src: 'media/1795806999443.avif', filename: '1795806999443.avif', date: '2026-11-28' },
    { id: 314, type: 'photo', src: 'media/1795806999450.avif', filename: '1795806999450.avif', date: '2026-11-28' },
    { id: 315, type: 'photo', src: 'media/1795806999457.avif', filename: '1795806999457.avif', date: '2026-11-28' },
    { id: 316, type: 'photo', src: 'media/1795806999464.avif', filename: '1795806999464.avif', date: '2026-11-28' },
    { id: 317, type: 'photo', src: 'media/1795806999471.avif', filename: '1795806999471.avif', date: '2026-11-28' },
    { id: 318, type: 'photo', src: 'media/1795806999480.avif', filename: '1795806999480.avif', date: '2026-11-28' },
    { id: 319, type: 'photo', src: 'media/1795806999487.avif', filename: '1795806999487.avif', date: '2026-11-28' },
    { id: 320, type: 'photo', src: 'media/1795806999494.avif', filename: '1795806999494.avif', date: '2026-11-28' },
    { id: 321, type: 'photo', src: 'media/1795806999501.avif', filename: '1795806999501.avif', date: '2026-11-28' },
    { id: 322, type: 'photo', src: 'media/1795806999529.avif', filename: '1795806999529.avif', date: '2026-11-28' },
    { id: 323, type: 'photo', src: 'media/1795806999542.avif', filename: '1795806999542.avif', date: '2026-11-28' },
    { id: 324, type: 'photo', src: 'media/1795806999592.avif', filename: '1795806999592.avif', date: '2026-11-28' },
    // ── VIDEOS (75 files) ───────────────────────────────────────────
    { id: 325, type: 'video', src: 'media/VID-20261107-WA0019.mp4', filename: 'VID-20261107-WA0019.mp4', date: '2026-11-07' },
    { id: 326, type: 'video', src: 'media/VID-20261107-WA0029.mp4', filename: 'VID-20261107-WA0029.mp4', date: '2026-11-07' },
    { id: 327, type: 'video', src: 'media/VID-20261107-WA0067(1).mp4', filename: 'VID-20261107-WA0067(1).mp4', date: '2026-11-07' },
    { id: 328, type: 'video', src: 'media/VID-20261107-WA0068.mp4', filename: 'VID-20261107-WA0068.mp4', date: '2026-11-07' },
    { id: 329, type: 'video', src: 'media/VID-20261107-WA0069.mp4', filename: 'VID-20261107-WA0069.mp4', date: '2026-11-07' },
    { id: 330, type: 'video', src: 'media/VID-20261107-WA0071(1).mp4', filename: 'VID-20261107-WA0071(1).mp4', date: '2026-11-07' },
    { id: 331, type: 'video', src: 'media/VID-20261107-WA0072.mp4', filename: 'VID-20261107-WA0072.mp4', date: '2026-11-07' },
    { id: 332, type: 'video', src: 'media/VID-20261107-WA0073.mp4', filename: 'VID-20261107-WA0073.mp4', date: '2026-11-07' },
    { id: 333, type: 'video', src: 'media/VID-20261107-WA0074.mp4', filename: 'VID-20261107-WA0074.mp4', date: '2026-11-07' },
    { id: 334, type: 'video', src: 'media/VID-20261107-WA0075.mp4', filename: 'VID-20261107-WA0075.mp4', date: '2026-11-07' },
    { id: 335, type: 'video', src: 'media/VID-20261107-WA0076.mp4', filename: 'VID-20261107-WA0076.mp4', date: '2026-11-07' },
    { id: 336, type: 'video', src: 'media/VID-20261107-WA0084.mp4', filename: 'VID-20261107-WA0084.mp4', date: '2026-11-07' },
    { id: 337, type: 'video', src: 'media/VID-20261107-WA0089.mp4', filename: 'VID-20261107-WA0089.mp4', date: '2026-11-07' },
    { id: 338, type: 'video', src: 'media/VID-20261107-WA0102.mp4', filename: 'VID-20261107-WA0102.mp4', date: '2026-11-07' },
    { id: 339, type: 'video', src: 'media/VID-20261107-WA0102(1).mp4', filename: 'VID-20261107-WA0102(1).mp4', date: '2026-11-07' },
    { id: 340, type: 'video', src: 'media/VID-20261107-WA0137.mp4', filename: 'VID-20261107-WA0137.mp4', date: '2026-11-07' },
    { id: 341, type: 'video', src: 'media/VID-20261107-WA0146.mp4', filename: 'VID-20261107-WA0146.mp4', date: '2026-11-07' },
    { id: 342, type: 'video', src: 'media/VID-20261107-WA0146(1).mp4', filename: 'VID-20261107-WA0146(1).mp4', date: '2026-11-07' },
    { id: 343, type: 'video', src: 'media/VID-20261107-WA0147.mp4', filename: 'VID-20261107-WA0147.mp4', date: '2026-11-07' },
    { id: 344, type: 'video', src: 'media/VID-20261108-WA0067.mp4', filename: 'VID-20261108-WA0067.mp4', date: '2026-11-08' },
    { id: 345, type: 'video', src: 'media/VID-20261108-WA0079.mp4', filename: 'VID-20261108-WA0079.mp4', date: '2026-11-08' },
    { id: 346, type: 'video', src: 'media/VID-20261108-WA0107.mp4', filename: 'VID-20261108-WA0107.mp4', date: '2026-11-08' },
    { id: 347, type: 'video', src: 'media/VID-20261108-WA0110.mp4', filename: 'VID-20261108-WA0110.mp4', date: '2026-11-08' },
    { id: 348, type: 'video', src: 'media/VID-20261108-WA0125(3).mp4', filename: 'VID-20261108-WA0125(3).mp4', date: '2026-11-08' },
    { id: 349, type: 'video', src: 'media/VID-20261108-WA0128.mp4', filename: 'VID-20261108-WA0128.mp4', date: '2026-11-08' },
    { id: 350, type: 'video', src: 'media/VID-20261108-WA0134.mp4', filename: 'VID-20261108-WA0134.mp4', date: '2026-11-08' },
    { id: 351, type: 'video', src: 'media/VID-20261108-WA0136.mp4', filename: 'VID-20261108-WA0136.mp4', date: '2026-11-08' },
    { id: 352, type: 'video', src: 'media/VID-20261108-WA0138.mp4', filename: 'VID-20261108-WA0138.mp4', date: '2026-11-08' },
    { id: 353, type: 'video', src: 'media/VID-20261108-WA0186.mp4', filename: 'VID-20261108-WA0186.mp4', date: '2026-11-08' },
    { id: 354, type: 'video', src: 'media/VID-20261108-WA0186(1).mp4', filename: 'VID-20261108-WA0186(1).mp4', date: '2026-11-08' },
    { id: 355, type: 'video', src: 'media/VID-20261108-WA0189.mp4', filename: 'VID-20261108-WA0189.mp4', date: '2026-11-08' },
    { id: 356, type: 'video', src: 'media/VID-20261108-WA0207.mp4', filename: 'VID-20261108-WA0207.mp4', date: '2026-11-08' },
    { id: 357, type: 'video', src: 'media/VID-20261108-WA0224.mp4', filename: 'VID-20261108-WA0224.mp4', date: '2026-11-08' },
    { id: 358, type: 'video', src: 'media/VID-20261108-WA0227.mp4', filename: 'VID-20261108-WA0227.mp4', date: '2026-11-08' },
    { id: 359, type: 'video', src: 'media/VID-20261108-WA0252.mp4', filename: 'VID-20261108-WA0252.mp4', date: '2026-11-08' },
    { id: 360, type: 'video', src: 'media/VID-20261108-WA0259.mp4', filename: 'VID-20261108-WA0259.mp4', date: '2026-11-08' },
    { id: 361, type: 'video', src: 'media/VID-20261108-WA0277.mp4', filename: 'VID-20261108-WA0277.mp4', date: '2026-11-08' },
    { id: 362, type: 'video', src: 'media/VID-20261108-WA0399.mp4', filename: 'VID-20261108-WA0399.mp4', date: '2026-11-08' },
    { id: 363, type: 'video', src: 'media/VID-20261108-WA0537.mp4', filename: 'VID-20261108-WA0537.mp4', date: '2026-11-08' },
    { id: 364, type: 'video', src: 'media/VID-20261109-WA0012.mp4', filename: 'VID-20261109-WA0012.mp4', date: '2026-11-09' },
    { id: 365, type: 'video', src: 'media/VID-20261127-WA0205.mp4', filename: 'VID-20261127-WA0205.mp4', date: '2026-11-27' },
    { id: 366, type: 'video', src: 'media/VID-20261127-WA0206.mp4', filename: 'VID-20261127-WA0206.mp4', date: '2026-11-27' },
    { id: 367, type: 'video', src: 'media/VID-20261127-WA0206(1).mp4', filename: 'VID-20261127-WA0206(1).mp4', date: '2026-11-27' },
    { id: 368, type: 'video', src: 'media/VID-20261127-WA0207.mp4', filename: 'VID-20261127-WA0207.mp4', date: '2026-11-27' },
    { id: 369, type: 'video', src: 'media/VID-20261127-WA0208.mp4', filename: 'VID-20261127-WA0208.mp4', date: '2026-11-27' },
    { id: 370, type: 'video', src: 'media/VID-20261127-WA0209.mp4', filename: 'VID-20261127-WA0209.mp4', date: '2026-11-27' },
    { id: 371, type: 'video', src: 'media/VID-20261127-WA0210.mp4', filename: 'VID-20261127-WA0210.mp4', date: '2026-11-27' },
    { id: 372, type: 'video', src: 'media/VID-20261127-WA0210(1).mp4', filename: 'VID-20261127-WA0210(1).mp4', date: '2026-11-27' },
    { id: 373, type: 'video', src: 'media/VID-20261127-WA0211.mp4', filename: 'VID-20261127-WA0211.mp4', date: '2026-11-27' },
    { id: 374, type: 'video', src: 'media/VID-20261127-WA0212.mp4', filename: 'VID-20261127-WA0212.mp4', date: '2026-11-27' },
    { id: 375, type: 'video', src: 'media/VID-20261127-WA0213.mp4', filename: 'VID-20261127-WA0213.mp4', date: '2026-11-27' },
    { id: 376, type: 'video', src: 'media/VID-20261127-WA0214.mp4', filename: 'VID-20261127-WA0214.mp4', date: '2026-11-27' },
    { id: 377, type: 'video', src: 'media/VID-20261127-WA0214(1).mp4', filename: 'VID-20261127-WA0214(1).mp4', date: '2026-11-27' },
    { id: 378, type: 'video', src: 'media/VID-20261127-WA0215.mp4', filename: 'VID-20261127-WA0215.mp4', date: '2026-11-27' },
    { id: 379, type: 'video', src: 'media/VID-20261127-WA0216.mp4', filename: 'VID-20261127-WA0216.mp4', date: '2026-11-27' },
    { id: 380, type: 'video', src: 'media/VID-20261127-WA0217.mp4', filename: 'VID-20261127-WA0217.mp4', date: '2026-11-27' },
    { id: 381, type: 'video', src: 'media/VID-20261127-WA0218.mp4', filename: 'VID-20261127-WA0218.mp4', date: '2026-11-27' },
    { id: 382, type: 'video', src: 'media/VID-20261127-WA0219.mp4', filename: 'VID-20261127-WA0219.mp4', date: '2026-11-27' },
    { id: 383, type: 'video', src: 'media/VID-20261127-WA0220.mp4', filename: 'VID-20261127-WA0220.mp4', date: '2026-11-27' },
    { id: 384, type: 'video', src: 'media/VID-20261127-WA0221.mp4', filename: 'VID-20261127-WA0221.mp4', date: '2026-11-27' },
    { id: 385, type: 'video', src: 'media/VID-20261127-WA0222.mp4', filename: 'VID-20261127-WA0222.mp4', date: '2026-11-27' },
    { id: 386, type: 'video', src: 'media/VID-20261127-WA0223.mp4', filename: 'VID-20261127-WA0223.mp4', date: '2026-11-27' },
    { id: 387, type: 'video', src: 'media/VID-20261127-WA0224.mp4', filename: 'VID-20261127-WA0224.mp4', date: '2026-11-27' },
    { id: 388, type: 'video', src: 'media/VID-20261127-WA0225.mp4', filename: 'VID-20261127-WA0225.mp4', date: '2026-11-27' },
    { id: 389, type: 'video', src: 'media/VID-20261127-WA0226.mp4', filename: 'VID-20261127-WA0226.mp4', date: '2026-11-27' },
    { id: 390, type: 'video', src: 'media/VID-20261127-WA0227.mp4', filename: 'VID-20261127-WA0227.mp4', date: '2026-11-27' },
    { id: 391, type: 'video', src: 'media/VID-20261127-WA0231.mp4', filename: 'VID-20261127-WA0231.mp4', date: '2026-11-27' },
    { id: 392, type: 'video', src: 'media/VID-20261127-WA0232.mp4', filename: 'VID-20261127-WA0232.mp4', date: '2026-11-27' },
    { id: 393, type: 'video', src: 'media/VID-20261127-WA0235.mp4', filename: 'VID-20261127-WA0235.mp4', date: '2026-11-27' },
    { id: 394, type: 'video', src: 'media/VID-20261127-WA0237.mp4', filename: 'VID-20261127-WA0237.mp4', date: '2026-11-27' },
    { id: 395, type: 'video', src: 'media/VID-20261127-WA0241.mp4', filename: 'VID-20261127-WA0241.mp4', date: '2026-11-27' },
    { id: 396, type: 'video', src: 'media/VID-20261127-WA0244.mp4', filename: 'VID-20261127-WA0244.mp4', date: '2026-11-27' },
    { id: 397, type: 'video', src: 'media/VID-20261127-WA0245.mp4', filename: 'VID-20261127-WA0245.mp4', date: '2026-11-27' },
    { id: 398, type: 'video', src: 'media/VID-20261127-WA0248.mp4', filename: 'VID-20261127-WA0248.mp4', date: '2026-11-27' },
    { id: 399, type: 'video', src: 'media/VID-20261127-WA0251.mp4', filename: 'VID-20261127-WA0251.mp4', date: '2026-11-27' },
];

/* ═══════════════════════════════════════════════════════════════════
   2. APPLICATION STATE
   ═══════════════════════════════════════════════════════════════════ */
const State = {
    filter: 'all',          // 'all' | 'photo' | 'video' | 'wishlist' | 'folder:<name>'
    isBulkMode: false,
    selectedIds: new Set(),
    viewerIndex: 0,              // current index in filteredMedia()
    viewerOpen: false,
    zoom: 1,              // viewer image zoom level
    zoomPanX: 0,
    zoomPanY: 0,
    addToFolderCtx: null,           // { ids: [...] } – current add-to-folder target
};

/* ═══════════════════════════════════════════════════════════════════
   3. PERSISTENCE (localStorage helpers)
   ═══════════════════════════════════════════════════════════════════ */
const Store = {
    keyFavs: 'smg_favourites',
    keyFolders: 'smg_folders',

    getFavs() { return JSON.parse(localStorage.getItem(this.keyFavs) || '[]'); },
    getFolders() { return JSON.parse(localStorage.getItem(this.keyFolders) || '{}'); },

    saveFavs(arr) { localStorage.setItem(this.keyFavs, JSON.stringify(arr)); },
    saveFolders(o) { localStorage.setItem(this.keyFolders, JSON.stringify(o)); },

    toggleFav(id) {
        const favs = this.getFavs();
        const idx = favs.indexOf(id);
        if (idx === -1) favs.push(id); else favs.splice(idx, 1);
        this.saveFavs(favs);
        return idx === -1; // true = added
    },

    isFav(id) { return this.getFavs().includes(id); },

    createFolder(name) {
        const folders = this.getFolders();
        if (!folders[name]) folders[name] = [];
        this.saveFolders(folders);
    },

    addToFolder(name, ids) {
        const folders = this.getFolders();
        if (!folders[name]) folders[name] = [];
        ids.forEach(id => { if (!folders[name].includes(id)) folders[name].push(id); });
        this.saveFolders(folders);
    },

    removeFolder(name) {
        const folders = this.getFolders();
        delete folders[name];
        this.saveFolders(folders);
    },
};

/* ═══════════════════════════════════════════════════════════════════
   4. LOADING SCREEN + PARTICLE CANVAS
   ═══════════════════════════════════════════════════════════════════ */
function initLoadingScreen() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    const bar = document.getElementById('loadProgressBar');
    const pctLabel = document.getElementById('loadPercent');
    const screen = document.getElementById('loadingScreen');
    const appShell = document.getElementById('appShell');

    // ── Particle system ─────────────────────────────────────────────
    const particles = [];
    const PARTICLE_COUNT = 55;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const ICONS = ['🪢', '💪', '🤼', '🤼‍♂️', '🤼‍♀️', '⛓️', '🏋️', '🏋️‍♂️', '👥', '🏆'];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vy: -(0.4 + Math.random() * 0.8),
            size: 12 + Math.random() * 14,
            icon: ICONS[Math.floor(Math.random() * ICONS.length)],
            alpha: 0.05 + Math.random() * 0.15,
        });
    }

    let animId;
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.globalAlpha = p.alpha;
            ctx.font = `${p.size}px serif`;
            ctx.fillText(p.icon, p.x, p.y);
            p.y += p.vy;
            if (p.y < -20) { p.y = canvas.height + 20; p.x = Math.random() * canvas.width; }
        });
        animId = requestAnimationFrame(drawParticles);
    }
    drawParticles();

    // ── Simulated progress ──────────────────────────────────────────
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 14 + 3;
        if (progress >= 100) progress = 100;
        bar.style.width = progress + '%';
        pctLabel.textContent = Math.round(progress) + '%';

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                cancelAnimationFrame(animId);
                screen.classList.add('fade-out');
                appShell.classList.remove('d-none');
                setTimeout(() => { screen.style.display = 'none'; }, 750);
            }, 400);
        }
    }, 80);
}

/* ═══════════════════════════════════════════════════════════════════
   5. FILTERS / SEARCH – derive visible items
   ═══════════════════════════════════════════════════════════════════ */
function filteredMedia() {
    const folders = Store.getFolders();
    const favIds = Store.getFavs();

    return MEDIA_CATALOGUE.filter(item => {
        // Sidebar filter
        switch (State.filter) {
            case 'all': return true;
            case 'photo': return item.type === 'photo';
            case 'video': return item.type === 'video';
            case 'wishlist': return favIds.includes(item.id);
            default:
                if (State.filter.startsWith('folder:')) {
                    const name = State.filter.slice(7);
                    return (folders[name] || []).includes(item.id);
                }
                return true;
        }
    });
}

/* ═══════════════════════════════════════════════════════════════════
   6. CARD RENDERING
   ═══════════════════════════════════════════════════════════════════ */
function buildCard(item) {
    const isFav = Store.isFav(item.id);
    const isSelected = State.selectedIds.has(item.id);
    const card = document.createElement('div');

    card.className = `media-card${isFav ? ' is-fav' : ''}${isSelected ? ' selected' : ''}${State.isBulkMode ? ' bulk-mode' : ''}`;
    card.dataset.id = item.id;
    card.setAttribute('role', 'listitem');

    // Media container
    let mediaHtml;
    if (item.type === 'photo') {
        mediaHtml = `
      <div class="card-media-wrap">
        <img src="${item.src}" alt="${item.filename}" loading="lazy"
             onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22160%22><rect fill=%22%231a1a1a%22 width=%22200%22 height=%22160%22/><text x=%2250%%25%22 y=%2250%%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23555%22 font-size=%2213%22>No Image</text></svg>'"/>
        <div class="card-overlay">
          <div class="overlay-top">
            <button class="card-btn fav-btn${isFav ? ' active' : ''}" data-id="${item.id}" title="Favourite" aria-label="Toggle favourite">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <div class="overlay-bottom">
            <button class="card-btn dl-btn" data-src="${item.src}" data-name="${item.filename}" title="Download" aria-label="Download">
              <i class="bi bi-download"></i>
            </button>
          </div>
        </div>
      </div>`;
    } else {
        mediaHtml = `
      <div class="card-media-wrap">
        <video src="${item.src}" muted loop playsinline preload="none"
               data-autoplay style="min-height:120px;"></video>
        <div class="video-play-badge"><i class="bi bi-play-fill"></i></div>
        <div class="card-overlay">
          <div class="overlay-top">
            <button class="card-btn fav-btn${isFav ? ' active' : ''}" data-id="${item.id}" title="Favourite" aria-label="Toggle favourite">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <div class="overlay-bottom">
            <button class="card-btn dl-btn" data-src="${item.src}" data-name="${item.filename}" title="Download" aria-label="Download">
              <i class="bi bi-download"></i>
            </button>
          </div>
        </div>
      </div>`;
    }

    card.innerHTML = `
    <div class="card-checkbox-wrap">
      <input type="checkbox" class="card-checkbox" ${isSelected ? 'checked' : ''}
             aria-label="Select ${item.filename}" data-id="${item.id}" />
    </div>
    ${mediaHtml}`;

    return card;
}

/* ═══════════════════════════════════════════════════════════════════
   7. GRID RENDERING
   ═══════════════════════════════════════════════════════════════════ */
const grid = document.getElementById('masonryGrid');
const emptyState = document.getElementById('emptyState');
const mediaCount = document.getElementById('mediaCount');

function renderGrid() {
    const items = filteredMedia();
    mediaCount.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
    grid.innerHTML = '';

    if (items.length === 0) {
        emptyState.classList.remove('d-none');
        return;
    }
    emptyState.classList.add('d-none');

    // Use DocumentFragment for performance
    const frag = document.createDocumentFragment();
    items.forEach((item, idx) => {
        const card = buildCard(item);
        // Stagger animation delay (cap at 300ms)
        card.style.animationDelay = `${Math.min(idx * 28, 300)}ms`;
        frag.appendChild(card);
    });
    grid.appendChild(frag);

    // Attach card-level events
    attachCardEvents();
    initVideoObserver();
}

/* ═══════════════════════════════════════════════════════════════════
   8. CARD EVENT DELEGATION
   ═══════════════════════════════════════════════════════════════════ */
function attachCardEvents() {
    grid.querySelectorAll('.media-card').forEach(card => {
        const id = Number(card.dataset.id);

        // Long-press for bulk on mobile
        let pressTimer;
        card.addEventListener('pointerdown', () => {
            pressTimer = setTimeout(() => { if (!State.isBulkMode) enterBulkMode(); toggleSelect(id); }, 500);
        });
        card.addEventListener('pointerup', () => clearTimeout(pressTimer));
        card.addEventListener('pointerleave', () => clearTimeout(pressTimer));

        // Shift-click range select
        card.addEventListener('click', e => {
            if (e.target.closest('.fav-btn') || e.target.closest('.dl-btn') || e.target.closest('.card-checkbox')) return;
            if (State.isBulkMode) {
                toggleSelect(id);
                return;
            }
            openViewer(id);
        });

        // Favourite button
        card.querySelector('.fav-btn')?.addEventListener('click', e => {
            e.stopPropagation();
            handleFavToggle(id, card);
        });

        // Download button
        card.querySelector('.dl-btn')?.addEventListener('click', e => {
            e.stopPropagation();
            const btn = e.currentTarget;
            downloadFile(btn.dataset.src, btn.dataset.name);
        });

        // Checkbox
        card.querySelector('.card-checkbox')?.addEventListener('change', e => {
            e.stopPropagation();
            toggleSelect(id);
        });
    });
}

/* ═══════════════════════════════════════════════════════════════════
   9. FAVOURITE TOGGLE
   ═══════════════════════════════════════════════════════════════════ */
function handleFavToggle(id, cardEl) {
    const added = Store.toggleFav(id);
    // Update card visuals without re-rendering whole grid
    const btn = cardEl?.querySelector('.fav-btn') || null;
    const icon = btn?.querySelector('i');
    if (btn && icon) {
        btn.classList.toggle('active', added);
        icon.className = added ? 'bi bi-heart-fill' : 'bi bi-heart';
    }
    cardEl?.classList.toggle('is-fav', added);

    // Update viewer heart too if open
    if (State.viewerOpen) syncViewerHeart();

    showToast(added ? '❤️ Added to wishlist' : '💔 Removed from wishlist');

    // If we're in wishlist view and removed: remove card gracefully
    if (State.filter === 'wishlist' && !added) {
        cardEl?.style.setProperty('opacity', '0');
        cardEl?.style.setProperty('transform', 'scale(0.95)');
        setTimeout(() => { cardEl?.remove(); updateCount(); }, 280);
    }
}

function updateCount() {
    const items = filteredMedia();
    mediaCount.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
    if (!grid.children.length) emptyState.classList.remove('d-none');
}

/* ═══════════════════════════════════════════════════════════════════
   10. VIDEO AUTOPLAY WITH IntersectionObserver
   ── Fix: freeze all video playback DURING scroll to prevent jitter.
      Only resume visible videos 150 ms AFTER scroll stops.
   ═══════════════════════════════════════════════════════════════════ */
let videoObserver;
let scrollEndTimer = null;
let isScrolling = false;

function getAllGridVideos() {
    return Array.from(grid.querySelectorAll('video[data-autoplay]'));
}

/** Called by IntersectionObserver – only acts when NOT scrolling */
function handleVideoVisibility(entries) {
    if (isScrolling) return; // Skip: scroll is still in progress
    entries.forEach(entry => {
        const vid = entry.target;
        if (entry.isIntersecting) {
            // Lazy-load: set src once from data-src if not already loaded
            if (!vid.src || vid.src === window.location.href) {
                const lazySrc = vid.dataset.lazySrc;
                if (lazySrc) vid.src = lazySrc;
            }
            vid.play().catch(() => { });
        } else {
            vid.pause();
        }
    });
}

function initVideoObserver() {
    if (videoObserver) videoObserver.disconnect();

    // Higher threshold = video must be ≥40% visible before playing
    videoObserver = new IntersectionObserver(handleVideoVisibility, {
        threshold: 0.40,
    });

    grid.querySelectorAll('video[data-autoplay]').forEach(v => videoObserver.observe(v));
}

/** Pause every grid video immediately when scroll starts */
function pauseAllGridVideos() {
    getAllGridVideos().forEach(v => { try { v.pause(); } catch (_) { } });
}

/** Resume videos that are currently in-viewport after scroll ends */
function resumeVisibleVideos() {
    getAllGridVideos().forEach(v => {
        const rect = v.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView) v.play().catch(() => { });
    });
}

/* ── Scroll listener: freeze on scroll-start, thaw after scroll-end ── */
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        isScrolling = true;
        grid.classList.add('is-scrolling');    // suppresses CSS transitions on cards
        pauseAllGridVideos();
    }
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(() => {
        isScrolling = false;
        grid.classList.remove('is-scrolling');
        resumeVisibleVideos();
    }, 150); // 150 ms quiet period = scroll has "ended"
}, { passive: true });

/* ═══════════════════════════════════════════════════════════════════
   11. FULLSCREEN VIEWER
   ═══════════════════════════════════════════════════════════════════ */
const viewerModal = document.getElementById('viewerModal');
const viewerStage = document.getElementById('viewerStage');
const viewerMediaWrap = document.getElementById('viewerMediaWrap');
const viewerFilename = document.getElementById('viewerFilename');
const viewerDate = document.getElementById('viewerDate');
const viewerPrev = document.getElementById('viewerPrev');
const viewerNext = document.getElementById('viewerNext');
const zoomControls = document.getElementById('zoomControls');
const zoomLevelEl = document.getElementById('zoomLevel');

function openViewer(id) {
    const items = filteredMedia();
    const idx = items.findIndex(m => m.id === id);
    if (idx === -1) return;
    State.viewerIndex = idx;
    State.viewerOpen = true;
    State.zoom = 1; State.zoomPanX = 0; State.zoomPanY = 0;

    loadViewerItem(items[idx]);
    viewerModal.classList.add('open');
    viewerModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeViewer() {
    stopViewerVideo();
    viewerModal.classList.remove('open');
    viewerModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    State.viewerOpen = false;
    viewerMediaWrap.innerHTML = '';
}

function loadViewerItem(item) {
    stopViewerVideo();
    State.zoom = 1; State.zoomPanX = 0; State.zoomPanY = 0;
    applyZoom();

    viewerFilename.textContent = item.filename;
    viewerDate.textContent = item.date || '';

    viewerMediaWrap.innerHTML = '';
    if (item.type === 'photo') {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.filename;
        img.draggable = false;
        viewerMediaWrap.appendChild(img);
        zoomControls.style.display = 'flex';
        initPinchZoom(img);
        initWheelZoom();
        initDragPan();
    } else {
        const vid = document.createElement('video');
        vid.src = item.src;
        vid.controls = true;
        vid.autoplay = true;
        vid.muted = false; // Sound ON in viewer
        vid.loop = false;
        vid.playsInline = true;
        viewerMediaWrap.appendChild(vid);
        zoomControls.style.display = 'none';
        vid.play().catch(() => { });
    }

    // Update nav buttons
    const items = filteredMedia();
    viewerPrev.disabled = State.viewerIndex === 0;
    viewerNext.disabled = State.viewerIndex === items.length - 1;

    // Sync heart
    syncViewerHeart();
}

function stopViewerVideo() {
    const vid = viewerMediaWrap.querySelector('video');
    if (vid) { vid.pause(); vid.src = ''; }
}

function navigateViewer(delta) {
    const items = filteredMedia();
    const newIdx = State.viewerIndex + delta;
    if (newIdx < 0 || newIdx >= items.length) return;
    State.viewerIndex = newIdx;
    loadViewerItem(items[newIdx]);
}

function syncViewerHeart() {
    const items = filteredMedia();
    const item = items[State.viewerIndex];
    if (!item) return;
    const btn = document.getElementById('viewerWishlistBtn');
    const isFav = Store.isFav(item.id);
    btn.classList.toggle('active', isFav);
    btn.querySelector('i').className = isFav ? 'bi bi-heart-fill' : 'bi bi-heart';
}

document.getElementById('viewerCloseBtn').addEventListener('click', closeViewer);
document.getElementById('viewerPrev').addEventListener('click', () => navigateViewer(-1));
document.getElementById('viewerNext').addEventListener('click', () => navigateViewer(1));

// Viewer wishlist
document.getElementById('viewerWishlistBtn').addEventListener('click', () => {
    const items = filteredMedia();
    const item = items[State.viewerIndex];
    if (!item) return;
    handleFavToggle(item.id, grid.querySelector(`.media-card[data-id="${item.id}"]`));
    syncViewerHeart();
});

// Viewer download
document.getElementById('viewerDownloadBtn').addEventListener('click', () => {
    const items = filteredMedia();
    const item = items[State.viewerIndex];
    if (item) downloadFile(item.src, item.filename);
});

// Viewer add to folder
document.getElementById('viewerFolderBtn').addEventListener('click', () => {
    const items = filteredMedia();
    const item = items[State.viewerIndex];
    if (!item) return;
    openAddToFolder([item.id]);
});

/* ═══════════════════════════════════════════════════════════════════
   12. ZOOM (Wheel + Pinch-to-Zoom + Drag-to-Pan)
   ═══════════════════════════════════════════════════════════════════ */
function applyZoom() {
    viewerMediaWrap.style.transform = `translate(${State.zoomPanX}px, ${State.zoomPanY}px) scale(${State.zoom})`;
    if (zoomLevelEl) zoomLevelEl.textContent = Math.round(State.zoom * 100) + '%';
}

function clampZoom(val) { return Math.min(Math.max(val, 1), 5); }

function initWheelZoom() {
    viewerStage.onwheel = e => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.12 : 0.12;
        State.zoom = clampZoom(State.zoom + delta);
        if (State.zoom === 1) { State.zoomPanX = 0; State.zoomPanY = 0; }
        applyZoom();
    };
}

function initDragPan() {
    let isDragging = false, startX, startY, startPanX, startPanY;
    viewerStage.addEventListener('pointerdown', e => {
        if (State.zoom <= 1) return;
        isDragging = true;
        startX = e.clientX; startY = e.clientY;
        startPanX = State.zoomPanX; startPanY = State.zoomPanY;
        viewerStage.style.cursor = 'grabbing';
    });
    window.addEventListener('pointermove', e => {
        if (!isDragging) return;
        State.zoomPanX = startPanX + (e.clientX - startX);
        State.zoomPanY = startPanY + (e.clientY - startY);
        applyZoom();
    });
    window.addEventListener('pointerup', () => {
        isDragging = false;
        viewerStage.style.cursor = '';
    });
}

function initPinchZoom(img) {
    let lastDist = null;
    viewerStage.addEventListener('touchmove', e => {
        if (e.touches.length !== 2) { lastDist = null; return; }
        e.preventDefault();
        const t1 = e.touches[0], t2 = e.touches[1];
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        if (lastDist !== null) {
            const delta = (dist - lastDist) * 0.005;
            State.zoom = clampZoom(State.zoom + delta);
            if (State.zoom === 1) { State.zoomPanX = 0; State.zoomPanY = 0; }
            applyZoom();
        }
        lastDist = dist;
    }, { passive: false });
    viewerStage.addEventListener('touchend', () => { lastDist = null; });
}

// Zoom UI buttons
document.getElementById('zoomInBtn')?.addEventListener('click', () => {
    State.zoom = clampZoom(State.zoom + 0.25); applyZoom();
});
document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
    State.zoom = clampZoom(State.zoom - 0.25);
    if (State.zoom <= 1) { State.zoom = 1; State.zoomPanX = 0; State.zoomPanY = 0; }
    applyZoom();
});
document.getElementById('zoomResetBtn')?.addEventListener('click', () => {
    State.zoom = 1; State.zoomPanX = 0; State.zoomPanY = 0; applyZoom();
});

/* ═══════════════════════════════════════════════════════════════════
   13. TOUCH SWIPE (Viewer)
   ═══════════════════════════════════════════════════════════════════ */
(function initSwipe() {
    let touchStartX = 0;
    viewerModal.addEventListener('touchstart', e => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewerModal.addEventListener('touchend', e => {
        if (State.zoom > 1) return; // Don't navigate when zoomed
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) navigateViewer(dx < 0 ? 1 : -1);
    });
})();

/* ═══════════════════════════════════════════════════════════════════
   14. KEYBOARD SHORTCUTS
   ═══════════════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
    // Don't fire when typing in inputs
    if (e.target.matches('input, textarea')) return;

    switch (e.key) {
        case 'Escape':
            if (State.viewerOpen) closeViewer();
            if (State.isBulkMode) exitBulkMode();
            break;
        case 'ArrowLeft':
            if (State.viewerOpen) { e.preventDefault(); navigateViewer(-1); }
            break;
        case 'ArrowRight':
            if (State.viewerOpen) { e.preventDefault(); navigateViewer(1); }
            break;
        case 'f': case 'F':
            if (State.viewerOpen) document.getElementById('viewerWishlistBtn').click();
            break;
        case 'd': case 'D':
            if (State.viewerOpen) document.getElementById('viewerDownloadBtn').click();
            break;
    }
});


/* ═══════════════════════════════════════════════════════════════════
   16. SIDEBAR FILTER + SECTION TITLE
   ═══════════════════════════════════════════════════════════════════ */
const sectionTitle = document.getElementById('sectionTitle');

function setFilter(filter, label) {
    State.filter = filter;
    sectionTitle.textContent = label;

    // Sync all sidebar items (desktop + mobile)
    document.querySelectorAll('.sidebar-item').forEach(btn => {
        const active = btn.dataset.filter === filter ||
            (filter.startsWith('folder:') && btn.dataset.filter === filter);
        btn.classList.toggle('active', active);
    });

    renderGrid();
}

document.querySelectorAll('.sidebar-item[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
        const map = { all: 'All Media', photo: 'Photos', video: 'Videos', wishlist: 'Wishlist' };
        setFilter(btn.dataset.filter, map[btn.dataset.filter] || btn.dataset.filter);
    });
});

/* ═══════════════════════════════════════════════════════════════════
   18. BULK SELECT
   ═══════════════════════════════════════════════════════════════════ */
const bulkBar = document.getElementById('bulkBar');
const bulkCount = document.getElementById('bulkCount');

function enterBulkMode() {
    State.isBulkMode = true;
    document.getElementById('bulkToggleBtn').classList.add('active');
    bulkBar.classList.remove('d-none');
    grid.querySelectorAll('.media-card').forEach(c => c.classList.add('bulk-mode'));
}

function exitBulkMode() {
    State.isBulkMode = false;
    State.selectedIds.clear();
    document.getElementById('bulkToggleBtn').classList.remove('active');
    bulkBar.classList.add('d-none');
    grid.querySelectorAll('.media-card').forEach(c => {
        c.classList.remove('bulk-mode', 'selected');
        c.querySelector('.card-checkbox').checked = false;
    });
    updateBulkCount();
}

function toggleSelect(id) {
    if (State.selectedIds.has(id)) State.selectedIds.delete(id);
    else State.selectedIds.add(id);

    const card = grid.querySelector(`.media-card[data-id="${id}"]`);
    if (card) {
        card.classList.toggle('selected', State.selectedIds.has(id));
        const cb = card.querySelector('.card-checkbox');
        if (cb) cb.checked = State.selectedIds.has(id);
    }
    updateBulkCount();
}

function updateBulkCount() {
    bulkCount.textContent = `${State.selectedIds.size} selected`;
}

document.getElementById('bulkToggleBtn').addEventListener('click', () => {
    if (State.isBulkMode) exitBulkMode();
    else enterBulkMode();
});

document.getElementById('bulkCancelBtn').addEventListener('click', exitBulkMode);

document.getElementById('bulkDownloadBtn').addEventListener('click', () => {
    if (!State.selectedIds.size) return;
    
    // Browsers often block multiple simultaneous downloads.
    // Adding a slight delay between each download helps bypass this restriction.
    let delay = 0;
    State.selectedIds.forEach(id => {
        const item = MEDIA_CATALOGUE.find(m => m.id === id);
        if (item) {
            setTimeout(() => {
                downloadFile(item.src, item.filename);
            }, delay);
            delay += 300; // 300ms gap between downloads
        }
    });
    
    showToast(`⬇️ Downloading ${State.selectedIds.size} files…`);
});

document.getElementById('bulkFolderBtn').addEventListener('click', () => {
    if (!State.selectedIds.size) return;
    openAddToFolder([...State.selectedIds]);
});

/* ═══════════════════════════════════════════════════════════════════
   19. FOLDER / ALBUM MANAGEMENT
   ═══════════════════════════════════════════════════════════════════ */
const createFolderModal = new bootstrap.Modal(document.getElementById('createFolderModal'));
const addToFolderModal = new bootstrap.Modal(document.getElementById('addToFolderModal'));

// Render sidebar folder list (desktop + mobile)
function renderFolderSidebar() {
    const folders = Store.getFolders();
    const names = Object.keys(folders);

    ['folderList', 'folderListMobile'].forEach(listId => {
        const list = document.getElementById(listId);
        list.innerHTML = '';

        if (!names.length) {
            list.innerHTML = '<li><span class="sidebar-item text-muted" style="font-size:.8rem;padding:6px 14px;display:block;">No albums yet</span></li>';
            return;
        }

        names.forEach(name => {
            const li = document.createElement('li');
            li.style.cssText = 'display:flex;align-items:center;gap:4px;padding-right:6px;';

            // Album filter button
            const btn = document.createElement('button');
            btn.className = `sidebar-item${State.filter === `folder:${name}` ? ' active' : ''}`;
            btn.dataset.filter = `folder:${name}`;
            btn.style.flex = '1';
            btn.innerHTML = `<i class="bi bi-folder2"></i><span>${name}</span>
        <span class="ms-auto text-muted" style="font-size:.72rem;">${folders[name].length}</span>`;
            btn.addEventListener('click', () => setFilter(`folder:${name}`, `📁 ${name}`));

            // Delete button
            const del = document.createElement('button');
            del.className = 'album-delete-btn';
            del.title = `Delete "${name}"`;
            del.innerHTML = '<i class="bi bi-trash3"></i>';
            del.addEventListener('click', e => {
                e.stopPropagation();
                deleteAlbum(name);
            });

            li.appendChild(btn);
            li.appendChild(del);
            list.appendChild(li);
        });
    });
}

function deleteAlbum(name) {
    Store.removeFolder(name);
    // If we were viewing that album, go back to All Media
    if (State.filter === `folder:${name}`) {
        setFilter('all', 'All Media');
    }
    renderFolderSidebar();
    // showToast(`🗑️ Album "${name}" deleted`);
}


// Create folder
function openCreateFolder() {
    document.getElementById('folderNameInput').value = '';
    createFolderModal.show();
    setTimeout(() => document.getElementById('folderNameInput').focus(), 400);
}

document.getElementById('createFolderBtn').addEventListener('click', openCreateFolder);
document.getElementById('createFolderBtnMobile').addEventListener('click', openCreateFolder);

document.getElementById('confirmCreateFolder').addEventListener('click', () => {
    const name = document.getElementById('folderNameInput').value.trim();
    if (!name) return;
    Store.createFolder(name);
    renderFolderSidebar();
    createFolderModal.hide();
    showToast(`📁 Album "${name}" created`);
});

document.getElementById('folderNameInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('confirmCreateFolder').click();
});

// Add to folder
function openAddToFolder(ids) {
    State.addToFolderCtx = { ids };
    const folders = Store.getFolders();
    const list = document.getElementById('folderPickerList');
    list.innerHTML = '';

    const names = Object.keys(folders);
    if (!names.length) {
        list.innerHTML = '<p class="text-muted text-center py-2" style="font-size:.85rem;">No albums yet. Create one below.</p>';
    } else {
        names.forEach(name => {
            const btn = document.createElement('button');
            btn.className = 'btn folder-pick-btn';
            btn.innerHTML = `<i class="bi bi-folder2"></i>${name} <span class="ms-auto text-muted" style="font-size:.75rem;">${folders[name].length} items</span>`;
            btn.addEventListener('click', () => {
                Store.addToFolder(name, ids);
                renderFolderSidebar();
                addToFolderModal.hide();
                showToast(`📁 Added to "${name}"`);
                if (State.isBulkMode) exitBulkMode();
            });
            list.appendChild(btn);
        });
    }
    addToFolderModal.show();
}

document.getElementById('addToFolderCreateNew').addEventListener('click', () => {
    addToFolderModal.hide();
    setTimeout(() => {
        document.getElementById('confirmCreateFolder').onclick = () => {
            const name = document.getElementById('folderNameInput').value.trim();
            if (!name) return;
            Store.createFolder(name);
            if (State.addToFolderCtx) Store.addToFolder(name, State.addToFolderCtx.ids);
            renderFolderSidebar();
            createFolderModal.hide();
            showToast(`📁 Album "${name}" created & items added`);
            if (State.isBulkMode) exitBulkMode();
            // Restore default onclick
            document.getElementById('confirmCreateFolder').onclick = () => {
                const n = document.getElementById('folderNameInput').value.trim();
                if (!n) return;
                Store.createFolder(n);
                renderFolderSidebar();
                createFolderModal.hide();
                showToast(`📁 Album "${n}" created`);
            };
        };
        openCreateFolder();
    }, 300);
});

/* ═══════════════════════════════════════════════════════════════════
   20. DOWNLOAD HELPER
   ═══════════════════════════════════════════════════════════════════ */
function downloadFile(src, name) {
    const a = document.createElement('a');
    a.href = src;
    a.download = name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

/* ═══════════════════════════════════════════════════════════════════
   21. TOAST NOTIFICATION
   ═══════════════════════════════════════════════════════════════════ */
const toastEl = document.getElementById('appToast');
const toastMsg = document.getElementById('toastMessage');
let toastInstance;

function showToast(msg, delay = 2800) {
    toastMsg.textContent = msg;
    if (!toastInstance) {
        toastInstance = new bootstrap.Toast(toastEl, { delay });
    }
    toastEl.dataset.bsDelay = delay;
    toastInstance.show();
}

/* ═══════════════════════════════════════════════════════════════════
   22. CLICK-OUTSIDE VIEWER (dark area)
   ═══════════════════════════════════════════════════════════════════ */
viewerModal.addEventListener('click', e => {
    // Only close if clicking the bare backdrop (not stage or topbar etc.)
    if (e.target === viewerModal) closeViewer();
});

/* ═══════════════════════════════════════════════════════════════════
   23. BOOTSTRAP TOOLTIP INIT
   ═══════════════════════════════════════════════════════════════════ */
function initTooltips() {
    document.querySelectorAll('[title]').forEach(el => {
        new bootstrap.Tooltip(el, { trigger: 'hover', placement: 'bottom' });
    });
}

/* ═══════════════════════════════════════════════════════════════════
   24. BOOTSTRAP MODAL – ENTER KEY FIX
   ═══════════════════════════════════════════════════════════════════ */
document.getElementById('createFolderModal').addEventListener('shown.bs.modal', () => {
    document.getElementById('folderNameInput').focus();
});

/* ═══════════════════════════════════════════════════════════════════
   25. BOOT – Start Everything
   ═══════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Loading screen (shows first, hides after simulated load)
    initLoadingScreen();

    // 2. Render the grid once app shell becomes visible
    //    (renderGrid is called after loading finishes via CSS class removal)
    //    We observe the app shell becoming visible.
    const shellObserver = new MutationObserver(() => {
        if (!document.getElementById('appShell').classList.contains('d-none')) {
            renderGrid();
            renderFolderSidebar();
            initTooltips();
            shellObserver.disconnect();
        }
    });
    shellObserver.observe(document.getElementById('appShell'), { attributes: true, attributeFilter: ['class'] });
});
