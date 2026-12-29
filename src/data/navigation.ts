import { SITE_CONFIG } from '../config/site';
import { LABS_PROJECTS, PRODUCTS } from './company';

export interface NavDropdownItem {
  label: string;
  description: string;
  to: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  to: string;
  items?: NavDropdownItem[];
}

export function getPrimaryNav(): NavItem[] {
  const productItems: NavDropdownItem[] = [
    ...PRODUCTS.map((p) => ({
      label: p.name,
      description: p.tagline,
      to: p.href,
      badge: p.slug === 'sakhi' ? 'Beta' : 'Upcoming',
    })),
    {
      label: 'All Products',
      description: 'Compare Sakhi Beta and FinIntel.',
      to: '/products',
    },
    { label: 'Roadmap', description: 'See our planned releases.', to: '/#roadmap' },
  ];

  const innovationItems: NavDropdownItem[] = [
    {
      label: 'Our Technology',
      description: 'How we engineer practical, human-centered AI.',
      to: '/innovation/technology',
    },
    ...(LABS_PROJECTS.length > 0
      ? [
          {
            label: 'KAELUNE Labs',
            description: 'Experiments and prototypes shaping what comes next.',
            to: '/innovation/labs',
          },
        ]
      : []),
    {
      label: 'Responsible AI',
      description: 'Transparency, privacy, and human control.',
      to: '/innovation/responsible-ai',
    },
  ];

  const aboutItems: NavDropdownItem[] = [
    {
      label: 'Our Story',
      description: 'Why KAELUNE exists as an independent product company.',
      to: '/about#story',
    },
    {
      label: 'Mission & Vision',
      description: 'Our purpose and long-term direction.',
      to: '/about#mission',
    },
    { label: 'Our team', description: 'The people behind the products.', to: '/about#team' },
    { label: 'Careers', description: 'Our work and current openings.', to: '/careers' },
  ];

  return [
    { label: 'Products', to: '/products', items: productItems },
    { label: 'About', to: '/about', items: aboutItems },
    { label: 'Innovation', to: '/innovation/technology', items: innovationItems },
    { label: 'FAQ', to: '/#faq' },
    { label: 'Contact', to: '/contact' },
  ];
}

export interface FooterColumn {
  title: string;
  links: { label: string; to: string; external?: boolean }[];
}

export function getFooterColumns(): FooterColumn[] {
  const connectLinks: FooterColumn['links'] = [];
  if (SITE_CONFIG.linkedinUrl) {
    connectLinks.push({ label: 'LinkedIn', to: SITE_CONFIG.linkedinUrl, external: true });
  }
  if (SITE_CONFIG.githubUrl) {
    connectLinks.push({ label: 'GitHub', to: SITE_CONFIG.githubUrl, external: true });
  }
  return [
    {
      title: 'Products',
      links: [
        ...PRODUCTS.map((product) => ({ label: product.featured ? 'Sakhi Beta' : product.name, to: product.href })),
        { label: 'All products', to: '/products' },
        { label: 'Roadmap', to: '/#roadmap' },
        { label: 'Help & support', to: '/support' },
        ...(SITE_CONFIG.formEndpoint ? [{ label: 'Early Access', to: '/contact/access' }] : []),
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About KAELUNE', to: '/about' },
        { label: 'Our team', to: '/#team' },
        { label: 'Careers', to: '/careers' },
        { label: 'Collaboration', to: '/about#collaboration' },
        { label: 'Contact', to: '/contact' },
        ...connectLinks,
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Technology', to: '/innovation/technology' },
        { label: 'Responsible AI', to: '/innovation/responsible-ai' },
        { label: 'Insights', to: '/insights' },
        { label: 'Privacy policy', to: '/legal/privacy' },
        { label: 'Terms of service', to: '/legal/terms' },
      ],
    },
  ];
}
