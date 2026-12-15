type Consent = {
  canRequestAds: boolean;
  privacyOptionsRequirementStatus: string;
};
export type AdsState = {
  status: "idle" | "loading" | "ready" | "blocked" | "unavailable" | "error";
  privacyRequired: boolean;
  revision: number;
};
export type AdsDriver = {
  gatherConsent(): Promise<Consent>;
  getConsentInfo(): Promise<Consent>;
  showPrivacyOptionsForm(): Promise<Consent>;
  initialize(): Promise<unknown>;
  mute(): void;
};
export function createAdsSession(driver: AdsDriver | null) {
  let state: AdsState = {
    status: driver ? "idle" : "unavailable",
    privacyRequired: false,
    revision: 0,
  };
  const listeners = new Set<() => void>();
  let inFlight: Promise<void> | null = null;
  let initialized = false;
  const update = (patch: Partial<AdsState>) => {
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener());
  };
  async function apply(consent: Consent) {
    const privacyRequired =
      consent.privacyOptionsRequirementStatus === "REQUIRED";
    if (!consent.canRequestAds) {
      update({ status: "blocked", privacyRequired });
      return;
    }
    if (!initialized) {
      await driver!.initialize();
      driver!.mute();
      initialized = true;
    }
    update({ status: "ready", privacyRequired, revision: state.revision + 1 });
  }
  return {
    getSnapshot: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start(): Promise<void> {
      if (!driver || !["idle", "error"].includes(state.status))
        return inFlight ?? Promise.resolve();
      if (inFlight) return inFlight;
      update({ status: "loading" });
      inFlight = (async () => {
        try {
          let consent: Consent;
          try {
            consent = await driver.gatherConsent();
          } catch {
            consent = await driver.getConsentInfo();
          }
          await apply(consent);
        } catch {
          update({ status: "error" });
        } finally {
          inFlight = null;
        }
      })();
      return inFlight;
    },
    async privacy() {
      if (!driver || inFlight || !state.privacyRequired) return;
      update({ status: "loading" }); // Unmount all banners before privacy choices change.
      inFlight = (async () => {
        try {
          await apply(await driver.showPrivacyOptionsForm());
        } catch {
          update({ status: "error" });
          throw Error("Unable to open ad privacy choices. Try again.");
        } finally {
          inFlight = null;
        }
      })();
      await inFlight;
    },
  };
}
