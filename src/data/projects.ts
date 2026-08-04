export type ProjectCategory = 'textures' | 'motion' | 'concept' | 'web';

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  image: string;
  shortDescription: string;
  description: string;
  tags: string[];
  year: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Neon Dreams — Texture Collection',
    category: 'textures',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
    shortDescription: 'Procedural texture pack for sci-fi environments',
    description: 'A comprehensive collection of PBR textures created for futuristic and sci-fi 3D environments. Each texture was crafted using procedural techniques combined with hand-painted details to achieve photorealistic results. The pack includes metal surfaces, energy materials, worn plastics, and illuminated panels — perfect for real-time rendering in game engines and architectural visualization.',
    tags: ['Substance Painter', 'Photoshop', 'Blender', 'PBR'],
    year: '2024'
  },
  {
    id: 2,
    title: 'Flow State — Motion Reel',
    category: 'motion',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
    shortDescription: '2D motion design reel for tech brand',
    description: 'A motion design compilation created for a leading tech startup. The project involved creating animated social media content, explainer videos, and brand motion guidelines. Each piece was designed to communicate complex technology concepts through clean, fluid 2D animation that maintains brand consistency across all platforms.',
    tags: ['After Effects', 'Lottie', 'Illustrator'],
    year: '2024'
  },
  {
    id: 3,
    title: 'Ethereal Realms — Concept Art',
    category: 'concept',
    image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=600&fit=crop',
    shortDescription: 'Fantasy world concept art series',
    description: 'An immersive concept art series depicting an ethereal fantasy world. The project spans environment design, character concepts, and prop illustrations for an indie game studio. The visual language combines organic natural forms with subtle magical elements, creating a cohesive and dreamlike aesthetic that guides the game\'s art direction.',
    tags: ['Procreate', 'Photoshop', 'Blender'],
    year: '2023'
  },
  {
    id: 4,
    title: 'Minimal Studio — Web Design',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
    shortDescription: 'Portfolio website for architecture studio',
    description: 'A sleek, minimal portfolio website designed for a contemporary architecture studio. The design focuses on large imagery, clean typography, and intuitive navigation that lets the architectural work take center stage. Built with responsive design principles and optimized for fast loading across all devices.',
    tags: ['Figma', 'Webflow', 'CSS'],
    year: '2024'
  },
  {
    id: 5,
    title: 'Organic Surfaces — Texture Pack',
    category: 'textures',
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?w=800&h=600&fit=crop',
    shortDescription: 'Natural material textures for 3D modeling',
    description: 'A curated collection of organic material textures including wood grain, stone surfaces, foliage, and fabric weaves. Each texture is provided in 4K resolution with complete PBR maps (albedo, normal, roughness, displacement). Ideal for product visualization, interior design renders, and nature-themed 3D scenes.',
    tags: ['Substance Designer', 'Photoshop', '8K Resolution'],
    year: '2023'
  },
  {
    id: 6,
    title: 'Pixel Pulse — Motion Graphics',
    category: 'motion',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop',
    shortDescription: 'Animated UI components library',
    description: 'An animated UI component library featuring micro-interactions, loading states, transition animations, and feedback animations. Designed for modern web and mobile applications, each animation is carefully timed and optimized for performance. Available as Lottie JSON files and After Effects source files.',
    tags: ['After Effects', 'Lottie', 'Principle'],
    year: '2024'
  },
  {
    id: 7,
    title: 'Void Walker — Concept Design',
    category: 'concept',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop',
    shortDescription: 'Character and weapon concept art',
    description: 'Character and weapon concept art for a dark fantasy action game. The project involved developing the visual identity of the protagonist, including multiple armor variations, weapon designs, and ability visual effects. The design process spanned from initial thumbnail sketches to fully rendered production-ready illustrations.',
    tags: ['Procreate', 'ZBrush', 'Substance Painter'],
    year: '2023'
  },
  {
    id: 8,
    title: 'Chroma — Brand Identity & Web',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=600&fit=crop',
    shortDescription: 'Complete brand identity and website',
    description: 'A complete brand identity and accompanying website for a creative agency called Chroma. The project included logo design, color system development, typography selection, business stationery, and a fully responsive website. The visual identity is built around bold color combinations and geometric forms.',
    tags: ['Figma', 'Illustrator', 'HTML/CSS/JS'],
    year: '2024'
  }
];

export const categoryLabels: Record<ProjectCategory, string> = {
  textures: 'Textures for 3D',
  motion: 'Motion Graphics',
  concept: 'Concept',
  web: 'Web Design'
};

export const allFilters: { label: string; value: ProjectCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Textures for 3D', value: 'textures' },
  { label: 'Motion Graphics', value: 'motion' },
  { label: 'Concept', value: 'concept' },
  { label: 'Web Design', value: 'web' }
];
