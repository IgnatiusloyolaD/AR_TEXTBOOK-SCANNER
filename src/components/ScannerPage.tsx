import { useState, useRef } from 'react';
import { Upload, Scan } from 'lucide-react';

interface ScannerPageProps {
  onImageUpload: (imageUrl: string, objectName: string) => void;
}

export default function ScannerPage({ onImageUpload }: ScannerPageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScanClick = () => {
    if (selectedImage) {
      setIsScanning(true);
      
      // Simulate image recognition
      setTimeout(() => {
        // Mock object detection - in real app this would use AI
        const mockObjects = ['Dinosaur', 'Lion', 'Eagle', 'Butterfly', 'Fish', 'Robot'];
        const randomObject = mockObjects[Math.floor(Math.random() * mockObjects.length)];
        
        onImageUpload(selectedImage, randomObject);
      }, 2000);
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-purple-700 flex flex-col items-center justify-center p-8">
      <h1 className="text-white mb-12 text-center">
        AR Textbook Scanner
      </h1>

      {/* Scanner Area */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20 shadow-2xl">
        <div
          className={`relative w-full aspect-video bg-black/30 rounded-2xl border-2 border-dashed border-white/40 flex flex-col items-center justify-center overflow-hidden transition-all ${
            isScanning ? 'animate-pulse' : ''
          }`}
        >
          {selectedImage ? (
            <>
              <img
                src={selectedImage}
                alt="Selected"
                className="w-full h-full object-contain"
              />
              {isScanning && (
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent animate-scan">
                  <div className="w-full h-1 bg-cyan-400 shadow-lg shadow-cyan-400/50" />
                </div>
              )}
            </>
          ) : (
            <>
              <Scan className="w-24 h-24 text-white/60 mb-4" />
              <p className="text-white/80 text-center">
                Upload an image or diagram to scan
              </p>
            </>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Scan Button */}
      <button
        onClick={handleScanClick}
        disabled={isScanning}
        className="mt-8 px-12 py-4 bg-white text-purple-600 rounded-full hover:bg-purple-100 transition-all transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
      >
        {isScanning ? (
          <>
            <div className="w-6 h-6 border-3 border-purple-600 border-t-transparent rounded-full animate-spin" />
            Scanning...
          </>
        ) : (
          <>
            <Upload className="w-6 h-6" />
            {selectedImage ? 'Scan the Diagram' : 'Upload Image'}
          </>
        )}
      </button>

      <style>{`
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
}
