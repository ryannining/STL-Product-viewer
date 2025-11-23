import React, { forwardRef } from 'react';
import Viewport from './Viewport';

interface ViewerGridProps {
  fileUrl: string | null;
  color: string;
  label: string;
  rotation: [number, number, number];
  lightAzimuth: number;
  lightElevation: number;
  renderMode: 'solid' | 'wireframe';
  shadingMode: 'standard' | 'anime' | 'rim' | 'mixed';
  materialConfig: { specular: number; glossiness: number; diffuseness: number };
  edgeConfig: { threshold: number; thickness: number };
  resetCameraTrigger: number;
}

const ViewerGrid = forwardRef<HTMLDivElement, ViewerGridProps>((props, ref) => {
  const { fileUrl, label, resetCameraTrigger, ...viewportProps } = props;

  return (
    <div className="flex flex-col h-full w-full">
      <div ref={ref} className="relative w-full h-full bg-gray-950 p-1">
        
        {label && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 bg-black/70 text-white px-4 py-1 rounded-b-lg font-bold text-lg border-b border-x border-white/20 shadow-xl backdrop-blur-sm">
            {label}
          </div>
        )}

        <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-1">
          <Viewport 
            title="TOP (XY)" 
            url={fileUrl} 
            cameraPosition={[0, 100, 0]} 
            zoom={20}
            enableRotate={true}
            resetTrigger={resetCameraTrigger}
            {...viewportProps}
          />
          
          <Viewport 
            title="FRONT (XZ)" 
            url={fileUrl} 
            cameraPosition={[0, 0, 100]} 
            zoom={20}
            enableRotate={true}
            resetTrigger={resetCameraTrigger}
            {...viewportProps}
          />
          
          <Viewport 
            title="RIGHT (YZ)" 
            url={fileUrl} 
            cameraPosition={[100, 0, 0]} 
            zoom={20}
            enableRotate={true}
            resetTrigger={resetCameraTrigger}
            {...viewportProps}
          />
          
          <Viewport 
            title="ISO (Parallel)" 
            url={fileUrl} 
            cameraPosition={[50, 50, 50]} 
            zoom={20}
            enableRotate={true}
            resetTrigger={resetCameraTrigger}
            {...viewportProps}
          />
        </div>
      </div>
    </div>
  );
});

ViewerGrid.displayName = 'ViewerGrid';

export default ViewerGrid;