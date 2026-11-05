type NavigatorWithDeviceInfo = Navigator & {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
};

export function canUseMotion() {
  if (typeof window === "undefined") {
    return false;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) {
    return false;
  }

  if (!CSS.supports("animation-name", "code-rain")) {
    return false;
  }

  const device = navigator as NavigatorWithDeviceInfo;

  if (device.connection?.saveData) {
    return false;
  }

  if (
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency <= 2
  ) {
    return false;
  }

  if (
    device.deviceMemory !== undefined &&
    device.deviceMemory <= 2
  ) {
    return false;
  }

  return true;
}
