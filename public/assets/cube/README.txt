WHERE TO UPLOAD YOUR 3D CUBE MODEL AND 6 FACE TEXTURES
=======================================================

1. Upload your files into this folder:
   public/assets/cube/

   Recommended filenames:
   - cube.obj          (your custom 3D OBJ model)
   - face-1.png        (Cube Face 1 texture, +X / right)
   - face-2.png        (Cube Face 2 texture, -X / left)
   - face-3.png        (Cube Face 3 texture, +Y / top)
   - face-4.png        (Cube Face 4 texture, -Y / bottom)
   - face-5.png        (Cube Face 5 texture, +Z / front)
   - face-6.png        (Cube Face 6 texture, -Z / back)

2. Open src/config/workbenchConfig.ts and update the `cube` paths to:
   objModelPath: '/assets/cube/cube.obj',
   faceTextures: [
     '/assets/cube/face-1.png',
     '/assets/cube/face-2.png',
     '/assets/cube/face-3.png',
     '/assets/cube/face-4.png',
     '/assets/cube/face-5.png',
     '/assets/cube/face-6.png',
   ],

Note: You can also keep using the default built-in simple cube model by leaving
objModelPath as '[OBJ MODEL PATH]' and only setting the 6 faceTextures paths.
