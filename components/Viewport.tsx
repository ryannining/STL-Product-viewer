import React, { Suspense, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, OrthographicCamera, Environment, Bounds, useBounds } from '@react-three/drei';
import Model from './Model';
import * as THREE from 'three';

// Extend the React JSX namespace
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
    }
  }
}

interface ViewportProps {
  title: string;
  url: string | null;
  color: string;
  rotation: [number, number, number];
  cameraPosition: [number, number, number];
  zoom?: number;
  enableRotate?: boolean;
  lightAzimuth: number;
  lightElevation: number;
  renderMode: 'solid' | 'wireframe';
  shadingMode: 'standard' | 'anime' | 'rim' | 'mixed';
  materialConfig: { specular: number; glossiness: number; diffuseness: number };
  edgeConfig: { threshold: number; thickness: number };
  resetTrigger?: number;
}

// Helper component to access Bounds context and trigger refresh
const BoundsController = ({ resetTrigger }: { resetTrigger: number }) => {
  const bounds = useBounds();
  
  useEffect(() => {
    // When trigger changes, refresh bounds calculation, fit camera, and clip planes
    if (resetTrigger > 0) {
      bounds.refresh().fit().clip();
    }
  }, [resetTrigger, bounds]);

  return null;
};

const Viewport: React.FC<ViewportProps> = ({ 
  title, 
  url, 
  color, 
  rotation,
  cameraPosition, 
  zoom = 40, 
  enableRotate = false,
  lightAzimuth,
  lightElevation,
  renderMode,
  shadingMode,
  materialConfig,
  edgeConfig,
  resetTrigger = 0
}) => {
  
  // Calculate light position based on Azimuth (rotation around Y) and Elevation (rotation up from horizon)
  const lightPos = useMemo(() => {
    const azRad = (lightAzimuth * Math.PI) / 180;
    const elRad = (lightElevation * Math.PI) / 180;
    const radius = 50; // Increased radius for better shadow casting
    
    // Y is up
    const y = Math.sin(elRad) * radius;
    // Projected radius on XZ plane
    const radiusXZ = Math.cos(elRad) * radius;
    
    const x = Math.sin(azRad) * radiusXZ;
    const z = Math.cos(azRad) * radiusXZ;

    return [x, y, z] as [number, number, number];
  }, [lightAzimuth, lightElevation]);

  return (
    <div className="relative w-full h-full border border-gray-800 bg-gray-900 overflow-hidden group">
      <div className="absolute top-2 left-2 z-10 bg-black/50 px-2 py-1 rounded text-xs font-mono text-gray-300 select-none pointer-events-none border border-white/10 backdrop-blur-sm">
        {title}
      </div>
      
      <Canvas
        shadows
        gl={{ preserveDrawingBuffer: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        className="w-full h-full"
        dpr={[1, 2]}
      >
        <OrthographicCamera 
          makeDefault 
          position={cameraPosition} 
          zoom={zoom} 
          near={-200}
          far={200}
        />

        {/* Dynamic Lighting */}
        <ambientLight intensity={0.5 * materialConfig.diffuseness} />
        <directionalLight 
          position={lightPos} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />
        {/* Backlight / Rim light helper (always opposite to main light) */}
        <directionalLight position={[-lightPos[0], -10, -lightPos[2]]} intensity={0.3} />

        <Environment preset="city" />

        <Suspense fallback={null}>
          {url && (
            // Removed 'observe' prop so it doesn't auto-resize on rotation
            // Key set to url ensures it refits on new file load
            <Bounds key={url} fit clip margin={1.2}>
              <Model 
                url={url} 
                color={color} 
                rotation={rotation}
                renderMode={renderMode}
                shadingMode={shadingMode}
                materialConfig={materialConfig}
                edgeConfig={edgeConfig}
              />
              <BoundsController resetTrigger={resetTrigger} />
            </Bounds>
          )}
          
          {/* 
             Grid Position: -1.0
             The Model uses <Center bottom>, aligning the object's lowest point to Y=0.
             Placing the grid at -1.0 ensures it acts as a floor but sits safely below 
             the geometry to prevent z-fighting (clipping) or rendering intersections, 
             especially with flat bottomed objects.
          */}
          <Grid 
            position={[0, -200, 0]} 
            args={[500, 500]} 
            cellSize={10} 
            cellThickness={0.6} 
            cellColor="#4b5563" 
            sectionSize={50} 
            sectionThickness={1} 
            sectionColor="#6b7280" 
            fadeDistance={1000} 
            infiniteGrid
          />
        </Suspense>

        <OrbitControls 
          makeDefault 
          enableRotate={enableRotate} 
          enablePan={true} 
          enableZoom={true}
          screenSpacePanning={true}
          minZoom={1}
          maxZoom={1000}
        />
      </Canvas>
    </div>
  );
};

export default Viewport;