
import React, { useRef, useEffect, useState, useCallback } from 'react';

interface CameraViewProps {
  onCapture: (imageUri: string) => void;
  onClose: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose, isDarkMode, onToggleTheme }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isFlashOn, setIsFlashOn] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const constraints = {
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      };
      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      // Fallback: If camera fails, let's show a placeholder button
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="bg-black h-screen flex flex-col relative overflow-hidden">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-10 pb-4 px-6 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent">
        <button 
          onClick={onClose}
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <span className="text-white font-semibold text-lg tracking-wide drop-shadow-md">Tirar Foto</span>
        <div className="flex gap-2">
          <button 
            onClick={onToggleTheme}
            className="flex items-center justify-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white"
          >
            <span className={`material-symbols-outlined ${isDarkMode ? 'filled' : ''}`}>
              {isDarkMode ? 'dark_mode' : 'light_mode'}
            </span>
          </button>
          <button 
            onClick={() => setIsFlashOn(!isFlashOn)}
            className={`flex items-center justify-center h-10 w-10 rounded-full backdrop-blur-md text-white transition-colors ${isFlashOn ? 'bg-yellow-400/50' : 'bg-white/20'}`}
          >
            <span className={`material-symbols-outlined text-xl ${isFlashOn ? 'filled' : ''}`}>flash_on</span>
          </button>
        </div>
      </div>

      {/* Viewfinder Area */}
      <div className="relative flex-1 w-full bg-gray-900 overflow-hidden">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Camera Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="w-full h-full grid grid-cols-3 grid-rows-3">
            <div className="border-r border-b border-white/40"></div>
            <div className="border-r border-b border-white/40"></div>
            <div className="border-b border-white/40"></div>
            <div className="border-r border-b border-white/40"></div>
            <div className="border-r border-b border-white/40 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-primary rounded-lg opacity-80 shadow-[0_0_15px_rgba(19,127,236,0.6)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-primary rounded-full"></div>
              </div>
            </div>
            <div className="border-b border-white/40"></div>
            <div className="border-r border-white/40"></div>
            <div className="border-r border-white/40"></div>
            <div></div>
          </div>
        </div>

        {/* Product Guide Frame */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 px-8">
          <div className="w-full aspect-square max-w-sm rounded-3xl border-2 border-white/70 shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] flex flex-col items-center justify-end pb-4">
            <span className="bg-black/50 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                Posicione o produto aqui
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-background-light dark:bg-background-dark w-full px-8 pt-6 pb-12 rounded-t-3xl z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] flex flex-col gap-6">
        <div className="flex items-center justify-center gap-6">
          <button className="text-xs font-semibold text-gray-400 uppercase tracking-wider py-1">Vídeo</button>
          <button className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider border border-primary/20">Foto</button>
          <button className="text-xs font-semibold text-gray-400 uppercase tracking-wider py-1">Quadrado</button>
        </div>

        <div className="flex items-center justify-between mt-2">
          <button className="flex shrink-0 items-center justify-center size-12 rounded-lg bg-gray-200 dark:bg-gray-800 overflow-hidden border border-gray-300 dark:border-gray-700">
             <div className="w-full h-full bg-cover bg-center bg-[url('https://picsum.photos/100/100')]"></div>
          </button>
          <button 
            onClick={takePhoto}
            className="group relative flex shrink-0 items-center justify-center size-20 rounded-full border-4 border-gray-300 dark:border-gray-600 bg-transparent transition-all active:scale-95"
          >
            <div className="size-16 rounded-full bg-primary shadow-lg shadow-primary/40 group-hover:bg-blue-600 transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-3xl opacity-0 group-active:opacity-100 transition-opacity duration-75">camera</span>
            </div>
          </button>
          <button className="flex shrink-0 items-center justify-center size-12 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-transparent dark:border-gray-700">
            <span className="material-symbols-outlined text-2xl">flip_camera_ios</span>
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraView;
