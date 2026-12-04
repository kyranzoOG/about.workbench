WHERE TO UPLOAD TRANSPARENT MODEL IMAGES FOR /wiki
=====================================================

1. Upload your 2–3 transparent PNG model renders into this folder:
   public/assets/wiki/

   Recommended filenames:
   - model-1.png
   - model-2.png
   - model-3.png

2. Open src/config/workbenchConfig.ts and update `wiki.modelImages`:
   [
     { path: '/assets/wiki/model-1.png', alt: 'Workbench model 1' },
     { path: '/assets/wiki/model-2.png', alt: 'Workbench model 2' },
     { path: '/assets/wiki/model-3.png', alt: 'Workbench model 3' },
   ]

Transparent PNG images are rendered cleanly alongside the text with no heavy box or frame.
