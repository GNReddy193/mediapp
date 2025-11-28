import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { extractMedicineFromImage } from '../utils/ocrService';

function ScanPrescription({ medicines, setMedicines }) {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [flashEnabled, setFlashEnabled] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleImageCapture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        processImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (imageData) => {
    setIsProcessing(true);
    setError('');
    
    try {
      const extracted = await extractMedicineFromImage(imageData);
      
      // Add extracted medicines to the list
      const newMedicines = extracted.map(med => ({
        ...med,
        id: Date.now() + Math.random(),
        addedDate: new Date().toISOString()
      }));
      
      setMedicines([...medicines, ...newMedicines]);
      
      // Navigate to medicines list to review
      navigate('/medicines');
    } catch (err) {
      setError('Failed to extract medicine details. Please try again or add manually.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleScanNow = () => {
    cameraInputRef.current.click();
  };

  const handleUploadImage = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center p-4 pb-2 justify-between bg-background-light dark:bg-background-dark">
        <div 
          onClick={() => navigate('/')}
          className="flex size-10 shrink-0 items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-text-light dark:text-text-dark text-3xl">
            arrow_back_ios_new
          </span>
        </div>
        <h1 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight flex-1 text-center">
          Scan Prescription
        </h1>
        <div className="size-10 shrink-0"></div>
      </div>

      {/* Headline Text */}
      <div className="px-6 py-4 text-center">
        <h2 className="text-text-light dark:text-text-dark tracking-light text-[28px] font-bold leading-tight">
          Position your prescription inside the frame
        </h2>
      </div>

      {/* Camera Viewfinder Card */}
      <div className="px-4 pb-4 flex-grow flex flex-col">
        <div className="relative flex flex-col items-center justify-center w-full flex-1 rounded-xl bg-gray-900 overflow-hidden">
          {/* Camera Feed Placeholder or Captured Image */}
          {image ? (
            <img 
              className="absolute inset-0 h-full w-full object-cover" 
              src={image}
              alt="Captured prescription"
            />
          ) : (
            <img 
              className="absolute inset-0 h-full w-full object-cover opacity-30" 
              alt="A blurred background image of a desk to simulate a camera view" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAepzLuZ0SyMA2Fc6GA-EUMGpFG8fVX13dCnfimMpPDYhl812EgObuRlvcpvdOY6patt4wOdgW6DPi3RefsTD5BCLzhfb1wdPd-ttXFjsgb18G3w3OC-3nVN7fuEh4kk-qfuR_CUA739JE9YzviV_p9giMLpBlbDu18OwsQbtxl51PPPsJwr-yuj_PXToXWbbBk_l0dg8I0muF_nM2Y2UOfzwCL2Cg6D6H2XHxFX8urMPbHkWGpcQdj6_Wr3AM7ogofw1yXkGjkDNo"
            />
          )}

          {/* Processing Overlay */}
          {isProcessing && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
              <div className="text-center text-white">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
                <p className="text-lg font-semibold">Extracting medicine details...</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm p-8">
              <div className="text-center text-white bg-red-600/90 rounded-xl p-6">
                <span className="material-symbols-outlined text-5xl mb-2">error</span>
                <p className="text-lg font-semibold">{error}</p>
                <button 
                  onClick={() => {
                    setError('');
                    setImage(null);
                  }}
                  className="mt-4 px-6 py-2 bg-white text-red-600 rounded-full font-bold"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Guidance Overlay */}
          {!image && !isProcessing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
              <div className="w-full h-full border-4 border-dashed border-white/80 rounded-xl flex items-center justify-center">
                <div className="text-center text-white/90">
                  <span 
                    className="material-symbols-outlined text-7xl opacity-80" 
                    style={{ fontVariationSettings: "'FILL' 1, 'wght' 200" }}
                  >
                    medication
                  </span>
                  <p className="mt-2 font-medium">Place document here</p>
                </div>
              </div>
            </div>
          )}

          {/* Flash Toggle Button */}
          <div className="absolute top-4 right-4">
            <button 
              onClick={() => setFlashEnabled(!flashEnabled)}
              className={`flex items-center justify-center h-12 w-12 rounded-full backdrop-blur-sm transition-colors ${
                flashEnabled ? 'bg-yellow-500/80 text-white' : 'bg-black/50 text-white'
              }`}
            >
              <span className="material-symbols-outlined text-2xl">bolt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Button Group */}
      <div className="flex justify-center pb-8 pt-4">
        <div className="flex w-full flex-1 max-w-[480px] flex-col items-stretch gap-4 px-4">
          <button 
            onClick={handleScanNow}
            disabled={isProcessing}
            className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full h-14 px-5 bg-primary text-white text-lg font-bold leading-normal tracking-wide transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined">photo_camera</span>
            <span className="truncate">Scan Now</span>
          </button>
          <button 
            onClick={handleUploadImage}
            disabled={isProcessing}
            className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full h-14 px-5 bg-secondary-light dark:bg-secondary-dark text-text-light dark:text-text-dark text-lg font-bold leading-normal tracking-wide transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined">upload_file</span>
            <span className="truncate">Upload Image</span>
          </button>
        </div>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleImageCapture}
        className="hidden"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageCapture}
        className="hidden"
      />
    </div>
  );
}

export default ScanPrescription;
