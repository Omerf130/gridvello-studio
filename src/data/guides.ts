export type Guide = {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: 'general' | 'template-specific';
  status: 'planned' | 'published';
  order: number;
  templateId?: string;
  readingTimeMinutes?: number;
  updatedAt?: string;
  // Set only when the corresponding local article route and content are available.
  articlePath?: string;
};

export type GuideBlock =
  | { type: 'heading'; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'ordered-list' | 'unordered-list'; items: string[] }
  | { type: 'link'; text: string; href: string }
  | { type: 'note' | 'tip'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string };

export type GuideArticle = {
  guideId: string;
  introduction: string;
  blocks: GuideBlock[];
  relatedGuideIds?: string[];
};

export const guides: Guide[] = [
  { id: 'getting-started', slug: 'getting-started-with-framer', title: 'Getting Started with Framer', description: 'Find your bearings and take the first steps with a template.', type: 'general', status: 'planned', order: 1 },
  { id: 'editing-content', slug: 'editing-your-content', title: 'Editing Your Content', description: 'Make the words and images your own.', type: 'general', status: 'planned', order: 2 },
  { id: 'customizing-design', slug: 'customizing-your-design', title: 'Customizing Your Design', description: 'Shape typography, colors, and visual details.', type: 'general', status: 'planned', order: 3 },
  { id: 'responsive-design', slug: 'responsive-design', title: 'Responsive Design', description: 'Consider your site across screen sizes.', type: 'general', status: 'planned', order: 4 },
  { id: 'publishing', slug: 'publishing-your-website', title: 'Publishing Your Website', description: 'Prepare for the move from editing to launch.', type: 'general', status: 'planned', order: 5 },
  { id: 'seo-basics', slug: 'seo-basics', title: 'SEO Basics', description: 'Get familiar with the foundations of search visibility.', type: 'general', status: 'planned', order: 6 },
];

// Article content is added here when a guide is ready to publish.
export const guideArticles: GuideArticle[] = [];

export function publishedGuideBySlug(slug: string) {
  const guide = guides.find((entry) => entry.slug === slug && entry.status === 'published');
  if (!guide || !guideArticles.some((article) => article.guideId === guide.id)) return undefined;
  return guide;
}
