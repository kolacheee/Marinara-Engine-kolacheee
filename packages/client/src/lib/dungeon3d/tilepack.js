import * as THREE from 'three';
import { loadTileSurfaces, tileSurfaceGLSL } from '../overworld3d/tilepack.js';

/** Pack colours only; masks, geometry, wall cutaways and prop materials remain scene-owned. */
export async function dungeonSurfaces(pack, map) {
  const art = await loadTileSurfaces(pack, [['dn_floor'], ['dn_liquid'], ['dn_wall_face', 'dn_wall'], ['dn_wall_top'], ['dn_wall']]);
  if (!art) return null;
  const { width, height, ground } = map;
  const solid = (x, y) => x < 0 || y < 0 || x >= width || y >= height || !['floor', 'liquid'].includes(ground[y * width + x]);
  const masks = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) masks[y * width + x] =
    (solid(x, y - 1) ? 1 : 0) | (solid(x + 1, y) ? 2 : 0) | (solid(x, y + 1) ? 4 : 0) | (solid(x - 1, y) ? 8 : 0);
  const tops = new THREE.DataTexture(masks, width, height, THREE.RedFormat);
  tops.magFilter = tops.minFilter = THREE.NearestFilter; tops.needsUpdate = true;
  const materials = new Set();
  return {
    apply(material, kind, glow = 0) {
      // No shader change for a missing slot; failed sheets take precisely the old path.
      if (kind === 'wall' ? !art.entries.slice(2).some((e) => e.length) : !art.entries[kind === 'floor' ? 0 : 1].length) return material;
      const before = material.onBeforeCompile.bind(material), key = material.customProgramCacheKey();
      material.onBeforeCompile = (sh) => {
        before(sh);
        Object.assign(sh.uniforms, art.uniforms, { tPackTops: { value: tops } });
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPackP; varying vec3 vPackN;')
          .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
            vec4 packPosition = vec4(transformed, 1.);
            #ifdef USE_INSTANCING
              packPosition = instanceMatrix * packPosition;
            #endif
            vPackP = (modelMatrix * packPosition).xyz;
            vPackN = normalize(mat3(modelMatrix) * objectNormal);`);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
          ${tileSurfaceGLSL}
          varying vec3 vPackP; varying vec3 vPackN; uniform sampler2D tPackTops;
          vec4 dungeonWallArt() {
            if (abs(normalize(vPackN).y) > .65) {
              if (texelFetch(tPackRects, ivec2(0, 3), 0).w < .5) return tileSurface(4, vPackP.xz);
              ivec2 cell = clamp(ivec2(floor(vPackP.xz)), ivec2(0), textureSize(tPackTops, 0) - 1);
              int mask = int(texelFetch(tPackTops, cell, 0).r * 255. + .5);
              return tileSurface(3, vec2(float(mask % 4), float(mask / 4)) + fract(vPackP.xz));
            }
            // One cell per world unit at both full height and cutaway height. North is the top of the image.
            return tileSurface(2, vec2(abs(vPackN.x) > abs(vPackN.z) ? vPackP.z : vPackP.x, -vPackP.y));
          }
        `).replace('#include <color_fragment>', `#include <color_fragment>
          vec4 packColour = ${kind === 'wall' ? 'dungeonWallArt()' : `tileSurface(${kind === 'floor' ? 0 : 1}, vPackP.xz)`};
          diffuseColor.rgb = mix(diffuseColor.rgb, packColour.rgb, packColour.a);
        `).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance = mix(totalEmissiveRadiance, packColour.rgb * ${Number(glow).toFixed(4)}, packColour.a);
        `);
      };
      material.customProgramCacheKey = () => key + ':tilepack:' + kind + ':' + glow;
      materials.add(material);
      return material;
    },
    dispose() { art.dispose(); tops.dispose(); for (const m of materials) m.dispose(); },
  };
}
