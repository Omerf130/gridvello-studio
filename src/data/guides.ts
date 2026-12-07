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
  | { type: 'heading'; id: string; text: string; level?: 2 | 3 }
  | { type: 'paragraph'; text: string }
  | { type: 'ordered-list' | 'unordered-list'; items: (string | { text: string; href: string })[] }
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
  { id: 'getting-started', slug: 'getting-started-with-framer', title: 'Getting Started with Framer', description: "Your template is ready. Let's make it yours.", type: 'general', status: 'published', order: 1, readingTimeMinutes: 6, articlePath: '/guides/getting-started-with-framer' },
  { id: 'editing-content', slug: 'editing-your-content', title: 'Editing Your Content', description: 'Make the words and images your own.', type: 'general', status: 'planned', order: 2 },
  { id: 'customizing-design', slug: 'customizing-your-design', title: 'Customizing Your Design', description: 'Shape typography, colors, and visual details.', type: 'general', status: 'planned', order: 3 },
  { id: 'responsive-design', slug: 'responsive-design', title: 'Responsive Design', description: 'Consider your site across screen sizes.', type: 'general', status: 'planned', order: 4 },
  { id: 'publishing', slug: 'publishing-your-website', title: 'Publishing Your Website', description: 'Prepare for the move from editing to launch.', type: 'general', status: 'planned', order: 5 },
  { id: 'seo-basics', slug: 'seo-basics', title: 'SEO Basics', description: 'Get familiar with the foundations of search visibility.', type: 'general', status: 'planned', order: 6 },
];

export const guideArticles: GuideArticle[] = [
  {
    guideId: 'getting-started',
    introduction: "Whether you're building your first website or starting a new project, this guide will help you get comfortable with Framer and prepare your Gridvello template for customization. No coding experience is required.",
    blocks: [
      { type: 'heading', id: 'meet-framer', text: 'Meet Framer' },
      { type: 'paragraph', text: 'Framer is a visual website builder that allows you to design, customize, and publish websites without writing code.' },
      { type: 'paragraph', text: 'Your Gridvello template gives you a starting point, so you can focus on your content, brand, and ideas rather than building everything from scratch.' },
      { type: 'paragraph', text: 'You can customize typography, colors, images, layouts, navigation, and much more directly within the editor.' },
      { type: 'heading', id: 'create-your-framer-account', text: 'Create your Framer account' },
      { type: 'paragraph', text: "If you're new to Framer, start by creating an account." },
      { type: 'ordered-list', items: ['Visit Framer at https://www.framer.com/.', 'Create an account or sign in.', 'Open your Framer dashboard.', 'Choose the workspace where you want to manage your website.'] },
      { type: 'paragraph', text: 'You can begin exploring and customizing your template without purchasing a paid site plan. Depending on your publishing requirements, you may need to upgrade later.' },
      { type: 'note', text: 'Your template purchase and your Framer subscription are separate.' },
      { type: 'heading', id: 'add-your-template', text: 'Add your template' },
      { type: 'paragraph', text: 'Your template is delivered through a Framer Remix Link. This link allows you to create an independent, editable copy of the original project.' },
      { type: 'ordered-list', items: ['Locate the Remix Link provided with your template purchase.', 'Open the link while signed in to Framer.', 'Review the template preview.', 'Click Copy and select your workspace if prompted.', 'Open your newly created project.'] },
      { type: 'paragraph', text: 'You can now customize your own version without affecting the original template.' },
      { type: 'tip', text: 'Keep your original purchase information and Remix Link somewhere safe for future reference.' },
      { type: 'heading', id: 'explore-the-editor', text: 'Explore the editor' },
      { type: 'paragraph', text: 'Before making changes, take a few minutes to understand the main areas of the Framer editor.' },
      { type: 'heading', id: 'canvas', text: 'Canvas', level: 3 },
      { type: 'paragraph', text: 'The central workspace where you view and edit your website visually.' },
      { type: 'heading', id: 'pages', text: 'Pages', level: 3 },
      { type: 'paragraph', text: 'The area where you navigate between the different pages included in your project.' },
      { type: 'heading', id: 'layers', text: 'Layers', level: 3 },
      { type: 'paragraph', text: 'The hierarchical structure of your page, including sections, text, images, containers, and other elements.' },
      { type: 'heading', id: 'assets', text: 'Assets', level: 3 },
      { type: 'paragraph', text: 'The area where you can access reusable design elements, components, and styles available in your project.' },
      { type: 'heading', id: 'properties-panel', text: 'Properties panel', level: 3 },
      { type: 'paragraph', text: 'The controls that allow you to customize the selected element, including its appearance, dimensions, positioning, and interactions. The available controls may change depending on the element you select.' },
      { type: 'heading', id: 'understand-your-template-structure', text: 'Understand your template structure' },
      { type: 'paragraph', text: 'Every Gridvello template has its own structure, depending on its purpose and design.' },
      { type: 'paragraph', text: 'Start by opening the Home page and exploring its layers. A typical website may include:' },
      { type: 'unordered-list', items: ['Navigation and header', 'Hero section', 'Content sections', 'Calls to action', 'Footer'] },
      { type: 'paragraph', text: 'Some templates may also include additional pages, reusable components, or CMS collections.' },
      { type: 'heading', id: 'components', text: 'Components', level: 3 },
      { type: 'paragraph', text: 'Components are reusable design elements, such as buttons, navigation menus, and project cards. Editing a shared component can affect multiple instances across your website. Before changing a component, make sure you understand whether you are editing an individual instance or the shared component itself.' },
      { type: 'heading', id: 'breakpoints', text: 'Breakpoints', level: 3 },
      { type: 'paragraph', text: 'Breakpoints allow your website to adapt to different screen widths. Explore the desktop, tablet, and mobile layouts available in your template before making significant design changes.' },
      { type: 'tip', text: 'Start with small content changes before restructuring entire sections.' },
      { type: 'heading', id: 'preview-your-website', text: 'Preview your website' },
      { type: 'paragraph', text: "Previewing allows you to experience your website before making it publicly available." },
      { type: 'ordered-list', items: ["Open the page you want to review.", "Use Framer's Preview control.", 'Explore the page as a visitor would.', 'Test different screen widths.', 'Check navigation, buttons, and interactive elements.'] },
      { type: 'paragraph', text: 'Pay particular attention to text wrapping, image proportions, spacing, and mobile navigation. Previewing your project does not publish it.' },
      { type: 'heading', id: 'before-you-start-customizing', text: 'Before you start customizing' },
      { type: 'paragraph', text: 'A little preparation can make the customization process much easier. Gather the following materials:' },
      { type: 'unordered-list', items: ['Your logo and brand name', 'Brand colors and preferred fonts', 'Website copy', 'High-quality images', 'Contact information', 'Social media links'] },
      { type: 'paragraph', text: "You don't need everything ready at once, but having these materials available will help you work more efficiently." },
      { type: 'tip', text: 'Keep an untouched copy of your template before making major structural changes.' },
      { type: 'heading', id: 'whats-next', text: "What's next?" },
      { type: 'paragraph', text: "You're now ready to start making the template your own. Continue with our Editing Your Content guide to learn how to replace text, update images, and customize links. Take it one section at a time. A great website doesn't need to be finished in a single session." },
      { type: 'paragraph', text: 'Designed by Gridvello Studio.' },
      { type: 'heading', id: 'official-framer-resources', text: 'Official Framer resources', level: 3 },
      { type: 'unordered-list', items: [
        { text: 'Using templates', href: 'https://www.framer.com/help/articles/how-templates-work/' },
        { text: 'Understanding remix links', href: 'https://www.framer.com/help/articles/how-to-create-a-remix-link/' },
        { text: 'Using pages', href: 'https://www.framer.com/help/articles/how-to-use-pages/' },
        { text: 'Framer Academy', href: 'https://www.framer.com/academy/' },
      ] },
    ],
  },
];

export function publishedGuideBySlug(slug: string) {
  const guide = guides.find((entry) => entry.slug === slug && entry.status === 'published');
  if (!guide || !guideArticles.some((article) => article.guideId === guide.id)) return undefined;
  return guide;
}
