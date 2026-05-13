import { useCallback } from "react";
import { MathUtils } from "three";
import { panViewScreen } from "@/lib/orbitPan";
import { useViewportControlsStore } from "@/stores/viewport-controls-store";

const ORBIT_STEP = 0.14;
const ZOOM_SCALE = 0.92;

export function useOrbitCameraActions() {
  const controls = useViewportControlsStore((s) => s.orbitControls);

  const withControls = useCallback(
    (fn: (c: NonNullable<typeof controls>) => void) => {
      if (!controls) return;
      fn(controls);
      controls.update();
    },
    [controls],
  );

  const orbitLeft = useCallback(() => {
    withControls((c) => {
      c.setAzimuthalAngle(c.getAzimuthalAngle() + ORBIT_STEP);
    });
  }, [withControls]);

  const orbitRight = useCallback(() => {
    withControls((c) => {
      c.setAzimuthalAngle(c.getAzimuthalAngle() - ORBIT_STEP);
    });
  }, [withControls]);

  const orbitUp = useCallback(() => {
    withControls((c) => {
      const next = MathUtils.clamp(
        c.getPolarAngle() - ORBIT_STEP,
        c.minPolarAngle + 0.02,
        c.maxPolarAngle - 0.02,
      );
      c.setPolarAngle(next);
    });
  }, [withControls]);

  const orbitDown = useCallback(() => {
    withControls((c) => {
      const next = MathUtils.clamp(
        c.getPolarAngle() + ORBIT_STEP,
        c.minPolarAngle + 0.02,
        c.maxPolarAngle - 0.02,
      );
      c.setPolarAngle(next);
    });
  }, [withControls]);

  const zoomIn = useCallback(() => {
    withControls((c) => {
      c.dollyIn(ZOOM_SCALE);
    });
  }, [withControls]);

  const zoomOut = useCallback(() => {
    withControls((c) => {
      c.dollyOut(ZOOM_SCALE);
    });
  }, [withControls]);

  const panLeft = useCallback(() => {
    withControls((c) => panViewScreen(c, -18, 0));
  }, [withControls]);

  const panRight = useCallback(() => {
    withControls((c) => panViewScreen(c, 18, 0));
  }, [withControls]);

  const panUp = useCallback(() => {
    withControls((c) => panViewScreen(c, 0, -18));
  }, [withControls]);

  const panDown = useCallback(() => {
    withControls((c) => panViewScreen(c, 0, 18));
  }, [withControls]);

  return {
    controlsReady: Boolean(controls),
    orbitLeft,
    orbitRight,
    orbitUp,
    orbitDown,
    zoomIn,
    zoomOut,
    panLeft,
    panRight,
    panUp,
    panDown,
  };
}
