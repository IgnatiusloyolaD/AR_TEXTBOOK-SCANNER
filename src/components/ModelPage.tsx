import { useState, useEffect, useRef } from 'react';
import { RotateCw, X, Info, Home } from 'lucide-react';

interface ModelPageProps {
  objectName: string;
  imageUrl: string;
  onReset: () => void;
}

interface ModelPart {
  id: string;
  name: string;
  position: { x: number; y: number };
  info: string;
}

export default function ModelPage({ objectName, imageUrl, onReset }: ModelPageProps) {
  const [selectedPart, setSelectedPart] = useState<ModelPart | null>(null);
  const [rotation, setRotation] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [rotationX, setRotationX] = useState(0);
  const [zoomRotation, setZoomRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const modelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-rotate the main model
    const interval = setInterval(() => {
      if (!selectedPart && !isDragging) {
        setRotationY((prev) => (prev + 0.5) % 360);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [selectedPart, isDragging]);

  useEffect(() => {
    // Auto-rotate zoomed part
    if (selectedPart) {
      const interval = setInterval(() => {
        setZoomRotation((prev) => (prev + 1) % 360);
      }, 30);

      return () => clearInterval(interval);
    }
  }, [selectedPart]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      
      setRotationY((prev) => (prev + deltaX * 0.5) % 360);
      setRotationX((prev) => Math.max(-90, Math.min(90, prev - deltaY * 0.5)));
      
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getModelParts = (): ModelPart[] => {
    const partsMap: { [key: string]: ModelPart[] } = {
      'Dinosaur': [
        { id: 'head', name: 'Head', position: { x: 50, y: 20 }, info: 'The dinosaur head contains powerful jaws with sharp teeth designed for tearing flesh. The skull structure shows advanced sensory organs including large eye sockets for excellent vision and nasal cavities for keen sense of smell.' },
        { id: 'body', name: 'Body', position: { x: 50, y: 50 }, info: 'The massive body houses the dinosaur\'s vital organs and provides the structural support needed for its enormous size. The ribcage is reinforced to protect internal organs while allowing flexibility for movement.' },
        { id: 'tail', name: 'Tail', position: { x: 80, y: 60 }, info: 'The long, muscular tail serves as a counterbalance to the heavy head and body. It can be used as a powerful weapon for defense and helps maintain stability during movement.' },
        { id: 'legs', name: 'Legs', position: { x: 50, y: 80 }, info: 'The powerful hind legs are built for both speed and support, featuring strong muscles and reinforced bones. The leg structure allows for efficient bipedal or quadrupedal locomotion depending on the species.' }
      ],
      'Lion': [
        { id: 'mane', name: 'Mane', position: { x: 50, y: 25 }, info: 'The magnificent mane is a distinctive feature of male lions, serving both as protection during fights and as a visual display of health and dominance. Darker, fuller manes indicate stronger, more capable males.' },
        { id: 'head', name: 'Head', position: { x: 50, y: 30 }, info: 'The lion\'s head features powerful jaw muscles and sharp canine teeth up to 3 inches long. Enhanced sensory organs including whiskers help detect prey and navigate in darkness.' },
        { id: 'body', name: 'Body', position: { x: 50, y: 55 }, info: 'The muscular body is built for explosive power and endurance. Lions have a flexible spine and strong shoulders that enable them to take down prey much larger than themselves.' },
        { id: 'paws', name: 'Paws', position: { x: 50, y: 85 }, info: 'Large paws with retractable claws provide excellent traction and are used for gripping prey. The soft pads allow for silent stalking, essential for successful hunting.' }
      ],
      'Eagle': [
        { id: 'beak', name: 'Beak', position: { x: 45, y: 25 }, info: 'The sharp, hooked beak is designed for tearing flesh and is one of the eagle\'s most formidable weapons. Made of keratin, it continuously grows and is shaped through use.' },
        { id: 'wings', name: 'Wings', position: { x: 50, y: 50 }, info: 'The powerful wings can span up to 7 feet and are built for both soaring and rapid, powerful flight. The wing structure allows eagles to ride thermal currents and dive at speeds exceeding 100 mph.' },
        { id: 'talons', name: 'Talons', position: { x: 50, y: 80 }, info: 'Sharp, curved talons can exert over 400 pounds of pressure per square inch, strong enough to crush bones. They are the eagle\'s primary hunting tool for catching and killing prey.' },
        { id: 'eyes', name: 'Eyes', position: { x: 48, y: 22 }, info: 'Eagles have the sharpest vision in the animal kingdom, able to spot prey from over 2 miles away. Their eyes have two focal points (foveae) allowing simultaneous forward and peripheral vision.' }
      ]
    };

    return partsMap[objectName] || [
      { id: 'part1', name: 'Upper Section', position: { x: 50, y: 30 }, info: 'The upper section contains important structural and functional elements that define the object\'s primary characteristics and capabilities.' },
      { id: 'part2', name: 'Middle Section', position: { x: 50, y: 50 }, info: 'The middle section serves as the core structural component, providing stability and housing critical functional elements of the object.' },
      { id: 'part3', name: 'Lower Section', position: { x: 50, y: 70 }, info: 'The lower section provides foundational support and contains mechanisms that enable the object\'s primary functions and movements.' }
    ];
  };

  const modelParts = getModelParts();

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8 relative">
      {/* Header */}
      <div className="absolute top-8 left-0 right-0 flex justify-between items-center px-8">
        <h1 className="text-white text-center flex-1">
          3D Model - {objectName}
        </h1>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all flex items-center gap-2"
        >
          <Home className="w-5 h-5" />
          Reset
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center w-full max-w-7xl mt-20">
        {/* Main 3D Model */}
        <div className="flex-1 flex flex-col items-center">
          <div className="relative w-full max-w-2xl aspect-square bg-gradient-to-br from-gray-900 to-black rounded-3xl border-4 border-purple-500/30 shadow-2xl overflow-hidden">
            <div
              ref={modelRef}
              className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                perspective: '1500px',
                perspectiveOrigin: 'center center'
              }}
            >
              {/* 3D Model Container - True 3D Object */}
              <div
                className="relative w-3/4 h-3/4"
                style={{
                  transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: isDragging ? 'none' : 'transform 0.03s linear'
                }}
              >
                {/* Create a 3D cube with the image on all faces */}
                
                {/* Front Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'translateZ(150px)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-gray-700 to-purple-800/20 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black relative">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.2) brightness(1.05)',
                        }}
                      />
                      {/* Grid overlay for 3D effect */}
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                      {/* Glass reflection */}
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'translateZ(-150px) rotateY(180deg)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.4), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-800/20 via-gray-700 to-purple-600/20 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.2) brightness(0.9)',
                          transform: 'scaleX(-1)'
                        }}
                      />
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'rotateY(90deg) translateZ(150px)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.5), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 via-gray-600 to-purple-700/20 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.15) brightness(0.95) hue-rotate(10deg)',
                        }}
                      />
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Left Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'rotateY(-90deg) translateZ(150px)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.5), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 via-gray-600 to-purple-700/20 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.15) brightness(0.95) hue-rotate(-10deg)',
                          transform: 'scaleX(-1)'
                        }}
                      />
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Top Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'rotateX(90deg) translateZ(150px)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.5), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-800/30 via-gray-700 to-purple-600/30 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.1) brightness(0.85)',
                          opacity: 0.7
                        }}
                      />
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Face */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-purple-500/50"
                  style={{
                    transform: 'rotateX(-90deg) translateZ(150px)',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.5), inset 0 0 30px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-800/30 via-gray-700 to-purple-600/30 p-3">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-black">
                      <img 
                        src={imageUrl} 
                        alt={objectName}
                        className="w-full h-full object-contain"
                        style={{
                          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.9)) contrast(1.1) brightness(0.85)',
                          opacity: 0.7,
                          transform: 'rotate(180deg)'
                        }}
                      />
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Clickable Parts - positioned on the front face */}
                <div 
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ 
                    transform: 'translateZ(160px)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className="relative w-full h-full pointer-events-auto">
                    {modelParts.map((part) => (
                      <button
                        key={part.id}
                        onClick={() => setSelectedPart(part)}
                        className="absolute w-10 h-10 bg-purple-500 rounded-full border-3 border-white shadow-2xl hover:bg-purple-400 hover:scale-125 transition-all cursor-pointer z-10 animate-pulse-slow"
                        style={{
                          left: `${part.position.x}%`,
                          top: `${part.position.y}%`,
                          transform: 'translate(-50%, -50%)',
                          boxShadow: '0 0 20px rgba(168, 85, 247, 0.8), 0 0 40px rgba(168, 85, 247, 0.4)'
                        }}
                        title={part.name}
                      >
                        <div className="absolute inset-1 rounded-full bg-purple-400 animate-ping-slow opacity-75" />
                        <span className="absolute inset-0 flex items-center justify-center text-white text-xs">
                          {part.id === 'head' || part.id === 'beak' || part.id === 'mane' ? '👁️' : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rotation Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 bg-black/50 px-6 py-3 rounded-full backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <RotateCw className="w-5 h-5 animate-spin-slow" />
                  <span>{isDragging ? 'Drag to rotate' : 'Auto-rotating 360°'}</span>
                </div>
                <div className="text-xs text-white/40">
                  Y: {Math.round(rotationY)}° | X: {Math.round(rotationX)}°
                </div>
              </div>
            </div>
          </div>

          <p className="text-white/60 mt-4 text-center">
            Click on any highlighted point to explore that part in detail
          </p>
          
          {/* Info badge showing image is loaded */}
          <div className="mt-4 px-6 py-3 bg-purple-600/30 backdrop-blur-sm border border-purple-400/50 rounded-full text-white/90 flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span>Your uploaded image in 360° 3D view</span>
          </div>
          
          {/* Rotation Instructions */}
          <div className="mt-2 text-white/50 text-center text-sm">
            💡 Drag to rotate manually or watch it auto-rotate in 3D
          </div>
        </div>

        {/* Zoomed Part View */}
        {selectedPart && (
          <div className="flex-1 w-full max-w-2xl bg-gray-900 rounded-3xl border-4 border-purple-500 shadow-2xl p-8 relative animate-slide-in">
            <button
              onClick={() => setSelectedPart(null)}
              className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-white mb-6 text-center flex items-center justify-center gap-3">
              <Info className="w-8 h-8" />
              {selectedPart.name}
            </h2>

            {/* Zoomed 3D Part with Horizontal Rotation */}
            <div className="relative w-full aspect-square bg-black rounded-2xl mb-6 overflow-hidden">
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ perspective: '1500px' }}
              >
                {/* Create a rotating 3D sphere/cube for the zoomed part */}
                <div
                  className="relative w-4/5 h-4/5"
                  style={{
                    transform: `rotateY(${zoomRotation}deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Front of zoomed section */}
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl border-4 border-purple-400"
                    style={{
                      transform: 'translateZ(120px)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.9), 0 0 0 6px rgba(168, 85, 247, 0.4)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-purple-600 to-purple-900 p-4">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-black relative">
                        <img 
                          src={imageUrl} 
                          alt={selectedPart.name}
                          className="w-full h-full object-cover"
                          style={{
                            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.9)) contrast(1.25) saturate(1.15) brightness(1.1)',
                            transform: 'scale(2.5)',
                            objectPosition: `${selectedPart.position.x}% ${selectedPart.position.y}%`
                          }}
                        />
                        {/* 3D Grid overlay */}
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.15) 1px, transparent 1px)',
                            backgroundSize: '15px 15px'
                          }}
                        />
                        {/* Glass effect */}
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 40%, rgba(0,0,0,0.4) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Back of zoomed section */}
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl border-4 border-purple-400"
                    style={{
                      transform: 'translateZ(-120px) rotateY(180deg)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.9)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-600 to-purple-700 p-4">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-black">
                        <img 
                          src={imageUrl} 
                          alt={selectedPart.name}
                          className="w-full h-full object-cover"
                          style={{
                            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.9)) contrast(1.2) saturate(1.1) brightness(0.9)',
                            transform: 'scale(2.5) scaleX(-1)',
                            objectPosition: `${selectedPart.position.x}% ${selectedPart.position.y}%`
                          }}
                        />
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.15) 1px, transparent 1px)',
                            backgroundSize: '15px 15px'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right side */}
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl border-4 border-purple-400"
                    style={{
                      transform: 'rotateY(90deg) translateZ(120px)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.9)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-purple-700 to-purple-900 p-4">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-black">
                        <img 
                          src={imageUrl} 
                          alt={selectedPart.name}
                          className="w-full h-full object-cover"
                          style={{
                            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.9)) contrast(1.2) brightness(0.95)',
                            transform: 'scale(2.5)',
                            objectPosition: `${selectedPart.position.x}% ${selectedPart.position.y}%`
                          }}
                        />
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.15) 1px, transparent 1px)',
                            backgroundSize: '15px 15px'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Left side */}
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl border-4 border-purple-400"
                    style={{
                      transform: 'rotateY(-90deg) translateZ(120px)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.9)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-purple-700 to-purple-900 p-4">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-black">
                        <img 
                          src={imageUrl} 
                          alt={selectedPart.name}
                          className="w-full h-full object-cover"
                          style={{
                            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.9)) contrast(1.2) brightness(0.95)',
                            transform: 'scale(2.5) scaleX(-1)',
                            objectPosition: `${selectedPart.position.x}% ${selectedPart.position.y}%`
                          }}
                        />
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.15) 1px, transparent 1px)',
                            backgroundSize: '15px 15px'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/80 bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                <RotateCw className="w-5 h-5 animate-spin-slow" />
                <span>Rotating 360° Horizontally</span>
              </div>
            </div>

            {/* AI-Generated Information */}
            <div className="bg-purple-900/30 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-purple-300 mb-3 flex items-center gap-2">
                <Info className="w-5 h-5" />
                AI Analysis
              </h3>
              <p className="text-white/90 leading-relaxed">
                {selectedPart.info}
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes ping-slow {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        .animate-slide-in {
          animation: slide-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}