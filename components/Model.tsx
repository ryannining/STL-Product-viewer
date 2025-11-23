import React, { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { STLLoader } from 'three-stdlib';
import { Center, Edges } from '@react-three/drei';
import * as THREE from 'three';

// Extend the React JSX namespace
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      meshStandardMaterial: any;
      meshPhysicalMaterial: any;
      meshToonMaterial: any;
      meshBasicMaterial: any;
      group: any;
    }
  }
}

interface ModelProps {
  url: string;
  color: string;
  rotation: [number, number, number];
  renderMode: 'solid' | 'wireframe';
  shadingMode: 'standard' | 'anime' | 'rim' | 'mixed';
  materialConfig: { specular: number; glossiness: number; diffuseness: number };
  edgeConfig: { threshold: number; thickness: number };
}

const Model: React.FC<ModelProps> = ({ 
  url, 
  color, 
  rotation,
  renderMode,
  shadingMode,
  materialConfig,
  edgeConfig
}) => {
  const geometry = useLoader(STLLoader, url);

  useMemo(() => {
    if (geometry) {
      // Center the geometry so rotation is applied around the object's center
      geometry.center();

      if (!geometry.attributes.normal) {
        geometry.computeVertexNormals();
      }
    }
  }, [geometry]);

  const rotationRadians: [number, number, number] = [
    THREE.MathUtils.degToRad(rotation[0]),
    THREE.MathUtils.degToRad(rotation[1]),
    THREE.MathUtils.degToRad(rotation[2]),
  ];

  // Material Logic
  // Mapping:
  // Specular -> Metalness (Standard/Physical)
  // Glossiness -> 1 - Roughness
  const roughness = 1 - materialConfig.glossiness;
  const metalness = materialConfig.specular;

  return (
    <Center bottom>
      <group>
        {/* Main Solid Mesh */}
        <mesh 
          geometry={geometry} 
          rotation={rotationRadians}
          castShadow 
          receiveShadow
        >
          {shadingMode === 'standard' && (
            <meshStandardMaterial 
              color={color}
              roughness={roughness}
              metalness={metalness}
            />
          )}

          {shadingMode === 'mixed' && (
            <>
               <meshStandardMaterial 
                color={color}
                roughness={roughness}
                metalness={metalness}
              />
              {/* Mixed: Standard + Edges */}
              <Edges 
                threshold={edgeConfig.threshold} 
                color="#000" 
                opacity={0.5} 
                transparent 
                lineWidth={edgeConfig.thickness}
              />
            </>
          )}

          {shadingMode === 'anime' && (
            <>
              <meshToonMaterial 
                color={color}
              />
              {/* Anime always shows edges */}
              <Edges 
                threshold={edgeConfig.threshold} 
                color="black" 
                lineWidth={edgeConfig.thickness}
              />
            </>
          )}

          {shadingMode === 'rim' && (
            <meshPhysicalMaterial 
              color={color}
              roughness={roughness * 0.5} // Shinier by default
              metalness={metalness}
              clearcoat={1.0}
              clearcoatRoughness={0.1}
              iridescence={0.3}
            />
          )}
        </mesh>

        {/* 
          Separate Wireframe Overlay Mesh 
          This ensures the wireframe is rendered on top of the solid mesh,
          rather than conflicting with the solid material.
        */}
        {renderMode === 'wireframe' && (
           <mesh geometry={geometry} rotation={rotationRadians}>
              <meshBasicMaterial 
                wireframe 
                color="black" 
                transparent 
                opacity={0.3}
                depthTest={true}
                // Use polygonOffset to pull the wireframe slightly towards the camera
                // to prevent z-fighting with the solid mesh underneath
                polygonOffset
                polygonOffsetFactor={-2}
                polygonOffsetUnits={-2}
              />
           </mesh>
        )}
      </group>
    </Center>
  );
};

export default Model;