import React, { useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import { useLanguage } from '../../contexts/LanguageContext';
import { FiBox, FiTrash2, FiRotateCcw, FiSave, FiPlus } from 'react-icons/fi';
import './Viewer3D.css';

// Simple 3D models for furniture (using basic geometries)
const FurnitureModel = ({ type, position, rotation, scale, onSelect, isSelected }) => {
  const meshRef = useRef();
  
  const getGeometry = () => {
    switch (type) {
      case 'desk':
        return <boxGeometry args={[2, 0.1, 1]} />;
      case 'chair':
        return (
          <>
            <boxGeometry args={[0.5, 0.1, 0.5]} /> {/* Seat */}
            <mesh position={[0, 0.4, -0.2]}>
              <boxGeometry args={[0.5, 0.8, 0.1]} /> {/* Back */}
            </mesh>
          </>
        );
      case 'table':
        return <cylinderGeometry args={[0.8, 0.8, 0.1, 8]} />;
      case 'sofa':
        return <boxGeometry args={[2.5, 0.8, 1]} />;
      case 'lamp':
        return (
          <>
            <cylinderGeometry args={[0.1, 0.1, 2, 8]} /> {/* Stand */}
            <mesh position={[0, 1.2, 0]}>
              <sphereGeometry args={[0.3, 8, 8]} /> {/* Shade */}
            </mesh>
          </>
        );
      case 'plant':
        return (
          <>
            <cylinderGeometry args={[0.2, 0.2, 0.5, 8]} /> {/* Pot */}
            <mesh position={[0, 0.8, 0]}>
              <sphereGeometry args={[0.4, 8, 8]} /> {/* Foliage */}
            </mesh>
          </>
        );
      case 'rug':
        return <planeGeometry args={[3, 2]} />;
      case 'shelf':
        return <boxGeometry args={[2, 0.1, 0.8]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  const getMaterial = () => {
    switch (type) {
      case 'desk':
        return <meshStandardMaterial color="#8B4513" />;
      case 'chair':
        return <meshStandardMaterial color="#4A4A4A" />;
      case 'table':
        return <meshStandardMaterial color="#8B4513" />;
      case 'sofa':
        return <meshStandardMaterial color="#2E7D61" />;
      case 'lamp':
        return <meshStandardMaterial color="#FFD700" />;
      case 'plant':
        return <meshStandardMaterial color="#228B22" />;
      case 'rug':
        return <meshStandardMaterial color="#DEB887" />;
      case 'shelf':
        return <meshStandardMaterial color="#8B4513" />;
      default:
        return <meshStandardMaterial color="#808080" />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={onSelect}
    >
      {getGeometry()}
      {getMaterial()}
      {isSelected && (
        <lineSegments>
          <edgesGeometry args={[meshRef.current?.geometry]} />
          <lineBasicMaterial color="#FFD700" />
        </lineSegments>
      )}
    </mesh>
  );
};

const Scene = ({ furniture, selectedFurniture, onFurnitureSelect }) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#F5F5DC" />
      </mesh>
      
      {/* Walls */}
      <mesh position={[0, 2, -10]}>
        <boxGeometry args={[20, 4, 0.1]} />
        <meshStandardMaterial color="#E8E8E8" />
      </mesh>
      <mesh position={[-10, 2, 0]}>
        <boxGeometry args={[0.1, 4, 20]} />
        <meshStandardMaterial color="#E8E8E8" />
      </mesh>
      
      {/* Furniture */}
      {furniture.map((item) => (
        <FurnitureModel
          key={item.id}
          type={item.type}
          position={item.position}
          rotation={item.rotation}
          scale={item.scale}
          onSelect={() => onFurnitureSelect(item.id)}
          isSelected={selectedFurniture === item.id}
        />
      ))}
      
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      <Environment preset="apartment" />
    </>
  );
};

const Viewer3D = () => {
  const { t } = useLanguage();
  const [furniture, setFurniture] = useState([]);
  const [selectedFurniture, setSelectedFurniture] = useState(null);
  const [showLibrary, setShowLibrary] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const furnitureTypes = [
    { type: 'desk', label: t('desk') },
    { type: 'chair', label: t('chair') },
    { type: 'table', label: t('table') },
    { type: 'sofa', label: t('sofa') },
    { type: 'lamp', label: t('lamp') },
    { type: 'plant', label: t('plant') },
    { type: 'rug', label: t('rug') },
    { type: 'shelf', label: t('shelf') }
  ];

  const addFurniture = (type) => {
    const newFurniture = {
      id: Date.now(),
      type,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1]
    };
    setFurniture([...furniture, newFurniture]);
    setSelectedFurniture(newFurniture.id);
    setShowLibrary(false);
  };

  const removeFurniture = () => {
    if (selectedFurniture) {
      setFurniture(furniture.filter(item => item.id !== selectedFurniture));
      setSelectedFurniture(null);
    }
  };

  const resetScene = () => {
    setFurniture([]);
    setSelectedFurniture(null);
  };

  const saveLayout = () => {
    const layout = {
      furniture,
      timestamp: Date.now()
    };
    localStorage.setItem('placewise_layout', JSON.stringify(layout));
    alert('Layout saved successfully!');
  };

  const loadLayout = () => {
    const savedLayout = localStorage.getItem('placewise_layout');
    if (savedLayout) {
      const layout = JSON.parse(savedLayout);
      setFurniture(layout.furniture || []);
    }
  };

  useEffect(() => {
    loadLayout();
  }, []);

  const handleFurnitureSelect = (id) => {
    setSelectedFurniture(id);
  };

  const handleMouseDown = (event) => {
    if (selectedFurniture) {
      setDragStart({ x: event.clientX, y: event.clientY });
      setIsDragging(true);
    }
  };

  const handleMouseMove = (event) => {
    if (isDragging && dragStart && selectedFurniture) {
      const deltaX = (event.clientX - dragStart.x) * 0.01;
      const deltaY = (event.clientY - dragStart.y) * 0.01;
      
      setFurniture(prev => prev.map(item => 
        item.id === selectedFurniture 
          ? { ...item, position: [item.position[0] + deltaX, item.position[1], item.position[2] - deltaY] }
          : item
      ));
      
      setDragStart({ x: event.clientX, y: event.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragStart(null);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart, selectedFurniture]);

  return (
    <div className="viewer-container">
      <div className="viewer-header">
        <h2>{t('viewer')}</h2>
        <div className="viewer-controls">
          <button
            className="btn btn-secondary"
            onClick={() => setShowLibrary(!showLibrary)}
          >
            <FiPlus />
            {t('addFurniture')}
          </button>
          
          {selectedFurniture && (
            <button
              className="btn btn-ghost"
              onClick={removeFurniture}
            >
              <FiTrash2 />
              {t('removeFurniture')}
            </button>
          )}
          
          <button
            className="btn btn-ghost"
            onClick={resetScene}
          >
            <FiRotateCcw />
            {t('resetScene')}
          </button>
          
          <button
            className="btn btn-primary"
            onClick={saveLayout}
          >
            <FiSave />
            {t('saveLayout')}
          </button>
        </div>
      </div>

      <div className="viewer-content">
        <div className="canvas-container">
          <Canvas
            camera={{ position: [5, 5, 5], fov: 75 }}
            onMouseDown={handleMouseDown}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <Scene
              furniture={furniture}
              selectedFurniture={selectedFurniture}
              onFurnitureSelect={handleFurnitureSelect}
            />
          </Canvas>
        </div>

        {showLibrary && (
          <div className="furniture-library">
            <h3>{t('furnitureLibrary')}</h3>
            <div className="furniture-grid">
              {furnitureTypes.map((item) => (
                <button
                  key={item.type}
                  className="furniture-item"
                  onClick={() => addFurniture(item.type)}
                >
                  <div className="furniture-icon">
                    <FiBox />
                  </div>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="viewer-info">
        <p>Click and drag to move furniture. Click on furniture to select it.</p>
        {selectedFurniture && (
          <p>Selected: {furniture.find(f => f.id === selectedFurniture)?.type}</p>
        )}
      </div>
    </div>
  );
};

export default Viewer3D;
