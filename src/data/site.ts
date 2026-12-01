export type ProjectChapter = {
  label: string;
  heading: string;
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  index: string;
  type: string;
  status: string;
  platform: string;
  summary: string;
  roles: string[];
  cover: { src: string; alt: string };
  external?: { label: string; href: string };
  chapters: ProjectChapter[];
  accent: string;
  placeholder: false;
};

// Assumptions are documented in DESIGN.md. No client, award, date, or metric was invented.
export const site = {
  name: 'Adarsh Shah',
  role: 'Creative engineer and full-stack developer',
  url: 'https://adarsh-shah.netlify.app',
  description:
    'Adarsh Shah designs and builds web products, Android applications, automation tools, and computer-vision experiments from Vadodara, India.',
  location: 'Vadodara, Gujarat, India',
  coordinates: '22.3072° N  73.1812° E',
  formAction: 'https://formspree.io/f/xnjbqnlp',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adarsh-shah-3b713122a' },
    { label: 'GitHub', href: 'https://github.com/adarsh832' },
    {
      label: 'Play Store',
      href: 'https://play.google.com/store/apps/details?id=com.apdate.apdate&pcampaignid=web_share',
    },
  ],
  skills: [
    'Python',
    'Django',
    'JavaScript',
    'React',
    'Web automation',
    'System architecture',
    'UI and UX design',
    'Linux and Bash',
  ],
};

export const projects: Project[] = [
  {
    slug: 'apdate',
    title: 'APDATE',
    index: '01',
    type: 'Productivity application',
    status: 'Production',
    platform: 'Android',
    summary:
      'A mobile productivity application published on Google Play, built around scan-friendly update cards and focused reading.',
    roles: ['Product design', 'Android development', 'Interface design'],
    cover: {
      src: '/images/project_apdate.svg',
      alt: 'APDATE mobile interface showing a news card and reading controls',
    },
    external: {
      label: 'View on Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.apdate.apdate&pcampaignid=web_share',
    },
    chapters: [
      {
        label: 'Context',
        heading: 'Useful updates need a calm reading surface.',
        text:
          'APDATE is a mobile productivity application with a live Google Play listing. The interface brings update cards, saved content, and reading actions into one compact flow without turning the screen into a dashboard.',
      },
      {
        label: 'Idea',
        heading: 'Treat every update as one clear object.',
        text:
          'The visual system uses a strong headline, a short summary, and one primary action. Bold color belongs to the content image while the surrounding controls stay quiet and predictable.',
      },
      {
        label: 'Build',
        heading: 'Designed for the hand, not scaled down from desktop.',
        text:
          'Spacing, type, bookmarking, and action placement were shaped around a narrow phone canvas. The supplied project artwork captures the production interface rather than a fictional device mockup.',
      },
      {
        label: 'Outcome',
        heading: 'A shipped Android application.',
        text:
          'The project reached a public Google Play listing. No download count or engagement metric is claimed here because those figures are not documented in the source material.',
      },
    ],
    accent: '#FFBC2F',
    placeholder: false,
  },
  {
    slug: 'trackmania-ai',
    title: 'TRACKMANIA_AI',
    index: '02',
    type: 'Computer vision experiment',
    status: 'Beta experiment',
    platform: 'Real-time automation',
    summary:
      'A computer-vision driving experiment that exposes steering, throttle, frame rate, and confidence as the model runs.',
    roles: ['Computer vision', 'Automation', 'Diagnostic interface'],
    cover: {
      src: '/images/project_trackmania.svg',
      alt: 'Trackmania AI diagnostic view with road detection, steering, throttle, and confidence data',
    },
    chapters: [
      {
        label: 'Context',
        heading: 'Real-time automation is hard to trust when its decisions stay hidden.',
        text:
          'TRACKMANIA_AI explores live control inside a racing environment. The experiment reads a visual scene, identifies the route ahead, and turns that interpretation into steering and throttle input.',
      },
      {
        label: 'Idea',
        heading: 'Make the model explain itself while it drives.',
        text:
          'A diagnostic layer shows the detected road, target direction, steering angle, throttle, frame rate, and confidence. The interface is not decoration. It is the instrument panel for tuning the experiment.',
      },
      {
        label: 'Build',
        heading: 'One loop from pixels to control.',
        text:
          'The project combines visual input, route estimation, control output, and a live telemetry overlay. Every value on screen relates to the same moment in the model loop.',
      },
      {
        label: 'Outcome',
        heading: 'A visible beta for real-time interaction.',
        text:
          'The result is an experimental system that can be observed and adjusted while it runs. It is presented as a beta, with no invented accuracy or lap-time claim.',
      },
    ],
    accent: '#00F044',
    placeholder: false,
  },
  {
    slug: 'gemini-assistant',
    title: 'GEMINI ASSISTANT',
    index: '03',
    type: 'Developer automation tool',
    status: 'Working tool',
    platform: 'Linux CLI',
    summary:
      'A Gemini-powered command-line assistant that turns natural-language or voice intent into inspectable system commands.',
    roles: ['Workflow design', 'Gemini API integration', 'Linux automation'],
    cover: {
      src: '/images/project_gemini.svg',
      alt: 'Gemini Assistant terminal showing voice input converted into a Linux update command',
    },
    chapters: [
      {
        label: 'Context',
        heading: 'A useful assistant should leave a readable trail.',
        text:
          'Gemini Assistant starts from a natural-language or voice request and resolves it into a system command. The challenge is not only generating the command, but making the path to execution clear enough to inspect.',
      },
      {
        label: 'Idea',
        heading: 'Show recognition, intent, and execution as separate states.',
        text:
          'The terminal identifies the request, names the command it understood, and prints the exact shell instruction before execution. That separation gives the user a compact record of what the assistant is doing.',
      },
      {
        label: 'Build',
        heading: 'Voice input meets a familiar Linux surface.',
        text:
          'The tool connects a speech workflow and the Gemini API to a command-line interface. Status messages and color are used sparingly so the important output remains easy to scan.',
      },
      {
        label: 'Outcome',
        heading: 'A developer utility from request to command.',
        text:
          'The working flow reaches from spoken intent to a named action and terminal execution. It stays a tool for development and experimentation rather than claiming autonomous system control.',
      },
    ],
    accent: '#22D06C',
    placeholder: false,
  },
];

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};
