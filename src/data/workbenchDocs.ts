import { workbenchConfig } from '../config/workbenchConfig';

export interface ToolDoc {
  id: string;
  number: string;
  name: string;
  description: string;
  uses: string[];
  extraNote?: string;
  screenshotPath: string;
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'tools', label: 'Public Tools' },
  { id: 'exclusive-tools', label: 'Exclusive Tools' },
  { id: 'access-program', label: 'Access Program' },
  { id: 'assets', label: 'Assets' },
] as const;

export const overviewDoc = {
  title: 'Workbench',
  tagline: 'Your Creative Workspace for MultiCraft Build and Mine and Luanti.',
  summary:
    'Workbench is a customized fork of Blockbench and a collection of creative tools and utilities for MultiCraft Build and Mine and Luanti.',
  audience:
    'Workbench brings game-focused editing, creation, lookup, and development utilities together in one workspace. It is intended for players, developers, content creators, digital artists, and creative builders who work with supported MultiCraft Build and Mine or Luanti content.',
  presentationIntro: 'Workbench has two distinct parts in its public presentation:',
  twoParts: [
    {
      name: 'The Workbench web app',
      text: 'the actual application where users access and use the tools.',
    },
    {
      name: 'The About Workbench website',
      text: 'a separate informational website that explains the project, introduces its tools, describes exclusive access, and showcases selected visuals.',
    },
  ],
};

export const publicToolsIntro = 'The following seven tools are publicly available.';

export const publicToolsDoc: ToolDoc[] = [
  {
    id: 'metadata-editor',
    number: '1',
    name: 'Metadata Editor',
    description: 'A dedicated editor for inspecting and editing supported MultiCraft metadata.',
    uses: [
      'Inspect supported metadata.',
      'Edit metadata values through a dedicated interface.',
      'Make metadata editing more accessible than manually working with raw data.',
    ],
    screenshotPath: workbenchConfig.screenshots.metadataEditor,
  },
  {
    id: 'seed-viewer',
    number: '2',
    name: 'Seed Viewer',
    description: 'A website-based viewer for MultiCraft world seeds.',
    uses: [
      'Enter a MultiCraft world seed.',
      'View an overview of the resulting world generation.',
      'Explore seed information visually through a browser-based interface.',
    ],
    screenshotPath: workbenchConfig.screenshots.seedViewer,
  },
  {
    id: 'skin-creator',
    number: '3',
    name: 'Skin Creator',
    description: 'An online skin editor for MultiCraft.',
    uses: [
      'Create and customize MultiCraft skins.',
      'Edit the skin visually.',
      'Export the finished skin as a PNG image.',
    ],
    screenshotPath: workbenchConfig.screenshots.skinCreator,
  },
  {
    id: 'multicraft-character',
    number: '4',
    name: 'MultiCraft Character',
    description:
      "A character-focused creative tool built on Workbench's customized Blockbench experience.",
    uses: [
      'Import custom MultiCraft skin textures.',
      'Apply skin textures to a character model.',
      'Customize the character.',
      'Draw directly on supported models.',
      'Pose characters for screenshots and visual content.',
      'Create character visuals for animations, YouTube thumbnails, and other creator content.',
    ],
    screenshotPath: workbenchConfig.screenshots.multicraftCharacter,
  },
  {
    id: 'name-tag',
    number: '5',
    name: 'Name Tag',
    description: 'A lookup tool for MultiCraft item string identifiers and node names.',
    uses: [
      'Search using familiar item or node names.',
      'Find the corresponding technical string identifiers.',
      'Help users identify names needed for command scripts, configuration, and game development.',
    ],
    screenshotPath: workbenchConfig.screenshots.nameTag,
  },
  {
    id: 'world-editor-brush-metadata',
    number: '6',
    name: 'World Editor & Terraform Brush Metadata Editor',
    description:
      'A specialized metadata editor for MultiCraft World Editor brushes and Terraform brushes.',
    uses: [
      'Inspect brush metadata.',
      'Edit supported brush metadata.',
      'Configure brush properties and parameters.',
      'Modify brush settings through a dedicated interface.',
    ],
    screenshotPath: workbenchConfig.screenshots.worldEditorBrushMetadata,
  },
  {
    id: 'mesecons-emulator',
    number: '7',
    name: 'Mesecons Microcontroller Emulator',
    description: 'A code and testing environment for Luanti Mesecons microcontrollers.',
    uses: [
      'Write microcontroller code.',
      'Test supported code in an emulator.',
      'Observe the execution of programmed logic.',
      'Experiment with microcontroller behaviour without repeatedly testing every change in the game.',
    ],
    screenshotPath: workbenchConfig.screenshots.meseconsEmulator,
  },
];

export const exclusiveToolsIntro =
  'The following two tools are exclusive. Access to these tools requires a valid Workbench Access Token.';

export const exclusiveToolsDoc: ToolDoc[] = [
  {
    id: 'pixel-art-generator',
    number: '1',
    name: 'Pixel Art Generator',
    description:
      'A tool that converts pixel-art designs into MultiCraft building commands.',
    uses: [
      'Start with a pixel-art design.',
      'Convert the design into supported MultiCraft building commands.',
      'Use the generated commands with the supported in-game command system to recreate the design in the game.',
    ],
    screenshotPath: workbenchConfig.screenshots.pixelArtGenerator,
  },
  {
    id: '3d-build-generator',
    number: '2',
    name: '3D Build Generator',
    description:
      'A tool that converts 3D build designs into MultiCraft building commands.',
    uses: [
      'Start with a 3D build design.',
      'Generate supported MultiCraft building commands from the design.',
      'Use the generated commands with the supported in-game command system to construct the build.',
    ],
    extraNote:
      'The tool is intended to help bring compatible Minecraft-style build designs into MultiCraft.',
    screenshotPath: workbenchConfig.screenshots.build3dGenerator,
  },
];

export const accessProgramDoc = {
  intro:
    'The Pixel Art Generator and 3D Build Generator are restricted through the Workbench Access Program.',
  slogan: 'Not Everyone Gets Access. Trust Is Earned.',
  accessToken: [
    'A valid Workbench Access Token is required to use the exclusive tools.',
    'The standard token format is WB- followed by six digits, for example WB-123456.',
    'Custom tokens may be issued to significant contributors.',
    'Tokens are granted selectively. They are not publicly distributed to everyone.',
  ],
  eligibilityIntro: 'Access may be considered based on:',
  eligibility: [
    'Active participation in the community.',
    'Constructive contributions and helpful behaviour.',
    'Respectful conduct and compliance with server rules.',
    'Trust, reliability, and positive community reputation.',
    'Discord Nitro or server boosting may receive additional consideration, but does not guarantee access.',
  ],
  eligibilityReview:
    'Moderators review requests and make the final access decision. Meeting one or more criteria does not guarantee that a token will be granted.',
  tokenRules: [
    'Tokens are personal and must not be shared.',
    'Unauthorized distribution or misuse may result in access being revoked.',
    'Workbench reserves the right to grant, deny, or revoke access.',
  ],
};

export const assetsPolicyDoc = {
  paragraphs: [
    'Workbench uses original game assets sourced from game files, including textures, 3D models, sound files, and other resources.',
    'These original game files and assets cannot be publicly distributed or supplied individually upon request.',
    'The informational website may show selected screenshots, previews, and example visuals so visitors can understand how Workbench looks and how its tools are used.',
  ],
};

export const wikiDoc = {
  title: 'Workbench Wiki',
  creator: 'Kyranzo',
  overview:
    'Workbench is a customized fork of Blockbench and a collection of creative tools and utilities for MultiCraft Build and Mine and Luanti.',
  creatorNote: 'Created by Kyranzo.',
};
