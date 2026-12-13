import * as THREE from "three";

// Shapes shared by the public 3D pieces. All drawn here in code.

// A rounded speech bubble with a small tail at the bottom left, extruded into a soft slab.
export function makeBubbleGeometry(): THREE.ExtrudeGeometry {
  const w = 1.6;
  const h = 1.05;
  const r = 0.42;
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r * 0.6);
  // tail
  s.quadraticCurveTo(-w / 2, -h / 2 - 0.05, -w / 2 - 0.22, -h / 2 - 0.28);
  s.quadraticCurveTo(-w / 2 + 0.12, -h / 2 - 0.2, -w / 2 + r * 0.9, -h / 2);
  s.lineTo(-w / 2 + r, -h / 2);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.07,
    bevelSegments: 4,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}


/** A flat rounded rectangle, extruded: the body of a phone or a card. */
export function makeRoundedSlab(w: number, h: number, r: number, depth: number, bevel = 0.04): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

/** A flat arch (part of a ring between angles a0 and a1), extruded. */
export function makeArch(outer: number, inner: number, a0: number, a1: number, depth: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.absarc(0, 0, outer, a0, a1, false);
  s.absarc(0, 0, inner, a1, a0, true);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 16 });
}
