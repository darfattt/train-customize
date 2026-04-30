import React from 'react';
import { useProgress } from '@react-three/drei';
import { Palette, Image as ImageIcon } from 'lucide-react';

interface UIProps {
  trainColor: string;
  setTrainColor: (color: string) => void;
  activeBrand: string;
  setActiveBrand: (brand: string) => void;
  doorWindowColor: string;
  setDoorWindowColor: (color: string) => void;
}

const COLORS = [
  { name: 'Original', value: 'original' },
  { name: 'White', value: '#ffffff' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Dark Gray', value: '#334155' },
];

const BRANDS = [
  { id: 'none', name: 'None' },
  { id: 'brand1', name: 'BNI' },
  { id: 'labbaik', name: 'Roti O' },
  { id: 'artwork', name: 'Artwork' },
  { id: 'pattern1', name: 'Hazard Stripes Pattern' },
];

export function UI({ trainColor, setTrainColor, activeBrand, setActiveBrand, doorWindowColor, setDoorWindowColor }: UIProps) {
  const { progress, active } = useProgress();

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8">

      {/* Header */}
      <header className="flex justify-between items-start pointer-events-auto">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">Train Customization</h1>
          <p className="text-zinc-300 mt-2 font-medium">Configure color and branding in real-time 3D.</p>
        </div>
      </header>

      {/* Loading Overlay */}
      {active && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a1a]/80 backdrop-blur-sm z-50 pointer-events-auto">
          <div className="flex flex-col items-center">
            <div className="w-64 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-white mt-4 font-medium animate-pulse">
              Loading Model... {progress.toFixed(0)}%
            </p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-6 pointer-events-auto self-end lg:self-start">

        {/* Color Picker Panel */}
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl w-72">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-zinc-400" />
            <h2 className="text-lg font-semibold text-white">Stripe Color</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {COLORS.map((c) => (
              <button
                key={c.name}
                onClick={() => setTrainColor(c.value)}
                className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${trainColor === c.value ? 'border-white scale-110' : 'border-transparent'
                  }`}
                style={{ backgroundColor: c.value }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Branding Panel */}
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl w-72">
          <div className="flex items-center gap-2 mb-4">
            <ImageIcon className="w-5 h-5 text-zinc-400" />
            <h2 className="text-lg font-semibold text-white">Brand Marketing</h2>
          </div>
          <div className="flex flex-col gap-2">
            {BRANDS.map((b) => (
              <button
                key={b.id}
                onClick={() => setActiveBrand(b.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors text-left ${activeBrand === b.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        {/* Door & Window Color Panel */}
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl w-72">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-zinc-400" />
            <h2 className="text-lg font-semibold text-white">Door & Window Color</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {COLORS.map((c) => (
              <button
                key={c.name}
                onClick={() => setDoorWindowColor(c.value)}
                className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${doorWindowColor === c.value ? 'border-white scale-110' : 'border-transparent'
                  }`}
                style={{ backgroundColor: c.value }}
                title={c.name}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
