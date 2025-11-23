import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import ViewerGrid from './components/ViewerGrid';
import Sidebar from './components/Sidebar';
import { SavedScreenshot } from './types';
import { saveScreenshot, getHistory, clearHistory } from './utils/storage';

const App: React.FC = () => {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [color, setColor] = useState<string>('#3b82f6');
  const [label, setLabel] = useState<string>('');
  
  // Transform State
  const [rotation, setRotation] = useState<[number, number, number]>([0, 0, 0]);
  
  // Rendering State
  const [lightAzimuth, setLightAzimuth] = useState<number>(45);
  const [lightElevation, setLightElevation] = useState<number>(45); // Default 45 degrees
  const [renderMode, setRenderMode] = useState<'solid' | 'wireframe'>('solid');
  
  // Updated shading mode type to include 'mixed'
  const [shadingMode, setShadingMode] = useState<'standard' | 'anime' | 'rim' | 'mixed'>('standard');
  
  const [materialConfig, setMaterialConfig] = useState({
    specular: 0.5,
    glossiness: 0.5,
    diffuseness: 1.0,
  });

  // Edge/Line Configuration
  const [edgeConfig, setEdgeConfig] = useState({
    threshold: 15, // Angle threshold in degrees
    thickness: 1,  // Line width in pixels
  });

  const [history, setHistory] = useState<SavedScreenshot[]>([]);
  
  // Camera Reset Trigger (increments to trigger effect)
  const [resetCameraTrigger, setResetCameraTrigger] = useState<number>(0);
  
  const captureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFileUrl(url);
      setLabel(file.name.replace(/\.[^/.]+$/, ""));
      setRotation([0, 0, 0]);
      // Reset camera on new file load
      setResetCameraTrigger(prev => prev + 1);
    }
  };

  const handleResetCamera = () => {
    setResetCameraTrigger(prev => prev + 1);
  };

  const handleScreenshot = async () => {
    if (!captureRef.current) return;

    try {
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#030712', // Match gray-950
        scale: 2,
        logging: false,
        useCORS: true,
      });

      const imageData = canvas.toDataURL('image/png');
      const newEntry = saveScreenshot(imageData, label);
      setHistory(prev => [newEntry, ...prev].slice(0, 10));
      
    } catch (error) {
      console.error("Screenshot failed:", error);
      alert("Failed to capture screenshot.");
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Clear all saved screenshots?")) {
      clearHistory();
      setHistory([]);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gray-950 text-white font-sans overflow-hidden">
      <Sidebar 
        onFileUpload={handleFileUpload}
        color={color}
        setColor={setColor}
        label={label}
        setLabel={setLabel}
        rotation={rotation}
        setRotation={setRotation}
        lightAzimuth={lightAzimuth}
        setLightAzimuth={setLightAzimuth}
        lightElevation={lightElevation}
        setLightElevation={setLightElevation}
        renderMode={renderMode}
        setRenderMode={setRenderMode}
        shadingMode={shadingMode}
        setShadingMode={setShadingMode}
        materialConfig={materialConfig}
        setMaterialConfig={setMaterialConfig}
        edgeConfig={edgeConfig}
        setEdgeConfig={setEdgeConfig}
        onScreenshot={handleScreenshot}
        onResetCamera={handleResetCamera}
        history={history}
        onClearHistory={handleClearHistory}
        fileLoaded={!!fileUrl}
      />
      
      <main className="flex-1 h-full overflow-hidden flex flex-col relative">
        {!fileUrl ? (
          <div className="flex-1 flex items-center justify-center text-gray-600 flex-col gap-4">
            <div className="w-16 h-16 border-4 border-gray-800 border-t-blue-500 rounded-full animate-spin" />
            <p>Upload an STL file to begin</p>
          </div>
        ) : (
          <ViewerGrid 
            ref={captureRef}
            fileUrl={fileUrl} 
            color={color} 
            rotation={rotation}
            label={label}
            lightAzimuth={lightAzimuth}
            lightElevation={lightElevation}
            renderMode={renderMode}
            shadingMode={shadingMode}
            materialConfig={materialConfig}
            edgeConfig={edgeConfig}
            resetCameraTrigger={resetCameraTrigger}
          />
        )}
      </main>
    </div>
  );
};

export default App;