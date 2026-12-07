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
  | { type: 'paragraph'; text: string; links?: { text: string; href: string }[] }
  | { type: 'ordered-list' | 'unordered-list'; items: (string | { text: string; href: string })[] }
  | { type: 'link'; text: string; href: string }
  | { type: 'note' | 'tip'; text: string }
  | { type: 'image'; src: string; alt: string; caption: string; width: number; height: number };

export type GuideArticle = {
  guideId: string;
  introduction: string;
  blocks: GuideBlock[];
  relatedGuideIds?: string[];
};

export const guides: Guide[] = [
  { id: 'getting-started', slug: 'getting-started-with-framer', title: 'Getting Started with Framer', description: "Your template is ready. Let's make it yours.", type: 'general', status: 'published', order: 1, readingTimeMinutes: 6, articlePath: '/guides/getting-started-with-framer' },
  { id: 'editing-content', slug: 'editing-your-content', title: 'Editing Your Content', description: 'Make the words, images, and details your own.', type: 'general', status: 'published', order: 2, readingTimeMinutes: 5, articlePath: '/guides/editing-your-content' },
  { id: 'customizing-design', slug: 'customizing-your-design', title: 'Customizing Your Design', description: 'Build a visual identity that feels like your own.', type: 'general', status: 'published', order: 3, readingTimeMinutes: 5, articlePath: '/guides/customizing-your-design' },
  { id: 'responsive-design', slug: 'responsive-design', title: 'Responsive Design', description: 'Create a consistent experience across every screen.', type: 'general', status: 'published', order: 4, readingTimeMinutes: 5, articlePath: '/guides/responsive-design' },
  { id: 'publishing', slug: 'publishing-your-website', title: 'Publishing Your Website', description: 'Take your website from the editor to the world.', type: 'general', status: 'published', order: 5, readingTimeMinutes: 5, articlePath: '/guides/publishing-your-website' },
  { id: 'seo-basics', slug: 'seo-basics', title: 'SEO Basics', description: 'Help the right people discover your website.', type: 'general', status: 'published', order: 6, readingTimeMinutes: 5, articlePath: '/guides/seo-basics' },
];

const h = (id: string, text: string, level: 2 | 3 = 2): GuideBlock => ({ type: 'heading', id, text, level });
const p = (text: string, links?: { text: string; href: string }[]): GuideBlock => ({ type: 'paragraph', text, links });
const ol = (...items: string[]): GuideBlock => ({ type: 'ordered-list', items });
const ul = (...items: string[]): GuideBlock => ({ type: 'unordered-list', items });
const tip = (text: string): GuideBlock => ({ type: 'tip', text });
const resourceList = (...items: { text: string; href: string }[]): GuideBlock => ({ type: 'unordered-list', items });
const image = (name: string, alt: string, caption: string, width: number, height: number): GuideBlock => ({ type: 'image', src: `/images/guides/${name}.webp`, alt, caption, width, height });
const framerAcademy = { text: 'Framer Academy', href: 'https://www.framer.com/academy/' };
const framerHelp = { text: 'Framer Help Center', href: 'https://www.framer.com/help/' };

export const guideArticles: GuideArticle[] = [
  {
    guideId: 'getting-started',
    introduction: "Whether you're building your first website or starting a new project, this guide will help you get comfortable with Framer and prepare your Gridvello template for customization. No coding experience is required.",
    blocks: [
      image('framer-dashboard', 'Framer dashboard showing the project list and a recently opened website.', 'The Framer dashboard is where your projects are organized.', 1916, 1026),
      { type: 'heading', id: 'meet-framer', text: 'Meet Framer' },
      { type: 'paragraph', text: 'Framer is a visual website builder that allows you to design, customize, and publish websites without writing code.' },
      { type: 'paragraph', text: 'Your Gridvello template gives you a starting point, so you can focus on your content, brand, and ideas rather than building everything from scratch.' },
      { type: 'paragraph', text: 'You can customize typography, colors, images, layouts, navigation, and much more directly within the editor.' },
      { type: 'heading', id: 'create-your-framer-account', text: 'Create your Framer account' },
      { type: 'paragraph', text: "If you're new to Framer, start by creating an account." },
      { type: 'ordered-list', items: [{ text: 'Visit Framer', href: 'https://www.framer.com/' }, 'Create an account or sign in.', 'Open your Framer dashboard.', 'Choose the workspace where you want to manage your website.'] },
      { type: 'paragraph', text: 'You can begin exploring and customizing your template without purchasing a paid site plan. Depending on your publishing requirements, you may need to upgrade later.' },
      { type: 'note', text: 'Your template purchase and your Framer subscription are separate.' },
      { type: 'heading', id: 'add-your-template', text: 'Add your template' },
      { type: 'paragraph', text: 'Your template is delivered through a Framer Remix Link. This link allows you to create an independent, editable copy of the original project.' },
      { type: 'ordered-list', items: ['Locate the Remix Link provided with your template purchase.', 'Open the link while signed in to Framer.', 'Review the template preview.', 'Click Copy and select your workspace if prompted.', 'Open your newly created project.'] },
      { type: 'paragraph', text: 'You can now customize your own version without affecting the original template.' },
      { type: 'tip', text: 'Keep your original purchase information and Remix Link somewhere safe for future reference.' },
      { type: 'heading', id: 'explore-the-editor', text: 'Explore the editor' },
      { type: 'paragraph', text: 'Before making changes, take a few minutes to understand the main areas of the Framer editor.' },
      image('framer-editor', 'Framer canvas displaying desktop and tablet versions of a website alongside its layer list.', 'The editor brings the page canvas, layers, and responsive breakpoints together.', 1912, 1020),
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
      image('framer-replace-image', 'Framer canvas with desktop and tablet layouts and image fill settings open.', 'Compare layouts across breakpoints while editing an image.', 1916, 1018),
      { type: 'tip', text: 'Start with small content changes before restructuring entire sections.' },
      { type: 'heading', id: 'preview-your-website', text: 'Preview your website' },
      { type: 'paragraph', text: "Previewing allows you to experience your website before making it publicly available." },
      { type: 'ordered-list', items: ["Open the page you want to review.", "Use Framer's Preview control.", 'Explore the page as a visitor would.', 'Test different screen widths.', 'Check navigation, buttons, and interactive elements.'] },
      { type: 'paragraph', text: 'Pay particular attention to text wrapping, image proportions, spacing, and mobile navigation. Previewing your project does not publish it.' },
      image('framer-preview', 'A browser preview of a creative studio website with navigation, headline, image, and project section.', 'Preview the page as visitors will see it.', 1915, 1027),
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
  {
    guideId: 'editing-content',
    introduction: 'Your Gridvello template provides the structure. Your content gives it meaning. In this guide, you\'ll learn how to replace placeholder content without disrupting the original design.',
    blocks: [
      h('editing-text', 'Editing text'), p('Start with the Home page and work through each section individually.'),
      ol('Open your project in Framer.', 'Locate the text you want to change on the canvas.', 'Double-click the text to enter editing mode.', 'Replace the existing copy with your own.', 'Review how the new text fits within the layout.'),
      p('You can also locate specific text elements through the Layers panel.'),
      image('framer-edit-text', 'Framer canvas with a headline selected and its text layer highlighted.', 'Select text on the canvas or locate it in the Layers panel.', 1913, 1020),
      tip('Try to keep your text close to the original length, especially for large headlines and buttons. Longer text may affect spacing and alignment.'),
      h('replacing-images', 'Replacing images'), p('Images play an important role in the personality of your website.'), p('To replace an existing image:'),
      ol('Select the image or its containing layer.', 'Locate its image or Fill settings in the properties panel.', 'Choose the option to replace the image.', 'Upload your own image.', 'Review its position, proportions, and cropping.'),
      p('If the image belongs to a component, check whether an image property is available on the selected instance.'),
      image('framer-replace-image', 'Framer image fill panel showing a selected image, crop controls, and an alt text field.', 'The image fill panel includes controls for replacement, crop, and alt text.', 1916, 1018),
      h('choosing-the-right-images', 'Choosing the right images', 3), ul('Use images with sufficient resolution.', 'Maintain consistent visual quality.', 'Choose proportions similar to the original images.', 'Avoid unnecessarily large files.', 'Make sure you have permission to use every image.'),
      tip('Check image cropping on mobile as well as desktop.'),
      h('updating-buttons-and-links', 'Updating buttons and links'), p('Your template may include buttons, navigation links, and calls to action.'),
      p('Select the relevant element and locate its link settings or exposed component properties.'),
      p('Depending on the purpose of the element, you can link to:'), ul('Another page on your website.', 'A specific section.', 'An external website.', 'An email address.', 'A telephone number.'),
      p('Replace all placeholder destinations and test every important link in Preview mode.'),
      image('framer-edit-links', 'Framer link settings open for a selected text layer in the canvas.', 'Set and review a text element’s destination in the link settings.', 1911, 1018),
      h('editing-navigation', 'Editing navigation'), p('Navigation is often built as a reusable component.'),
      p('Select the navigation instance and look for editable properties. If the required setting is not exposed, open the main component.'),
      p('Update the navigation labels and their destinations.'),
      p('Remember to check the mobile menu separately. Some templates use different component variants for smaller screens.'),
      h('working-with-cms-content', 'Working with CMS content'), p('Some Gridvello templates may include a Content Management System (CMS) for projects, articles, or other repeating content.'),
      p('If your template includes CMS collections:'), ol('Open the CMS area.', 'Select the relevant collection.', 'Open an existing item or create a new one.', 'Update its text, images, and other fields.', 'Review the corresponding page.'),
      p('Avoid deleting collection fields unless you understand how they are connected to the design.'),
      p('If your template does not include CMS collections, you can skip this section.'),
      h('updating-contact-information', 'Updating contact information'), p('Review every location where contact details appear.'),
      p('Common areas include the header, footer, contact page, social links, and call-to-action sections.'),
      p('If your template includes a contact form, configure its submission destination and send a test message before launching.'),
      h('content-review-checklist', 'Content review checklist'), p('Before moving on, make sure that:'),
      ul('All placeholder text has been replaced.', 'Images belong to your brand or are properly licensed.', 'Navigation and buttons have correct destinations.', 'Contact information is accurate.', 'Social links work.', 'Forms deliver submissions correctly.', 'Content fits across different screen sizes.'),
      h('whats-next', "What's next?"), p('Now that your content is in place, continue with Customizing Your Design to learn how to adjust typography, colors, spacing, and reusable design elements.'),
      h('official-framer-resources', 'Official Framer resources', 3), resourceList(framerAcademy, framerHelp),
    ],
  },
  {
    guideId: 'customizing-design',
    introduction: 'Your template is designed to provide a consistent visual foundation. You can adapt it to your brand by changing colors, typography, spacing, and reusable elements.',
    blocks: [
      h('start-with-your-brand', 'Start with your brand'), p('Before changing individual elements, define the visual direction of your website.'),
      p('Prepare a small collection of brand colors, preferred fonts, logo variations, and image references.'), p('A clear direction makes it easier to maintain consistency throughout your website.'),
      h('changing-colors', 'Changing colors'), p('Select an element on the canvas and locate its color or Fill settings in the properties panel.'),
      p('Depending on the element, you may be changing a background, text color, border, or another visual property.'),
      h('shared-color-styles', 'Shared color styles', 3), p('If your template uses shared color styles, locate them in the Assets panel.'),
      p('Updating a shared style can change multiple elements throughout your project.'), p('This is usually more efficient than changing every element individually.'),
      image('framer-edit-colors', 'Framer color controls and shared color styles displayed beside the canvas.', 'Adjust a color directly or update a shared style from the Assets panel.', 1913, 1026),
      tip('Maintain sufficient contrast between text and backgrounds, especially when changing buttons and navigation elements.'),
      h('updating-typography', 'Updating typography'), p('Typography affects both the appearance and readability of your website.'),
      p('Select a text element to review its font family, weight, size, line height, and letter spacing.'),
      p('If the template uses shared text styles, consider updating those styles rather than applying individual overrides.'),
      image('framer-text-styles', 'Framer typography controls showing font family, weight, size, and text styles.', 'Review the type settings and shared styles for selected text.', 1591, 1021),
      h('keep-typography-consistent', 'Keep typography consistent', 3), ul('Use a clear hierarchy for headings and body text.', 'Limit the number of font families.', 'Choose readable body text sizes.', 'Review line wrapping after changing fonts.', 'Make sure custom fonts are properly licensed for web use.'),
      p('A different font can change the dimensions of your text even when its font size remains the same.'),
      h('understanding-spacing-and-layout', 'Understanding spacing and layout'), p('Many Framer layouts use Stacks to organize elements.'),
      p('Stacks can control the direction, alignment, spacing, and padding of their children.'), p('Select a Stack and explore its layout properties.'),
      h('gap-and-padding', 'Gap and padding', 3), p("Gap controls the space between elements. Padding controls the space between a container's edges and its content."),
      p('Adjust these values gradually and preview the results before making further changes.'),
      image('framer-stack-layout', 'Framer Stack settings showing layout direction, distribution, alignment, and spacing controls.', 'A Stack’s settings control how its child elements are arranged.', 1913, 1020),
      h('working-with-components', 'Working with components'), p('Components help maintain consistency across repeated elements such as buttons, cards, and navigation menus.'),
      p('An instance is a reusable copy of a component placed within your design.'),
      p('Some instances expose editable properties, allowing you to change content or appearance without modifying the main component.'),
      p('Changes to the main component can affect multiple instances.'),
      h('component-variants', 'Component variants', 3), p('Variants represent different versions or states of a component.'),
      p('For example, a button may have default and hover states, while navigation may have desktop and mobile variants.'),
      p('Review relevant variants whenever you make a significant visual change.'),
      image('framer-component-variants', 'Framer component canvas with desktop and tablet variants and the layer structure visible.', 'Inspect component variants alongside their responsive layouts.', 1911, 1027),
      h('customizing-visual-details', 'Customizing visual details'), p('You can further personalize your website by adjusting:'),
      ul('Border radius.', 'Borders and outlines.', 'Shadows.', 'Background colors and gradients.', 'Image positioning.', 'Existing transitions and interactions.'),
      p('Use these details consistently. Small, deliberate changes often create a stronger visual identity than adding many unrelated effects.'),
      h('protecting-your-design', 'Protecting your design'), p('Keep an untouched copy of your project before making substantial structural changes.'),
      p('Work on one section at a time and preview your changes regularly.'), p('Avoid removing components, variants, or layout containers without understanding their purpose.'),
      h('whats-next', "What's next?"), p('Your website now reflects your visual identity. Continue with Responsive Design to make sure your changes work across desktop, tablet, and mobile devices.'),
      h('official-framer-resources', 'Official Framer resources', 3), resourceList(framerAcademy, framerHelp),
    ],
  },
  {
    guideId: 'responsive-design',
    introduction: 'A responsive website adapts its layout to different screen sizes. Even when a template already includes responsive layouts, changes to content and design can affect how those layouts behave.',
    blocks: [
      h('understanding-breakpoints', 'Understanding breakpoints'), p('Breakpoints allow a website to use different layout settings at different viewport widths.'),
      p('A template may include desktop, tablet, and mobile breakpoints, depending on its design.'), p('Open your page in Framer and explore the available breakpoint layouts.'),
      image('framer-editor', 'Framer canvas showing desktop and tablet page layouts side by side.', 'Review desktop and tablet breakpoint layouts in the editor.', 1912, 1020),
      p('Remember that breakpoints represent ranges of screen widths, not specific devices.'),
      h('how-responsive-changes-work', 'How responsive changes work'), p('Smaller breakpoints generally inherit settings from larger breakpoints unless those settings have been overridden.'),
      p('Start with the primary breakpoint, then review the smaller layouts.'), p('If an element looks different on mobile, check whether it has breakpoint-specific settings.'),
      p('Avoid assuming that every desktop change will automatically produce the desired mobile result.'),
      h('understanding-sizing', 'Understanding sizing'), p('Framer provides different ways to control the dimensions of an element.'),
      h('fixed', 'Fixed', 3), p('The element uses a specified dimension.'), h('fill', 'Fill', 3), p('The element expands into the available space within its parent layout.'),
      h('fit-content', 'Fit Content', 3), p('The element adjusts its size according to its content, where supported by the layout.'),
      h('minimum-and-maximum-dimensions', 'Minimum and maximum dimensions', 3), p('These settings help control how far an element can shrink or expand.'),
      p('Choose sizing options according to the purpose of each element rather than applying fixed dimensions everywhere.'),
      h('adjusting-layouts-for-smaller-screens', 'Adjusting layouts for smaller screens'), p('A layout that works well on desktop may need a different arrangement on mobile.'),
      p('Common adjustments include:'), ul('Changing horizontal layouts into vertical layouts.', 'Reducing large gaps and padding.', 'Adjusting heading sizes.', 'Allowing content to wrap.', 'Changing the number of grid columns.', 'Repositioning images.'),
      p('Try to preserve the original visual hierarchy while making the content easier to navigate.'),
      image('framer-stack-layout', 'Framer Stack controls for direction, gap, alignment, and padding.', 'Adjust spacing and alignment as the layout changes for smaller screens.', 1913, 1020),
      h('checking-text-and-images', 'Checking text and images'), p('Review long headlines, paragraphs, buttons, and image containers at smaller screen widths.'),
      p('Look for text that is clipped, overlaps other elements, or creates horizontal scrolling.'),
      p('Check whether images retain their intended focal point when their containers change shape.'),
      tip('Avoid shrinking text excessively just to make it fit. Adjust the surrounding layout instead.'),
      h('reviewing-mobile-navigation', 'Reviewing mobile navigation'), p('Mobile navigation should be easy to discover and operate.'),
      p('Check that:'), ul('The menu opens and closes correctly.', 'Navigation links work.', 'Labels remain readable.', 'Interactive elements are easy to tap.', 'The menu fits within the available screen.'),
      p('Test any separate mobile navigation variants included in your template.'),
      h('testing-your-website', 'Testing your website'), p("Use Framer's Preview mode to review your website at different widths."),
      image('framer-preview', 'A full page preview of a Framer website in a browser window.', 'Preview the complete page and check how its content reads.', 1915, 1027),
      p('Do not test only the exact breakpoint sizes. Resize the preview between breakpoints to identify unexpected layout behavior.'),
      p('If possible, also open your published test website on a real phone.'), h('responsive-checklist', 'Responsive checklist', 3),
      ul('No unintended horizontal scrolling.', 'No overlapping or clipped content.', 'Readable typography.', 'Comfortable spacing.', 'Working navigation.', 'Accessible buttons and links.', 'Properly displayed images.'),
      h('whats-next', "What's next?"), p("Once your website works across different screen sizes, you're ready to prepare it for launch. Continue with Publishing Your Website."),
      h('official-framer-resources', 'Official Framer resources', 3), resourceList(framerAcademy, framerHelp),
    ],
  },
  {
    guideId: 'publishing',
    introduction: 'Publishing makes your Framer project accessible online. This guide covers the essential checks, publishing process, and custom domain setup.',
    blocks: [
      h('before-you-publish', 'Before you publish'), p('Review your website carefully before making it publicly available.'), p('Make sure that:'),
      ul('Placeholder content has been replaced.', 'All pages are complete.', 'Navigation and external links work.', 'Contact information is correct.', 'Forms have been configured and tested.', 'Desktop and mobile layouts work properly.', 'Page titles and descriptions are updated.', 'Required legal and privacy information is included.'),
      p('Your website does not need to be perfect, but it should be complete enough to serve its intended purpose.'),
      h('publishing-with-framer', 'Publishing with Framer'), p('You can publish directly from the Framer editor.'),
      ol('Open your project.', 'Locate the Publish button in the upper-right area.', 'Start the publishing process.', 'Wait for Framer to finish.', 'Open the generated website address.'),
      p('Framer provides a hosted website address, allowing you to review your site online without configuring a separate hosting service.'),
      h('understanding-site-plans', 'Understanding site plans'), p('Your template purchase is separate from your Framer site subscription.'),
      p('You can start editing your template without immediately purchasing a paid plan.'),
      p("However, features such as connecting an externally registered domain, higher usage limits, or advanced publishing options may require a suitable site plan. Review Framer's current pricing and plan details before upgrading.", [{ text: "Framer's current pricing and plan details", href: 'https://www.framer.com/pricing/' }]),
      h('connecting-a-custom-domain', 'Connecting a custom domain'), p('A custom domain gives your website its own branded address.'), p('If you already own a domain:'),
      ol("Open your project's site settings.", 'Navigate to the domain configuration area.', 'Choose the option to connect an existing domain.', 'Enter your domain name.', 'Follow the DNS instructions provided by Framer.', 'Wait for the connection to be verified.'),
      image('framer-domain-settings', 'Framer Domains settings with options for a custom domain and a free Framer domain.', 'Domain options are managed from the project’s hosting settings.', 1584, 1027),
      p('DNS records are managed through your domain provider or DNS hosting service.'),
      { type: 'note', text: 'Use the exact DNS values displayed in your Framer project. Avoid deleting unrelated DNS records, particularly those used for email services.' },
      p('Domain changes may take time to become available worldwide.'),
      h('reviewing-the-live-website', 'Reviewing the live website'), p('Open your published website in a browser and review it as a visitor.'),
      image('framer-preview', 'A full-page browser preview of a Framer website.', 'Review the published page in a browser before sharing it.', 1915, 1027),
      p('Test your navigation, buttons, forms, images, and responsive layouts.'), p('If you connected a custom domain, confirm that it loads securely using HTTPS.'),
      p('Check for any publishing or optimization warnings reported by Framer.'),
      h('publishing-future-updates', 'Publishing future updates'), p('Your website can continue to evolve after launch.'),
      p("Make your changes in the editor, preview the result, and use Framer's publishing controls to update the live website."),
      p('If your plan and project support staging, you can use it to review changes before deploying them to production.'),
      h('after-launch', 'After launch'), ul('Test important forms periodically.', 'Keep your content and contact information up to date.', 'Review website performance.', 'Monitor domain and subscription renewals.', 'Check search engine visibility.'),
      p("Publishing is the beginning of your website's life, not the end of the process."),
      h('whats-next', "What's next?"), p('Continue with SEO Basics to learn how to help search engines discover and understand your website.'),
      h('official-framer-resources', 'Official Framer resources', 3), resourceList(
        { text: 'Publishing your Framer website', href: 'https://www.framer.com/help/articles/publishing-your-framer-website/' },
        { text: 'Connecting a custom domain', href: 'https://www.framer.com/help/articles/how-to-connect-a-custom-domain/' },
        { text: 'Framer pricing', href: 'https://www.framer.com/pricing/' },
      ),
    ],
  },
  {
    guideId: 'seo-basics',
    introduction: 'Search Engine Optimization (SEO) helps search engines understand your content and connect it with relevant searches. Framer provides built-in SEO tools, but your website still needs meaningful content and accurate configuration.',
    blocks: [
      h('understanding-seo', 'Understanding SEO'), p('SEO is not about adding as many keywords as possible.'),
      p('It is about creating useful, accessible, well-organized content that clearly explains what your website offers.'),
      p('Start by identifying your audience, what they are looking for, and how your website can help them.'),
      h('setting-your-website-metadata', 'Setting your website metadata'), p('Metadata provides information about your website to search engines and other services.'),
      p("Open your project's site settings and review the default website title, description, and language."),
      p('Then review the individual settings of your important pages.'),
      image('framer-site-metadata', 'Framer site settings showing the title, language, description, and site accessibility options.', 'Site metadata includes a title, language, and description.', 1584, 1025),
      h('page-title', 'Page title', 3), p('Write a concise title that describes the page and, where appropriate, includes your brand name.'),
      p('Example:'), p('Brand Identity & Web Design — Studio North'),
      h('page-description', 'Page description', 3), p('Write a short, accurate summary of what visitors can expect from the page.'),
      p('Example:'), p('Independent creative studio specializing in brand identity, digital experiences, and thoughtful web design.'),
      p('Avoid using identical titles and descriptions across unrelated pages.'), p('Search engines may display different titles or descriptions depending on the search.'),
      image('framer-page-seo', 'Framer page settings showing title, URL, description, and search visibility controls.', 'Page SEO settings include metadata and search visibility.', 1584, 1027),
      h('using-headings-correctly', 'Using headings correctly'), p('Headings help visitors and search engines understand your content structure.'),
      p('Use a clear main heading and organize supporting content with logical subheadings.'), p('A typical structure includes:'),
      ul('H1 for the main page topic.', 'H2 for major sections.', 'H3 for supporting topics.'),
      p('In Framer, review the semantic tag assigned to each important text element. Visual text size alone does not determine its heading level.'),
      h('adding-image-descriptions', 'Adding image descriptions'), p('Alternative text, commonly called alt text, describes meaningful images for people using assistive technology.'),
      p('Select an image and review its accessibility settings.'), p('Write a short description that communicates the image\'s purpose.'),
      p('Example:'), p('Minimal black and white packaging design for a skincare brand.'),
      p('Purely decorative images should be treated as decorative where supported.'), p('Avoid repeating unnecessary keywords in image descriptions.'),
      image('framer-replace-image', 'Framer image fill panel with the alt text field visible for a selected image.', 'Add concise alt text in the image accessibility controls.', 1916, 1018),
      h('creating-clear-page-urls', 'Creating clear page URLs'), p('Use short, descriptive page paths that reflect their content.'),
      p('Examples:'), ul('/about', '/services', '/projects', '/contact'),
      p('If you change the address of an existing published page, consider configuring a redirect from the old address to the new one.'),
      h('social-sharing', 'Social sharing'), p('Configure relevant social preview images so your website looks professional when shared through social platforms and messaging services.'),
      p('Use clear imagery that represents the page or brand.'), p('Check your sharing previews after publishing.'),
      h('search-engine-indexing', 'Search engine indexing'), p('Framer automatically provides sitemap and robots files for published websites.'),
      p('A sitemap helps search engines discover website pages.'), p('Review your page settings to make sure public pages are allowed to appear in search results.'),
      p('You can also connect your website to Google Search Console to monitor its search visibility.'),
      ol('Open Google Search Console.', 'Add your website as a property.', 'Complete the ownership verification process.', "Submit your website's sitemap.", 'Monitor indexing reports.'),
      p('For a standard Framer website, the sitemap is typically available at /sitemap.xml.'),
      p('Submitting a sitemap does not guarantee immediate indexing or high rankings.'),
      h('performance-and-usability', 'Performance and usability'), p('A website should provide a good experience for its visitors.'),
      p('Use appropriately sized images, avoid unnecessary visual effects, maintain readable typography, and ensure your website works well on mobile devices.'),
      p('Regularly review your content and fix broken links.'),
      h('final-seo-checklist', 'Final SEO checklist'), ul('Unique and relevant page titles.', 'Accurate page descriptions.', 'Correct website language.', 'Logical heading structure.', 'Meaningful image descriptions.', 'Clear page URLs.', 'Relevant social sharing images.', 'Working internal links.', 'Public pages available for indexing.', 'Responsive and usable layouts.'),
      h('keep-improving', 'Keep improving'), p('SEO is an ongoing process.'),
      p('Publish useful content, monitor your website\'s performance, and improve it based on real visitor needs.'),
      p('There is no single setting that guarantees search rankings. Focus on building a website that genuinely serves your audience.'),
      h('official-resources', 'Official resources', 3), resourceList(
        { text: 'Framer SEO features and tools', href: 'https://www.framer.com/help/articles/guide-to-seo-features-and-tools/' },
        { text: 'Page titles, descriptions, and social images', href: 'https://www.framer.com/help/articles/how-to-update-page-titles-descriptions-and-social-images/' },
        { text: 'Google Search Console', href: 'https://search.google.com/search-console/' },
      ),
    ],
  },
];

for (const guide of guides) {
  const article = guideArticles.find((entry) => entry.guideId === guide.id);
  if (!article) continue;
  const words = [article.introduction, ...article.blocks.flatMap((block) => {
    if (block.type === 'heading' || block.type === 'paragraph' || block.type === 'note' || block.type === 'tip') return [block.text];
    if (block.type === 'ordered-list' || block.type === 'unordered-list') return block.items.map((item) => typeof item === 'string' ? item : item.text);
    if (block.type === 'link') return [block.text];
    return 'caption' in block && block.caption ? [block.caption] : [];
  })].join(' ').trim().split(/\s+/).length;
  guide.readingTimeMinutes = Math.max(1, Math.ceil(words / 220));
}

export function publishedGuideBySlug(slug: string) {
  const guide = guides.find((entry) => entry.slug === slug && entry.status === 'published');
  if (!guide || !guideArticles.some((article) => article.guideId === guide.id)) return undefined;
  return guide;
}
