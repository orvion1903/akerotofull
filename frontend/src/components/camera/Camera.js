import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FiCamera, FiUpload, FiPlay, FiPause, FiRotateCcw, FiCheck, FiX } from 'react-icons/fi';
import './Camera.css';

const Camera = () => {
  const { t } = useLanguage();
  const [stream, setStream] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      setError('');
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      setStream(mediaStream);
      setIsCameraActive(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError(t('cameraPermission'));
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to blob
    canvas.toBlob((blob) => {
      const photoUrl = URL.createObjectURL(blob);
      setPhoto(photoUrl);
      stopCamera();
    }, 'image/jpeg', 0.8);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const photoUrl = URL.createObjectURL(file);
      setPhoto(photoUrl);
      setError('');
    } else {
      setError('Please select a valid image file.');
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const retakePhoto = () => {
    setPhoto(null);
    setError('');
    if (photo) {
      URL.revokeObjectURL(photo);
    }
  };

  const analyzeRoom = async () => {
    if (!photo) return;

    setIsAnalyzing(true);
    setError('');

    try {
      // Simulate AI analysis delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Store analysis result in localStorage for suggestions page
      const analysisResult = {
        timestamp: Date.now(),
        photoUrl: photo,
        suggestions: [
          {
            id: 1,
            text: t('suggestion1'),
            explanation: 'Natural lighting improves productivity and reduces eye strain.'
          },
          {
            id: 2,
            text: t('suggestion2'),
            explanation: 'Ceiling lights provide more uniform illumination across the room.'
          },
          {
            id: 3,
            text: t('suggestion3'),
            explanation: 'Rugs help define spaces and improve acoustics in the room.'
          },
          {
            id: 4,
            text: t('suggestion4'),
            explanation: 'Plants improve air quality and add natural elements to the space.'
          },
          {
            id: 5,
            text: t('suggestion5'),
            explanation: 'Better traffic flow makes the room more functional and accessible.'
          }
        ]
      };

      localStorage.setItem('placewise_analysis', JSON.stringify(analysisResult));
      
      // Navigate to suggestions page
      window.location.href = '/suggestions';
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="camera-container">
      <div className="camera-header">
        <h2>{t('camera')}</h2>
        <p>Take a photo of your room to get AI-powered layout suggestions</p>
      </div>

      {error && (
        <div className="error-message">
          <span>{error}</span>
        </div>
      )}

      {!photo ? (
        <div className="camera-content">
          {!isCameraActive ? (
            <div className="camera-placeholder">
              <div className="camera-icon">
                <FiCamera />
              </div>
              <p>Ready to capture your room</p>
              
              <div className="camera-actions">
                <button
                  className="btn btn-primary camera-btn"
                  onClick={startCamera}
                >
                  <FiPlay />
                  {t('takePhoto')}
                </button>
                
                <button
                  className="btn btn-secondary camera-btn"
                  onClick={triggerFileUpload}
                >
                  <FiUpload />
                  {t('uploadPhoto')}
                </button>
              </div>
            </div>
          ) : (
            <div className="camera-view">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-video"
              />
              
              <div className="camera-controls">
                <button
                  className="btn btn-primary capture-btn"
                  onClick={capturePhoto}
                >
                  <FiCamera />
                </button>
                
                <button
                  className="btn btn-secondary control-btn"
                  onClick={stopCamera}
                >
                  <FiX />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="photo-preview">
          <div className="preview-header">
            <h3>{t('photoPreview')}</h3>
            <button
              className="btn btn-ghost retake-btn"
              onClick={retakePhoto}
            >
              <FiRotateCcw />
              Retake
            </button>
          </div>
          
          <div className="preview-image">
            <img src={photo} alt="Room preview" />
          </div>
          
          <button
            className="btn btn-primary analyze-btn"
            onClick={analyzeRoom}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <div className="loading-spinner" />
                {t('analyzing')}
              </>
            ) : (
              <>
                <FiCheck />
                {t('analyzeRoom')}
              </>
            )}
          </button>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        style={{ display: 'none' }}
      />

      {/* Hidden canvas for photo capture */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default Camera;
