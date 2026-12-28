import { SITE_CONFIG } from '../config/site';
import { LABS_PROJECTS, PRODUCTS, TEAM_MEMBERS } from './company';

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
    {
      label: 'All Products',
      description: 'See what we’re developing.',
      to: '/products',
    },
    ...PRODUCTS.map((p) => ({
      label: p.name,
      description: p.tagline,
      to: p.href,
      badge: p.featured ? 'Flagship' : undefined,
    })),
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
    ...(TEAM_MEMBERS.length > 0
      ? [
          {
            label: 'Our People',
            description: 'Meet the people building KAELUNE.',
            to: '/about#people',
          },
        ]
      : []),
  ];

  return [
    { label: 'Products', to: '/products', items: productItems },
    { label: 'Innovation', to: '/innovation/technology', items: innovationItems },
    { label: 'About', to: '/about', items: aboutItems },
    { label: 'Insights', to: '/insights' },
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
  if (SITE_CONFIG.contactEmail) {
    connectLinks.push({
      label: SITE_CONFIG.contactEmail,
      to: `mailto:${SITE_CONFIG.contactEmail}`,
      external: true,
    });
  }


  return [
    {
      title: 'Products',
      links: [
        { label: 'Sakhi', to: '/products/sakhi' },
        { label: 'All Products', to: '/products' },
        ...(SITE_CONFIG.formEndpoint ? [{ label: 'Early Access', to: '/contact/access' }] : []),
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About KAELUNE', to: '/about' },
        ...(TEAM_MEMBERS.length > 0 ? [{ label: 'Our People', to: '/about#people' }] : []),
        { label: 'Collaboration', to: '/about#collaboration' },
        { label: 'Contact', to: '/contact' },
        ...connectLinks,
      ],
    },
    {
      title: 'Innovation',
      links: [
        { label: 'Technology', to: '/innovation/technology' },
        ...(LABS_PROJECTS.length > 0 ? [{ label: 'KAELUNE Labs', to: '/innovation/labs' }] : []),
        { label: 'Responsible AI', to: '/innovation/responsible-ai' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Insights', to: '/insights' },
        { label: 'Help & Support', to: '/support' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', to: '/legal/privacy' },
        { label: 'Terms of Service', to: '/legal/terms' },
      ],
    },
    // Contact and any configured social profiles are grouped under Company.
  ];
}
