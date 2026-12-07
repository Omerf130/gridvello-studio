export type FeaturedTemplate = {
  exhibit: string;
  category: string;
  platform: string;
  description: string;
  demoUrl: string | null;
};

export const featuredTemplate: FeaturedTemplate = {
  exhibit: 'EXHIBIT 001',
  category: 'Creative Studio',
  platform: 'Framer Template',
  description: 'A creative studio template in development. Visuals shown are abstract studies.',
  demoUrl: null,
};
