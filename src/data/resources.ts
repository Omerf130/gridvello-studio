export type GuideTopic = {
  title: string;
  description: string;
  status: 'planned' | 'published';
};

export const guideTopics: GuideTopic[] = [
  { title: 'Getting started', description: 'Your first steps with a Framer template.', status: 'planned' },
  { title: 'Make it your own', description: 'Customize typography, colors and content.', status: 'planned' },
  { title: 'Ready to launch', description: 'Prepare your website for publication.', status: 'planned' },
];
