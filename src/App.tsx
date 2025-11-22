import { useState } from 'react';
import ScannerPage from './components/ScannerPage';
import AnimationPage from './components/AnimationPage';
import ModelPage from './components/ModelPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'scanner' | 'animation' | 'model'>('scanner');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [detectedObject, setDetectedObject] = useState<string>('');

  const handleImageUpload = (imageUrl: string, objectName: string) => {
    setUploadedImage(imageUrl);
    setDetectedObject(objectName);
    setCurrentPage('animation');
  };

  const handleConvertTo3D = () => {
    setCurrentPage('model');
  };

  const handleReset = () => {
    setCurrentPage('scanner');
    setUploadedImage(null);
    setDetectedObject('');
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'scanner' && (
        <ScannerPage onImageUpload={handleImageUpload} />
      )}
      {currentPage === 'animation' && uploadedImage && (
        <AnimationPage
          imageUrl={uploadedImage}
          objectName={detectedObject}
          onConvertTo3D={handleConvertTo3D}
        />
      )}
      {currentPage === 'model' && uploadedImage && (
        <ModelPage
          objectName={detectedObject}
          imageUrl={uploadedImage}
          onReset={handleReset}
        />
      )}
    </div>
  );
}