# Content web concurrent writes — 2026-12-02

Fixed the reproduced lost-update bug: every metadata and media mutation now owns one IndexedDB read/write transaction that compares the tab's loaded revision before modifying any assets or metadata. Stale tabs receive an explicit error and retain their draft for copying; reload obtains the current library. No automatic merge or draft recovery across reload is claimed.

Legacy records without a revision read as revision zero and gain a revision on their first successful write. Library schema V3 and IndexedDB database identity/schema remain unchanged. A failed asset/quota write rolls back metadata and assets and does not advance the tab's expected revision.

Evidence: engineering/phase1/checks/ContentHub/20261202-083309 in the parent suite. All 14 production browser tests passed, including three new multi-tab/legacy cases, staged carousel quota rollback, real local media processing, offline startup and automated accessibility. Existing 26 shared tests and strict core/web/mobile types passed. The production build resumed successfully from the current Turbo cache; a final uncached build is still required after the remaining dependency patches. Fresh test screenshots were inspected and captured separately; historical documentation/screenshots were restored byte for byte.

No Android feature/device validation or new APK readiness is claimed. Native build portability and full media backup/restore remain separate work in progress. Protected preview artifacts were not staged or overwritten.
