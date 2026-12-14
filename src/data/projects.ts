import { needleAvailability } from './needle';

export interface ProjectLink {
  label: string;
  url: string;
  variant?: 'primary' | 'outline' | 'ghost';
}

export interface Project {
  title: string;
  category: string;
  status: 'Published' | 'Live' | 'Case Study' | 'In Progress' | 'Archived';
  availabilityNote?: string;
  proofLabel: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  previewImage?: string;
  previewAlt?: string;
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: 'Impressario: The Midnight Show',
    category: 'Browser Game / Original Creative Production',
    status: 'Live',
    proofLabel: '1st place · Impressario Creativity Contest',
    summary:
      'A complete 2D action platformer combining authored gameplay, level design, pixel animation, original music and sound with browser delivery and backend engineering.',
    problem:
      'Create a coherent, playable theatrical world where mechanics, visual identity and audio work together as one complete experience.',
    solution:
      'Built eleven connected sections with integrated tutorials, combat, traversal and a boss encounter. Created the level design, characters, pixel animations and all 95 audio assets, with Phaser and TypeScript powering the client and Cloudflare Workers and D1 supporting ranked runs.',
    result:
      'Won first place in the internationally open Impressario Creativity Contest. The organisers’ editors produced a tribute video of the game, premiered on their official Twitch stream. My game and its presentation were recognised among the most original Genspark community contributions of 2026 so far: Community Manager Mariana Klober described The Midnight Show as “one of the most original things anyone has run with Genspark this year” (5 November 2026). The release demonstrates end-to-end creative and technical ownership.',
    stack: [
      'TypeScript',
      'Phaser',
      'Vite',
      'LDtk',
      'Cloudflare Workers',
      'D1',
      'Pixel Animation',
      'Original Audio',
      'Genspark',
      'AI-Assisted Coding (Human-in-the-Loop)'
    ],
    links: [
      {
        label: 'Play the Game',
        url: 'https://impressario-midnight-show.contact-541.workers.dev',
        variant: 'primary'
      },
      {
        label: 'Source & Documentation',
        url: 'https://github.com/BlockShield-Systems/impressario-midnight-show',
        variant: 'outline'
      },
      {
        label: 'Tribute Video by the Organisers',
        url: 'https://www.youtube.com/watch?v=nIZj6QdzhJ0',
        variant: 'outline'
      },
      {
        label: 'Project Presentation (Slides)',
        url: 'https://www.genspark.ai/slides?project_id=3e6f66b1-2a9a-4c09-a5ea-19e459604a64',
        variant: 'outline'
      },
      {
        label: 'Contest Soundtrack',
        url: 'https://youtu.be/s2UU1WfsSxI',
        variant: 'outline'
      },
      {
        label: 'Cinematic Trailer (50 s)',
        url: 'https://genspark.genspark.site/api/designer2/serve/dedbbaae-b456-4d8a-8374-8005017af2b6/Trailer.html',
        variant: 'outline'
      }
    ]
  },
  {
    title: 'Y.D. · AI Feature Film in Production',
    category: 'Creative AI / Film Production',
    status: 'In Progress',
    availabilityNote: 'Trailer V1 is a proof of concept, not a finished cut. It tested whether my reference plates, characters and visual ideas carry from stills into video without model drift, with encouraging results. Given the credit cost of a production this size, I skipped post-production and a V2: the mix is intentionally unpolished, and the film is now being built in story order, scene by scene and shot by shot.',
    proofLabel: '4:37 min finished · 186-page screenplay · 440+ assets',
    summary:
      'A cinematic sci-fi psychological thriller planned at 90+ minutes. I wrote the screenplay and every line of dialogue myself, growing a 7-page plot outline from December 2024 into a 186-page script, and I play the lead: my own appearance, voice and mannerisms are carried consistently into every shot.',
    problem:
      'Long-form AI film breaks down without continuity: faces, voices, wardrobe, props and worlds drift from shot to shot, and hundreds of assets quickly become untraceable.',
    solution:
      'Structured 36 narrative beats into 44 production scenes, governed by a multi-section Story Bible and reference plates for characters, costumes, props and environments. Voices are built with ElevenLabs (voice cloning, voice design, text-to-speech, voice changer and voice isolation). Accepted shots are upscaled locally in ComfyUI with RelayVSR 4x, processed in exact five-second segments to stay within GPU memory, then finished in DaVinci Resolve 21: Fairlight for dialogue sync, plus per-shot light and colour correction. Score, music and sound design are produced in Steinberg Cubase with SpectraLayers and Melodyne.',
    result:
      '4 min 37 s of finished footage so far, more than 440 generated and curated assets and a public V1 trailer. Production continues scene by scene.',
    stack: [
      'Screenwriting',
      'Story Bible',
      'Genspark AI Media Studio',
      'Seedance 2.5',
      'ElevenLabs Voice Suite',
      'ComfyUI · RelayVSR',
      'DaVinci Resolve 21',
      'Fairlight',
      'Cubase · SpectraLayers',
      'Melodyne',
      'Continuity Control'
    ],
    links: [
      {
        label: 'Watch Trailer V1 · Proof of Concept',
        url: 'https://www.genspark.ai/second-brain/s/7077d887-d109-4c5d-9cfc-5f5ace19b749/b9055e99-57e5-5fdd-a417-14a546c3f047',
        variant: 'primary'
      }
    ]
  },
  {
    title: 'Automated Sport Prediction Analyzer',
    category: 'Agentic Workflow',
    status: 'Archived',
    proofLabel: needleAvailability.label,
    availabilityNote: needleAvailability.detail,
    summary:
      'A structured sports analysis workflow covering multiple disciplines with layered reasoning, research synthesis and delivery-ready outputs.',
    problem:
      'Sports prediction content is often inconsistent, fragmented and not structured for repeatable analysis across multiple sports and competitions.',
    solution:
      'Built a multi-stage workflow that combines research, contextual evaluation, reasoning layers, structured output generation and delivery logic into one repeatable system.',
    result:
      'Created a reusable workflow asset that demonstrates practical AI automation, research orchestration and applied decision-support thinking.',
    stack: [
      'Needle Workflows',
      'GPT-4.1',
      'Claude Sonnet',
      'RAG',
      'Telegram',
      'Microsoft Outlook'
    ],
    previewImage: '/images/projects/sport-prediction-analyzer-preview.webp',
    previewAlt:
      'Preview of the Automated Sport Prediction Analyzer workflow and output interface.',
    links: [
      {
        label: 'Why the Template Is Unavailable',
        url: needleAvailability.noticeUrl,
        variant: 'outline'
      }
    ]
  },
  {
    title: 'AI Visual Trend Analyzer & Trend Report Generator',
    category: 'Research Automation',
    status: 'Archived',
    proofLabel: needleAvailability.label,
    availabilityNote: needleAvailability.detail,
    summary:
      'A workflow for visual trend discovery, structured reporting and repeatable insight generation for creative and strategic use cases.',
    problem:
      'Trend monitoring is often manual, inconsistent and too time-consuming to transform into useful reports with strategic value.',
    solution:
      'Designed an AI-supported workflow that gathers signals, structures them, compares patterns and generates an output-ready trend report.',
    result:
      'Turned trend research into a repeatable process with stronger clarity, faster reporting and better reusability for future decisions and creative direction.',
    stack: [
      'Needle Workflows',
      'GPT-4.1',
      'Claude Sonnet',
      'RAG',
      'Google Docs',
      'Google Sheets',
      'Microsoft Outlook'
    ],
    previewImage: '/images/projects/ai-visual-trend-analyzer-preview.webp',
    previewAlt:
      'Preview of the AI Visual Trend Analyzer workflow and intelligence report structure.',
    links: [
      {
        label: 'Why the Template Is Unavailable',
        url: needleAvailability.noticeUrl,
        variant: 'outline'
      }
    ]
  },
  {
    title: 'AI Robotics Intelligence Briefing',
    category: 'AI Briefing System',
    status: 'Archived',
    proofLabel: needleAvailability.label,
    availabilityNote: needleAvailability.detail,
    summary:
      'A structured intelligence workflow that transforms robotics-related signals into a readable, multi-section briefing format.',
    problem:
      'AI robotics developments move fast, but relevant information is scattered across sources and difficult to compress into actionable summaries.',
    solution:
      'Created a workflow that gathers, filters, compares and synthesizes robotics developments into a consistent multi-part briefing pipeline.',
    result:
      'Produced a reusable briefing format that demonstrates structured research automation, editorial logic and operational AI reporting.',
    stack: [
      'Needle Workflows',
      'GPT-4.1',
      'Claude Sonnet',
      'RAG',
      'Google Docs',
      'Google Sheets',
      'Microsoft Outlook'
    ],
    previewImage: '/images/projects/ai-robotics-briefing-preview.webp',
    previewAlt:
      'Preview of the AI Robotics Intelligence Briefing workflow and briefing structure.',
    links: [
      {
        label: 'Why the Template Is Unavailable',
        url: needleAvailability.noticeUrl,
        variant: 'outline'
      }
    ]
  },
  {
    title: 'Twisted_4_Chaos Visual Direction',
    category: 'Creative AI / Visual Identity',
    status: 'Live',
    proofLabel: 'Public visual portfolio available',
    summary:
      'A cyberpunk-inspired visual direction combining AI-assisted art, mood systems, visual experimentation and identity-driven creative work.',
    problem:
      'Creative AI work often lacks a recognizable artistic direction and therefore feels generic instead of intentional and memorable.',
    solution:
      'Built a distinct visual identity around atmosphere, consistency, futuristic design language and AI-supported experimentation.',
    result:
      'Established a recognizable creative direction that strengthens brand identity, artistic positioning and portfolio differentiation.',
    stack: [
      'ComfyUI',
      'Flux / SDXL',
      'Prompt Design',
      'Visual Storytelling',
      'Brand Direction'
    ],
    previewImage: '/images/projects/twisted4chaos-visual-direction-preview.webp',
    previewAlt:
      'Preview of the Twisted_4_Chaos visual direction and cyberpunk-inspired portfolio work.',
    links: [
      {
        label: 'View ArtStation',
        url: 'https://www.artstation.com/twisted_4_chaos',
        variant: 'outline'
      }
    ]
  },
  {
    title: 'Brand Key Art & Contest Illustration',
    category: 'Brand / Graphic Design',
    status: 'Case Study',
    proofLabel: '1st place · illustration contest, 1,000+ submissions',
    summary:
      'Large-format brand illustration: panoramic key art rebuilt from low-resolution brand fragments, and a contest illustration that won 1st place from more than 1,000 submissions.',
    problem:
      'Brand assets arrived as small, compressed fragments in different styles, yet each artwork had to read as one deliberate composition that respects every brand element, mascot and character.',
    solution:
      'Rebuilt characters, mascots and logos with detailed prompting and extensive manual correction, then unified lighting, perspective, colour and typography into a single coherent scene.',
    result:
      'The contest illustration reached the final three of more than 1,000 entries and won the public community vote. The key art became the visual foundation of the award-winning browser game.',
    stack: ['Key Art', 'Brand Consistency', 'Character Design', 'Compositing', 'Prompt Engineering', 'Manual Retouching', 'Colour Grading'],
    previewImage: '/images/recognition/illustration-contest-winner.webp',
    previewAlt: 'Winning contest illustration: a humorous, detail-dense casino scene with mascots, slot machines and a man splashing into a flooded floor.',
    links: [
      {
        label: 'Compare Key Art Before & After',
        url: '/projects/#key-art',
        variant: 'outline'
      },
      {
        label: 'See the Contest Win',
        url: '/about/#illustration-contest',
        variant: 'outline'
      }
    ]
  },
  {
    title: 'Local AI & Automation Lab',
    category: 'Infrastructure / In Progress',
    status: 'In Progress',
    proofLabel: 'Currently building public-ready self-hosted demonstrations',
    summary:
      'A growing lab environment focused on self-hosted AI, automation systems and local-first experimentation with secure deployment thinking.',
    problem:
      'Many AI setups depend too heavily on external platforms and do not address privacy, local control or flexible automation infrastructure.',
    solution:
      'Building a practical foundation for local AI execution, self-hosted workflow orchestration and secure experimentation environments.',
    result:
      'This work will form the basis for future public demos around self-hosted automation, local inference and infrastructure-backed AI workflows.',
    stack: [
      'n8n',
      'Ollama',
      'Docker',
      'Proxmox',
      'Linux',
      'Self-Hosted AI'
    ],
    previewImage: '/images/projects/local-ai-lab-preview.webp',
    previewAlt:
      'Preview of the Local AI and Automation Lab architecture with Proxmox, Docker, Ollama and n8n.',
    links: [
      {
        label: 'Explore Current Site',
        url: 'https://ai-techart.com/',
        variant: 'ghost'
      }
    ]
  }
];
