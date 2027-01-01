export const SITE_URL = 'https://shafisos.com';
export const HOSPITAL_PORTAL_URL = 'https://hospital.shafisos.com';
export const SITE_NAME = 'Shafi SOS';
export const DEFAULT_OG_IMAGE = 'https://shafisos.com/logo/shafilogo.png';
export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const organizationSchema = {
  '@type': 'Organization',
  '@id': 'https://shafisos.com/#organization',
  name: 'Shafi SOS',
  url: 'https://shafisos.com',
  logo: 'https://shafisos.com/logo/shafilogo.png',
  email: 'contact@shafisos.com',
  telephone: '+91-98765-43210',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Gujarat',
    addressCountry: 'IN'
  },
  sameAs: [
    'https://hospital.shafisos.com',
    'https://instagram.com/shafisos',
    'https://linkedin.com/company/shafisos',
    'https://x.com/shafisos'
  ]
};

const hospitalPortalSchema = {
  '@type': 'WebApplication',
  '@id': 'https://hospital.shafisos.com/#hospital-portal',
  name: 'Shafi SOS Hospital Portal',
  url: 'https://hospital.shafisos.com',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  description:
    'Dedicated subscription portal for verified hospitals to post urgent Medical Officer, nurse, caretaker, and security shifts.',
  provider: { '@id': 'https://shafisos.com/#organization' }
};

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.item
    }))
  };
}

export const SEO_ROUTES = [
  {
    path: '/',
    heading: 'Shafi SOS — Emergency Hospital Staffing',
    title: 'Shafi SOS | Emergency Hospital Staffing — MOs, Nurses, Caretakers & Security',
    description:
      'Shafi SOS connects hospitals with verified Medical Officers (MOs), ICU & ward nurses, patient caretakers, and hospital security staff 24/7. Access the Hospital Portal at hospital.shafisos.com.',
    canonical: 'https://shafisos.com/',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'WebSite',
          '@id': 'https://shafisos.com/#website',
          url: 'https://shafisos.com',
          name: 'Shafi SOS',
          publisher: { '@id': 'https://shafisos.com/#organization' },
          hasPart: { '@id': 'https://hospital.shafisos.com/#hospital-portal' }
        },
        hospitalPortalSchema,
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What staff categories can hospitals request on Shafi SOS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Hospitals can request urgent or scheduled coverage across Medical Officers (MOs), nurses, patient caretakers, and trained security personnel.'
              }
            },
            {
              '@type': 'Question',
              name: 'How are the hospital, medical user, and security counts maintained?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The summary strip reflects your onboarding roster metrics—you can update networkStats directly or wire it to your API endpoint when ready.'
              }
            },
            {
              '@type': 'Question',
              name: 'How can a hospital or workforce team join Shafi SOS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Tap Partner With Us or Message on WhatsApp to start verification and onboarding with our 4 co-founders.'
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/about',
    heading: 'About Shafi SOS',
    title: 'About Shafi SOS | Verified Healthcare & Hospital Staffing Platform',
    description:
      'Learn how Shafi SOS solves urgent hospital staffing gaps through our Hospital Panel (hospital.shafisos.com), Admin Verification Panel, and Workforce Mobile App.',
    canonical: 'https://shafisos.com/about',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'AboutPage',
          '@id': 'https://shafisos.com/about#webpage',
          url: 'https://shafisos.com/about',
          name: 'About Shafi SOS | Verified Healthcare & Hospital Staffing Platform',
          description:
            'Learn how Shafi SOS solves urgent hospital staffing gaps through our Hospital Panel (hospital.shafisos.com), Admin Verification Panel, and Workforce Mobile App.',
          isPartOf: { '@id': 'https://shafisos.com/#website' },
          about: { '@id': 'https://shafisos.com/#organization' }
        },
        makeBreadcrumb([
          { name: 'Home', item: 'https://shafisos.com/' },
          { name: 'About', item: 'https://shafisos.com/about' }
        ])
      ]
    }
  },
  {
    path: '/how-it-works',
    heading: 'How Shafi SOS Works',
    title: 'How Shafi SOS Works | Hospital Shift Posting to Verified Dispatch',
    description:
      'Explore the Shafi SOS workflow from hospital registration and subscription activation on hospital.shafisos.com to real-time shift matching and confirmation.',
    canonical: 'https://shafisos.com/how-it-works',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'WebPage',
          '@id': 'https://shafisos.com/how-it-works#webpage',
          url: 'https://shafisos.com/how-it-works',
          name: 'How Shafi SOS Works | Hospital Shift Posting to Verified Dispatch',
          description:
            'Explore the Shafi SOS workflow from hospital registration and subscription activation on hospital.shafisos.com to real-time shift matching and confirmation.',
          isPartOf: { '@id': 'https://shafisos.com/#website' }
        },
        {
          '@type': 'HowTo',
          name: 'How to Fill Urgent Hospital Shifts with Shafi SOS',
          description:
            'Three-step workflow connecting approved hospitals with verified Medical Officers, nurses, caretakers, and security personnel.',
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: 'Raise Duty Requirement',
              text: 'Hospital administrators specify department, shift window, and urgency in seconds.'
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: 'Verify & Match',
              text: 'Eligible, verified Medical Officers are notified and matched in real time.'
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: 'Confirm & Track',
              text: 'Attendance and shift status remain visible across portals and mobile apps.'
            }
          ]
        },
        makeBreadcrumb([
          { name: 'Home', item: 'https://shafisos.com/' },
          { name: 'How It Works', item: 'https://shafisos.com/how-it-works' }
        ])
      ]
    }
  },
  {
    path: '/team',
    heading: 'Founding Team — Shafi SOS',
    title: 'Founding Team | Shafi SOS Healthcare Staffing Leadership',
    description:
      'Meet the 4 co-founders behind Shafi SOS building verified emergency hospital staffing, clinical operations, and platform technology in Gujarat, India.',
    canonical: 'https://shafisos.com/team',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'WebPage',
          '@id': 'https://shafisos.com/team#webpage',
          url: 'https://shafisos.com/team',
          name: 'Founding Team | Shafi SOS Healthcare Staffing Leadership',
          description:
            'Meet the 4 co-founders behind Shafi SOS building verified emergency hospital staffing, clinical operations, and platform technology in Gujarat, India.',
          isPartOf: { '@id': 'https://shafisos.com/#website' }
        },
        makeBreadcrumb([
          { name: 'Home', item: 'https://shafisos.com/' },
          { name: 'Team', item: 'https://shafisos.com/team' }
        ])
      ]
    }
  },
  {
    path: '/contact',
    heading: 'Contact & Hospital Onboarding',
    title: 'Contact & Hospital Onboarding | Shafi SOS & Hospital Portal',
    description:
      'Onboard your hospital, join the Shafi SOS medical and security workforce, or open the Hospital Portal at hospital.shafisos.com.',
    canonical: 'https://shafisos.com/contact',
    ogType: 'website',
    robots: DEFAULT_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        hospitalPortalSchema,
        {
          '@type': 'ContactPage',
          '@id': 'https://shafisos.com/contact#webpage',
          url: 'https://shafisos.com/contact',
          name: 'Contact & Hospital Onboarding | Shafi SOS & Hospital Portal',
          description:
            'Onboard your hospital, join the Shafi SOS medical and security workforce, or open the Hospital Portal at hospital.shafisos.com.',
          isPartOf: { '@id': 'https://shafisos.com/#website' },
          mainEntity: { '@id': 'https://shafisos.com/#organization' }
        },
        makeBreadcrumb([
          { name: 'Home', item: 'https://shafisos.com/' },
          { name: 'Contact', item: 'https://shafisos.com/contact' }
        ])
      ]
    }
  }
];

export const NOT_FOUND_SEO = {
  path: '*',
  heading: 'Page Not Found',
  title: 'Page Not Found | Shafi SOS',
  description:
    'The page you are looking for could not be found on Shafi SOS. Return to the homepage or visit the Hospital Portal at hospital.shafisos.com.',
  canonical: 'https://shafisos.com/',
  ogType: 'website',
  robots: 'noindex, follow',
  jsonLd: null
};

export function getSeoForPath(pathname) {
  const normalized =
    pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return SEO_ROUTES.find((route) => route.path === normalized) || NOT_FOUND_SEO;
}
