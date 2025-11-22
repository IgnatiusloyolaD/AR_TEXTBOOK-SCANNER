import { useState, useEffect } from 'react';
import { Sparkles, Flame, Zap } from 'lucide-react';

interface AnimationPageProps {
  imageUrl: string;
  objectName: string;
  onConvertTo3D: () => void;
}

export default function AnimationPage({ imageUrl, objectName, onConvertTo3D }: AnimationPageProps) {
  const [animationStage, setAnimationStage] = useState(0);
  const [showCharacteristics, setShowCharacteristics] = useState(false);

  useEffect(() => {
    // Stage 0: Entry animation
    const timer1 = setTimeout(() => setAnimationStage(1), 1000);
    
    // Stage 1: Show special effects
    const timer2 = setTimeout(() => setAnimationStage(2), 3000);
    
    // Stage 2: Show characteristics
    const timer3 = setTimeout(() => setShowCharacteristics(true), 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const getCharacteristics = () => {
    const characteristicsMap: { [key: string]: string[] } = {
      'Dinosaur': ['Fire Breathing', 'Massive Size', 'Powerful Jaws', 'Ancient Predator'],
      'Lion': ['Mighty Roar', 'King of Jungle', 'Sharp Claws', 'Golden Mane'],
      'Eagle': ['Keen Vision', 'Powerful Wings', 'Sharp Talons', 'Sky Hunter'],
      'Butterfly': ['Colorful Wings', 'Graceful Flight', 'Metamorphosis', 'Pollinator'],
      'Fish': ['Streamlined Body', 'Gills for Breathing', 'Fins for Swimming', 'Aquatic Life'],
      'Robot': ['Artificial Intelligence', 'Mechanical Precision', 'Advanced Sensors', 'Automated Systems']
    };
    return characteristicsMap[objectName] || ['Unique Features', 'Special Abilities', 'Distinctive Traits', 'Notable Characteristics'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-purple-700 flex flex-col items-center justify-center p-8">
      <h1 className="text-white mb-8 text-center">
        Animation of the Uploaded Image
      </h1>

      {/* Animation Video Container */}
      <div className="w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 relative">
        <div className="aspect-video bg-black relative overflow-hidden">
          {/* Animated Object */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
              animationStage >= 0 ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
            }`}
            style={{
              transform: animationStage === 0 ? 'scale(0.5) translateX(-100%)' : 'scale(1) translateX(0)',
              transition: 'all 1.5s ease-out'
            }}
          >
            <img
              src={imageUrl}
              alt={objectName}
              className="max-w-md max-h-96 object-contain z-10 drop-shadow-2xl"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.3))'
              }}
            />
          </div>

          {/* Special Effects */}
          {animationStage >= 1 && (
            <>
              {/* Fire/Energy Effects for Dinosaur-like creatures */}
              {(objectName.toLowerCase().includes('dinosaur') || objectName.toLowerCase().includes('dragon')) && (
                <>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 animate-flame-1">
                    <Flame className="w-full h-full text-orange-500 opacity-70" />
                  </div>
                  <div className="absolute top-1/3 left-2/3 w-24 h-24 animate-flame-2">
                    <Flame className="w-full h-full text-red-500 opacity-60" />
                  </div>
                </>
              )}

              {/* Lightning Effects for other creatures */}
              {!objectName.toLowerCase().includes('dinosaur') && !objectName.toLowerCase().includes('dragon') && (
                <>
                  <div className="absolute top-1/4 left-1/4 w-16 h-16 animate-spark-1">
                    <Zap className="w-full h-full text-yellow-400 opacity-80" />
                  </div>
                  <div className="absolute bottom-1/4 right-1/4 w-16 h-16 animate-spark-2">
                    <Sparkles className="w-full h-full text-cyan-400 opacity-80" />
                  </div>
                </>
              )}

              {/* Particle Effects */}
              <div className="absolute inset-0 particle-container">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="particle"
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      animationDuration: `${2 + Math.random() * 2}s`
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Characteristics Display */}
          {showCharacteristics && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6">
              <div className="flex flex-wrap gap-3 justify-center">
                {getCharacteristics().map((char, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 text-white animate-fade-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {char}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Convert to 3D Button */}
      <button
        onClick={onConvertTo3D}
        className="mt-8 px-12 py-4 bg-white text-purple-600 rounded-full hover:bg-purple-100 transition-all transform hover:scale-105 shadow-xl flex items-center gap-3"
      >
        <Sparkles className="w-6 h-6" />
        Convert it into a 3D Model
      </button>

      <style>{`
        @keyframes flame-1 {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.9;
          }
        }

        @keyframes flame-2 {
          0%, 100% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-15px) scale(1.1) rotate(10deg);
            opacity: 0.8;
          }
        }

        @keyframes spark-1 {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.3) rotate(180deg);
            opacity: 1;
          }
        }

        @keyframes spark-2 {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.2) rotate(-180deg);
            opacity: 1;
          }
        }

        @keyframes particle-rise {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-500px) scale(0);
            opacity: 0;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-flame-1 {
          animation: flame-1 2s ease-in-out infinite;
        }

        .animate-flame-2 {
          animation: flame-2 2.5s ease-in-out infinite;
        }

        .animate-spark-1 {
          animation: spark-1 1.5s ease-in-out infinite;
        }

        .animate-spark-2 {
          animation: spark-2 1.8s ease-in-out infinite;
        }

        .particle-container {
          pointer-events: none;
        }

        .particle {
          position: absolute;
          bottom: 0;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%);
          border-radius: 50%;
          animation: particle-rise linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
