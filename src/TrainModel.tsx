import { useEffect } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useMemo } from 'react';

interface TrainModelProps {
  color: string;
  brand: string;
  doorWindowColor?: string;
  [key: string]: any;
}

export function TrainModel({ color, brand, doorWindowColor, ...props }: TrainModelProps) {
  // Use a try-catch pattern or handle loading errors gracefully if model doesn't exist yet
  const { scene, materials } = useGLTF('/models/cc_206_ge-cm20emp_locomotive_-_pt._kai.glb');

  // Load brand texture
  const brandTexture = useTexture('/textures/bni.png');
  brandTexture.flipY = false;
  brandTexture.colorSpace = THREE.SRGBColorSpace;
  brandTexture.wrapS = THREE.RepeatWrapping;
  brandTexture.wrapT = THREE.RepeatWrapping;
  brandTexture.repeat.set(1, 1); // Less repetition for a cleaner look

  const labbaikTexture = useTexture('/textures/rotio.jpg');
  labbaikTexture.flipY = false;
  labbaikTexture.colorSpace = THREE.SRGBColorSpace;
  labbaikTexture.wrapS = THREE.RepeatWrapping;
  labbaikTexture.wrapT = THREE.RepeatWrapping;
  labbaikTexture.repeat.set(1.5, 1.5);

  const artworkTexture = useTexture('/textures/artwork.png');
  artworkTexture.flipY = false;
  artworkTexture.colorSpace = THREE.SRGBColorSpace;
  artworkTexture.wrapS = THREE.RepeatWrapping;
  artworkTexture.wrapT = THREE.RepeatWrapping;
  artworkTexture.repeat.set(1.5, 1.5);

  // Generate procedural stripe pattern
  const stripeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#fbbf24'; // Yellow
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = '#000000'; // Black
      ctx.translate(128, 128);
      ctx.rotate(Math.PI / 4);
      for (let i = -300; i < 300; i += 40) {
        ctx.fillRect(i, -300, 20, 600);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 10);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    return tex;
  }, []);

  useEffect(() => {
    if (scene && materials) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material;

          // Target 'cat_bodi_oranye' for the stripe color
          // Target 'cat_bodi_putih' for the brand/pattern image
          // Target 'kaca_glass', 'cat_bodi_merah', 'cat_bodi_biru' for doors and windows
          const targetMaterials = ['cat_bodi_oranye', 'cat_bodi_putih', 'kaca_glass', 'cat_bodi_merah', 'cat_bodi_biru'];
          if (targetMaterials.includes(material.name)) {
            // Get original material from the materials object to always start fresh
            const originalMat = materials[material.name] as THREE.MeshStandardMaterial;
            if (originalMat) {
              const newMat = originalMat.clone();

              // Handle Stripe Color ('cat_bodi_oranye')
              if (material.name === 'cat_bodi_oranye') {
                if (color !== 'original') {
                  newMat.color.set(color);
                }
              }

              // Handle Doors and Windows Color ('kaca_glass', 'cat_bodi_merah', 'cat_bodi_biru')
              if (material.name === 'kaca_glass' || material.name === 'cat_bodi_merah' || material.name === 'cat_bodi_biru') {
                if (doorWindowColor && doorWindowColor !== 'original') {
                  newMat.color.set(doorWindowColor);
                  if (material.name === 'kaca_glass') {
                    newMat.transparent = true;
                    newMat.opacity = 0.7; // Keep glass slightly transparent
                    newMat.roughness = 0.1;
                    newMat.metalness = 0.5;
                  }
                }
              }

              // Handle Brand Ad / Pattern ('cat_bodi_putih')
              if (material.name === 'cat_bodi_putih') {
                // Add material properties for a more professional, realistic painted metal look
                newMat.roughness = 0.4;
                newMat.metalness = 0.1;
                newMat.envMapIntensity = 1.0;

                if (brand === 'brand1') {
                  newMat.map = brandTexture;
                  newMat.color.set(0xffffff); // Clear any tint
                  newMat.needsUpdate = true;
                } else if (brand === 'labbaik') {
                  newMat.map = labbaikTexture;
                  newMat.color.set(0xffffff); // Clear any tint
                  newMat.needsUpdate = true;
                } else if (brand === 'artwork') {
                  newMat.map = artworkTexture;
                  newMat.color.set(0xffffff); // Clear any tint
                  newMat.needsUpdate = true;
                } else if (brand === 'pattern1') {
                  newMat.map = stripeTexture;
                  newMat.color.set(0xffffff); // Clear any tint
                  newMat.needsUpdate = true;
                } else {
                  // Keep original map and color
                  newMat.map = originalMat.map;
                  newMat.color.copy(originalMat.color);
                  newMat.needsUpdate = true;
                }
              }

              child.material = newMat;
            }
          }
        }
      });
    }
  }, [color, brand, doorWindowColor, scene, materials, brandTexture, labbaikTexture, stripeTexture]);

  return (
    <group {...props} dispose={null}>
      {/* 
        This will render the entire model as is. 
        Once the model is loaded, we can inspect its structure using console.log(nodes)
        and extract specific meshes to apply the colors/textures to specific parts.
      */}
      <primitive object={scene} />
    </group>
  );
}

// Preload the model so it loads faster
useGLTF.preload('/models/cc_206_ge-cm20emp_locomotive_-_pt._kai.glb');
