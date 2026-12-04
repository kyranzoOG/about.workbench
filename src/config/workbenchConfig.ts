/**
 * Configurable assets and links for the About Workbench informational website.
 * Replace any bracketed placeholder values with your actual URLs and asset paths.
 */

export const workbenchConfig = {
  theme: {
    background: '#000000',
    pistachioGreen: '#BEF264',
  },

  links: {
    webAppUrl: 'https://workbench.bond',
  },

  brand: {
    logoPath: '/assets/workbench.png',
  },

  cube: {
    /**
     * Upload your .obj model and texture images to public/assets/cube/
     * Leave objModelPath as '[OBJ MODEL PATH]' to use the built-in simple cube model.
     */
    objModelPath: '[OBJ MODEL PATH]',

    /**
     * Base texture applied underneath all 6 cube faces.
     */
    baseTexture: '/assets/cube/default_wood.png',

    /**
     * Six independent face override textures (+X right, -X left, +Y top, -Y bottom, +Z front, -Z back).
     * Transparent regions reveal `baseTexture` underneath.
     */
    faceTextures: [
      '/assets/cube/workbench_sides.png', // +X (right)
      '/assets/cube/workbench_sides.png', // -X (left)
      '/assets/cube/workbench_top.png',   // +Y (top)
      '/assets/cube/default_wood.png',    // -Y (bottom - plain wood base)
      '/assets/cube/workbench_front.png', // +Z (front)
      '/assets/cube/workbench_front.png', // -Z (back)
    ] as [string, string, string, string, string, string],

    crispPixelTextures: true,
  },

  screenshots: {
    metadataEditor: '/assets/tools/metadata.png',
    seedViewer: '/assets/tools/seed_viewwer.png',
    skinCreator: '/assets/tools/skin_editor.png',
    multicraftCharacter: '/assets/tools/multicraft-charecter.PNG',
    nameTag: '/assets/tools/nametag.png',
    worldEditorBrushMetadata: '/assets/tools/brush-generator.png',
    meseconsEmulator: '/assets/tools/microcontroller-emulator.png',
    pixelArtGenerator: '/assets/tools/pixelart%20generator.png',
    build3dGenerator: '/assets/tools/3d-to-worldedit.png',
    accessPortal: '/assets/tools/access%20portal.PNG',
    assetsPreview: '[ASSETS PREVIEW IMAGE]',
  },

  wiki: {
    /**
     * Transparent PNG model renders for /wiki
     */
    modelImages: [
      {
        path: '/assets/tools/model%20image%201.png',
        alt: 'Model created with Workbench (1)',
      },
      {
        path: '/assets/tools/model%20image%202.png',
        alt: 'Model created with Workbench (2)',
      },
      {
        path: '/assets/tools/model%20image%203.png',
        alt: 'Model created with Workbench (3)',
      },
    ],
  },
} as const;

export function isConfiguredValue(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}
