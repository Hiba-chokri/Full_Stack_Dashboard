import { PerspectiveCamera, Vector3 } from "three";
import type { OrbitControls } from "three-stdlib";

/**
 * Screen-space pan matching three-stdlib OrbitControls perspective math.
 */
export function panViewScreen(
  controls: OrbitControls,
  deltaX: number,
  deltaY: number,
): void {
  const el = controls.domElement;
  const cam = controls.object;
  if (!el || !(cam instanceof PerspectiveCamera)) return;

  const offset = new Vector3().copy(cam.position).sub(controls.target);
  let targetDistance = offset.length();
  targetDistance *= Math.tan((cam.fov / 2) * (Math.PI / 180));

  const panLeftDist = (2 * deltaX * targetDistance) / el.clientHeight;
  const panUpDist = (2 * deltaY * targetDistance) / el.clientHeight;

  const panWorld = new Vector3();

  panWorld.setFromMatrixColumn(cam.matrix, 0);
  panWorld.multiplyScalar(-panLeftDist);
  cam.position.add(panWorld);
  controls.target.add(panWorld);

  panWorld.setFromMatrixColumn(cam.matrix, 1);
  panWorld.multiplyScalar(panUpDist);
  cam.position.add(panWorld);
  controls.target.add(panWorld);

  controls.update();
}
