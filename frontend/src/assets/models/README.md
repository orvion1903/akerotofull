# 3D Models Directory

This directory is intended for storing 3D model files (GLB/OBJ) for the furniture in the PlaceWise application.

## Current Implementation

The application currently uses basic Three.js geometries for furniture models:
- Desk: Box geometry
- Chair: Box geometry with backrest
- Table: Cylinder geometry
- Sofa: Box geometry
- Lamp: Cylinder + sphere geometry
- Plant: Cylinder + sphere geometry
- Rug: Plane geometry
- Shelf: Box geometry

## Future Enhancement

To use actual 3D model files, you can:

1. Place GLB/OBJ files in this directory
2. Update the FurnitureModel component to load external models
3. Use the `useGLTF` hook from @react-three/drei

Example structure:
```
models/
├── desk.glb
├── chair.glb
├── table.glb
├── sofa.glb
├── lamp.glb
├── plant.glb
├── rug.glb
└── shelf.glb
```

## Model Requirements

- Format: GLB (preferred) or OBJ
- Scale: Normalized to reasonable room scale
- Textures: Embedded or separate files
- Polygons: Optimized for mobile performance
- License: Ensure proper licensing for commercial use
