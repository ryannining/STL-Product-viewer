import React from 'react';
import { Upload, Camera, Trash2, Download, History, Palette, Type, RefreshCw, Box, Sun, Layers, Sliders, RotateCcw, Scissors } from 'lucide-react';
import { SavedScreenshot } from '../types';

interface SidebarProps {
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  color: string;
  setColor: (c: string) => void;
  label: string;
  setLabel: (l: string) => void;
  rotation: [number, number, number];
  setRotation: (r: [number, number, number]) => void;
  lightAzimuth: number;
  setLightAzimuth: (v: number) => void;
  lightElevation: number;
  setLightElevation: (v: number) => void;
  renderMode: 'solid' | 'wireframe';
  setRenderMode: (m: 'solid' | 'wireframe') => void;
  shadingMode: 'standard' | 'anime' | 'rim' | 'mixed';
  setShadingMode: (m: 'standard' | 'anime' | 'rim' | 'mixed') => void;
  materialConfig: { specular: number; glossiness: number; diffuseness: number };
  setMaterialConfig: (c: { specular: number; glossiness: number; diffuseness: number }) => void;
  edgeConfig: { threshold: number; thickness: number };
  setEdgeConfig: (c: { threshold: number; thickness: number }) => void;
  onScreenshot: () => void;
  onResetCamera: () => void;
  history: SavedScreenshot[];
  onClearHistory: () => void;
  fileLoaded: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  onFileUpload,
  color,
  setColor,
  label,
  setLabel,
  rotation,
  setRotation,
  lightAzimuth,
  setLightAzimuth,
  lightElevation,
  setLightElevation,
  renderMode,
  setRenderMode,
  shadingMode,
  setShadingMode,
  materialConfig,
  setMaterialConfig,
  edgeConfig,
  setEdgeConfig,
  onScreenshot,
  onResetCamera,
  history,
  onClearHistory,
  fileLoaded
}) => {
  const handleRotationChange = (index: 0 | 1 | 2, value: string) => {
    const numVal = parseFloat(value) || 0;
    const newRotation = [...rotation] as [number, number, number];
    newRotation[index] = numVal;
    setRotation(newRotation);
  };

  const handleMaterialChange = (key: keyof typeof materialConfig, value: string) => {
    setMaterialConfig({
      ...materialConfig,
      [key]: parseFloat(value)
    });
  };

  return (
    <aside className="w-80 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          QuadView Studio
        </h1>
        <p className="text-xs text-gray-500 mt-1">Professional STL Inspector</p>
      </div>

      <div className="p-4 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
        
        {/* File Upload */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Model Source</label>
          <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-700 border-dashed rounded-lg cursor-pointer bg-gray-800/50 hover:bg-gray-800 transition-colors group">
            <div className="flex flex-col items-center justify-center pt-2">
              <Upload className="w-5 h-5 text-gray-400 group-hover:text-blue-400 mb-1" />
              <p className="text-xs text-gray-400">
                <span className="font-semibold">Click to upload</span> STL
              </p>
            </div>
            <input type="file" className="hidden" accept=".stl" onChange={onFileUpload} />
          </label>
        </div>

        {/* Global Object Controls */}
        <div className="space-y-4 border-t border-gray-800 pt-4">
           {/* Color & Label */}
           <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-gray-300 font-semibold">
                <Palette className="w-3 h-3" /> Color
              </label>
              <div className="flex items-center gap-2 h-8 bg-gray-950 rounded border border-gray-700 px-1">
                <input 
                  type="color" 
                  value={color} 
                  onChange={(e) => setColor(e.target.value)}
                  className="h-6 w-6 rounded cursor-pointer bg-transparent border-0 p-0"
                />
                <span className="text-[10px] font-mono text-gray-500">{color}</span>
              </div>
            </div>

             <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-gray-300 font-semibold">
                <Type className="w-3 h-3" /> Label
              </label>
              <input 
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Part Name"
                className="w-full h-8 bg-gray-950 border border-gray-700 rounded px-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
           </div>

           {/* Rotation */}
           <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-gray-300 font-semibold">
                <Box className="w-3 h-3" /> Orientation
              </label>
              <button 
                onClick={() => setRotation([0,0,0])}
                className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['X', 'Y', 'Z'].map((axis, i) => (
                <div key={axis} className="bg-gray-950 border border-gray-700 rounded flex items-center px-2 py-1">
                  <span className="text-[10px] text-gray-500 font-mono mr-1">{axis}</span>
                  <input 
                    type="number" 
                    value={rotation[i]}
                    onChange={(e) => handleRotationChange(i as 0|1|2, e.target.value)}
                    className="w-full bg-transparent text-xs text-right focus:outline-none"
                  />
                </div>
              ))}
            </div>
           </div>
        </div>

        {/* Rendering & Shading */}
        <div className="space-y-4 border-t border-gray-800 pt-4">
           <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
             <Layers className="w-3 h-3" /> Rendering
           </h2>
           
           <div className="space-y-3">
             {/* Render Mode */}
             <div className="grid grid-cols-2 gap-2 p-1 bg-gray-950 rounded-lg border border-gray-800">
               <button 
                onClick={() => setRenderMode('solid')}
                className={`text-xs py-1.5 rounded transition-colors ${renderMode === 'solid' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
               >
                 Solid
               </button>
               <button 
                onClick={() => setRenderMode('wireframe')}
                className={`text-xs py-1.5 rounded transition-colors ${renderMode === 'wireframe' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
               >
                 + Wireframe
               </button>
             </div>

             {/* Shading Mode */}
             <div className="space-y-1">
               <label className="text-[10px] text-gray-400 ml-1">Shading Style</label>
               <select 
                value={shadingMode}
                onChange={(e) => setShadingMode(e.target.value as any)}
                className="w-full bg-gray-950 border border-gray-700 rounded px-2 py-1.5 text-xs text-white focus:outline-none"
               >
                 <option value="standard">Standard (PBR)</option>
                 <option value="mixed">Hybrid (Standard + Lines)</option>
                 <option value="anime">Anime (Cel)</option>
                 <option value="rim">Rim Light (Glossy)</option>
               </select>
             </div>

             {/* Edge Settings (Conditional) */}
             {(shadingMode === 'mixed' || shadingMode === 'anime') && (
               <div className="pt-2 space-y-3 border-t border-gray-800/50 mt-2">
                 <h3 className="text-[10px] font-bold text-gray-500 flex items-center gap-1 uppercase">
                   <Scissors className="w-3 h-3" /> Edge Settings
                 </h3>
                 
                 <div className="space-y-1">
                   <div className="flex justify-between text-[10px] text-gray-400">
                     <span>Angle Threshold</span>
                     <span>{edgeConfig.threshold}°</span>
                   </div>
                   <input 
                     type="range" min="1" max="180" step="1"
                     value={edgeConfig.threshold}
                     onChange={(e) => setEdgeConfig({...edgeConfig, threshold: parseInt(e.target.value)})}
                     className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-green-500"
                   />
                   <p className="text-[9px] text-gray-600">Lower = More detail lines</p>
                 </div>

                 <div className="space-y-1">
                   <div className="flex justify-between text-[10px] text-gray-400">
                     <span>Line Thickness</span>
                     <span>{edgeConfig.thickness}px</span>
                   </div>
                   <input 
                     type="range" min="1" max="10" step="0.5"
                     value={edgeConfig.thickness}
                     onChange={(e) => setEdgeConfig({...edgeConfig, thickness: parseFloat(e.target.value)})}
                     className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-green-500"
                   />
                 </div>
               </div>
             )}

           </div>
        </div>

        {/* Lighting & Material */}
        <div className="space-y-4 border-t border-gray-800 pt-4">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
             <Sliders className="w-3 h-3" /> Material & Light
           </h2>

          {/* Light Position */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] text-gray-400">
              <span className="flex items-center gap-1"><Sun className="w-3 h-3" /> Light Direction</span>
            </div>
            
            <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-500 px-1">
                 <span>Rotate</span>
                 <span>{lightAzimuth}°</span>
               </div>
               <input 
                 type="range" min="0" max="360" 
                 value={lightAzimuth}
                 onChange={(e) => setLightAzimuth(parseInt(e.target.value))}
                 className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
               />
            </div>
            
            <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-500 px-1">
                 <span>Height</span>
                 <span>{lightElevation}°</span>
               </div>
               <input 
                 type="range" min="5" max="90" 
                 value={lightElevation}
                 onChange={(e) => setLightElevation(parseInt(e.target.value))}
                 className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
               />
            </div>
          </div>

          {/* Material Sliders */}
          <div className="space-y-3 pt-2">
             <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-400">
                 <span>Specular (Metal)</span>
                 <span>{(materialConfig.specular * 100).toFixed(0)}%</span>
               </div>
               <input 
                 type="range" min="0" max="1" step="0.05"
                 value={materialConfig.specular}
                 onChange={(e) => handleMaterialChange('specular', e.target.value)}
                 className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
               />
             </div>
             
             <div className="space-y-1">
               <div className="flex justify-between text-[10px] text-gray-400">
                 <span>Glossiness</span>
                 <span>{(materialConfig.glossiness * 100).toFixed(0)}%</span>
               </div>
               <input 
                 type="range" min="0" max="1" step="0.05"
                 value={materialConfig.glossiness}
                 onChange={(e) => handleMaterialChange('glossiness', e.target.value)}
                 className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
               />
             </div>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-gray-800 pt-4 space-y-2">
          <button
            onClick={onResetCamera}
            disabled={!fileLoaded}
            className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-gray-300 py-2 rounded-lg font-medium transition-colors text-sm border border-gray-700"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Views
          </button>
          
          <button
            onClick={onScreenshot}
            disabled={!fileLoaded}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20 text-sm"
          >
            <Camera className="w-4 h-4" />
            Capture View
          </button>
        </div>

        {/* History */}
        <div className="border-t border-gray-800 pt-4 flex-1">
          <div className="flex items-center justify-between mb-3">
            <h2 className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-500 font-semibold">
              <History className="w-3 h-3" /> History
            </h2>
            {history.length > 0 && (
              <button onClick={onClearHistory} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                <Trash2 className="w-3 h-3" /> Clear
              </button>
            )}
          </div>
          
          <div className="space-y-3">
            {history.length === 0 ? (
              <div className="text-center py-4 text-gray-600 text-xs italic">
                No screenshots.
              </div>
            ) : (
              history.map((shot) => (
                <div key={shot.id} className="bg-gray-800 rounded-lg p-2 border border-gray-700 group relative">
                  <div className="aspect-video w-full bg-gray-900 mb-2 rounded overflow-hidden border border-gray-950">
                    <img src={shot.imageData} alt="Capture" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="overflow-hidden">
                       <p className="text-xs font-bold text-gray-300 truncate">{shot.label || 'Untitled'}</p>
                       <p className="text-[10px] text-gray-500">{new Date(shot.timestamp).toLocaleTimeString()}</p>
                    </div>
                    <a 
                      href={shot.imageData} 
                      download={`capture-${shot.timestamp}.png`}
                      className="p-1.5 bg-gray-700 hover:bg-blue-600 text-white rounded transition-colors"
                      title="Download PNG"
                    >
                      <Download className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;