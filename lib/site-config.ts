/**
 * Single source of truth for site-wide branding and metadata.
 * Used by layout.tsx, manifest.ts, and anywhere else that needs the app name,
 * description, or brand colors.
 */
export const siteConfig = {
  name: 'MyPaperPop',
  url: 'https://mypaperpop.com',
  description:
    'Describe anything, print it in seconds. Custom coloring pages for kids, parents, and teachers.',
  shortDescription:
    'Create custom coloring pages in seconds. Describe any character or scene and get a printable coloring page.',
  ogDescription:
    'Describe anything, print it in seconds. Free to start.',
  tagline: 'Coloring pages for any wish',
  themeColor: '#ed6a3e',
  backgroundColor: '#f5efe3',
  // Operator details come from env so the public repo carries no personal info.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@example.com',
  operatorName: process.env.NEXT_PUBLIC_OPERATOR_NAME || 'the MyPaperPop operator',
  operatorLocation: process.env.NEXT_PUBLIC_OPERATOR_LOCATION || 'United States',
} as const;
