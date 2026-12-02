// Blog posts. Inline text supports **bold** and [label](href): hrefs starting
// with "/" stay on-site, anything else opens in a new tab. Newest post first.

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'figure'; src: string; alt: string; caption?: string }

export type BlogPost = {
  slug: string
  title: string
  /** Search title, kept under ~40 characters because PageMeta adds " · MegaCloudWorks". */
  metaTitle: string
  description: string
  excerpt: string
  category: string
  publishedAt: string
  readMinutes: number
  cover: { src: string; thumb: string; share: string; alt: string }
  body: BlogBlock[]
  faqs: { q: string; a: string }[]
}

export const BLOG_HERO = {
  eyebrow: 'Blog',
  headlineLines: ['Notes from', 'the', 'studio.'],
  sub: 'How we think about research, design, engineering and launch, written for people with an app idea.',
}

const IMG = '/blog/app-development-process'

export const POSTS: BlogPost[] = [
  {
    slug: 'app-development-process',
    title: 'How We Take an App from Idea to Launch: A Smarter App Development Process',
    metaTitle: 'App Development Process: Idea to Launch',
    description:
      'See the app development process MegaCloudWorks uses to take an app from idea to launch: research, MVP planning, design, development, testing and improvement.',
    excerpt:
      'Discovery, MVP scope, design, engineering, testing, launch and what comes after: the seven steps we use to turn an idea into an app people actually use.',
    category: 'Process',
    publishedAt: '2026-12-02',
    readMinutes: 5,
    cover: {
      src: `${IMG}/idea-to-launch-journey.webp`,
      thumb: `${IMG}/idea-to-launch-journey-800.webp`,
      share: `${IMG}/idea-to-launch-journey-share.jpg`,
      alt: 'The journey from idea to app launch in seven steps: discovery, strategy, design, development, testing, launch and improvement, as an ongoing cycle',
    },
    body: [
      {
        type: 'p',
        text: 'An app idea can sound perfect in a meeting. Imagine a booking app, until users cannot find a time, abandon sign-up, or receive no confirmation. The gap may be a product decision, not a missing feature.',
      },
      {
        type: 'p',
        text: 'An app must solve a real problem and work beyond the demo. At [MegaCloudWorks](/), our **app development process** connects discovery, planning, design, engineering, testing, launch, and improvement.',
      },
      {
        type: 'figure',
        src: `${IMG}/idea-to-launch-journey.webp`,
        alt: 'The journey from idea to app launch in seven steps: discovery, strategy, design, development, testing, launch and improvement, as an ongoing cycle',
      },
      { type: 'h2', id: 'find-the-problem', text: '1. Find the problem worth solving' },
      {
        type: 'p',
        text: 'Before screens or technology, we clarify the business goal and intended users through stakeholder conversations, user interviews, and competitor review.',
      },
      {
        type: 'p',
        text: 'We ask how people handle the task today, where they get stuck, and what would make a solution useful. "Add chat" is a feature request; "help customers resolve issues without waiting on the phone" is an outcome.',
      },
      {
        type: 'p',
        text: 'The discovery brief captures the audience, problem, requirements, assumptions, and what falls outside version one. It also defines measures such as bookings, sign-ups, repeat use, or paid conversions.',
      },
      {
        type: 'figure',
        src: `${IMG}/start-with-the-user.webp`,
        alt: 'Start with the user, not the features: the current experience, the points of friction and the product opportunity, from user interviews to product requirements',
      },
      { type: 'h2', id: 'first-release', text: '2. Decide what the first release must prove' },
      {
        type: 'p',
        text: "Research sets direction; strategy turns it into scope. We map user journeys, prioritize features, and define version one's job.",
      },
      {
        type: 'p',
        text: 'A **minimum viable product (MVP)** is not a half-finished app. It is the smallest useful release that lets people complete the central task and gives the team evidence about what to improve. A booking app may need service selection, available slots, and confirmation; loyalty rewards can wait.',
      },
      {
        type: 'figure',
        src: `${IMG}/mvp-first-release.webp`,
        alt: 'What makes the first release: essentials for version one, possible future enhancements, and the essential booking path of select service, choose a slot and confirm',
      },
      {
        type: 'p',
        text: 'We weigh native, cross-platform, and web-based options against device needs, performance, budget, and maintenance. The result is an agreed scope, technical direction, delivery plan, and estimate.',
      },
      { type: 'h2', id: 'design', text: '3. Design the task before the screens' },
      {
        type: 'p',
        text: 'User flows map tasks; wireframes arrange information and controls before visual styling. [UI design](/services#app-design) adds typography, color, spacing, and reusable components.',
      },
      {
        type: 'p',
        text: 'A clickable prototype lets people try key journeys before the full product is built. It can expose confusing labels, unnecessary fields, or missing confirmation while changes are easier. Engineering input helps keep the design feasible and accessible.',
      },
      {
        type: 'figure',
        src: `${IMG}/structure-to-experience.webp`,
        alt: 'Three steps from structure to experience: a wireframe, a clickable prototype and the final UI design of a booking app',
      },
      { type: 'h2', id: 'build', text: '4. Build in increments, with security in view' },
      {
        type: 'p',
        text: '[Engineering](/services#app-development) turns the design into a product: mobile interfaces, backend services, APIs, data storage, and required integrations.',
      },
      {
        type: 'p',
        text: 'Manageable development increments give stakeholders working builds to review. Code reviews and automated tests help catch defects as features are added.',
      },
      {
        type: 'p',
        text: "Security belongs in architecture, not just final testing. The [OWASP Mobile Application Security Verification Standard (MASVS)](https://mas.owasp.org/MASVS/) is a useful reference for data storage, authentication, and network communication. Controls should reflect the app's data and risk.",
      },
      {
        type: 'figure',
        src: `${IMG}/behind-an-app-screen.webp`,
        alt: 'What happens behind an app screen: the frontend, the API, the backend and the database, with authentication, secure communication and data protection',
      },
      { type: 'h2', id: 'test', text: '5. Test beyond the happy path' },
      {
        type: 'p',
        text: 'A demo shows ideal conditions. Real use is less predictable: connections drop, permissions are denied, and errors happen.',
      },
      {
        type: 'p',
        text: "Test complete journeys across relevant devices and operating systems, including slow connections, denied permissions, error handling, and recovery after a failed action. Check accessibility too: try larger text and screen-reader navigation. Apple's [VoiceOver guidance](https://developer.apple.com/documentation/uikit/supporting-voiceover-in-your-app) explains how to make interface elements understandable to screen-reader users. Android 14 supports font scaling up to 200%, so test layouts with larger text ([Android documentation](https://developer.android.com/about/versions/14/features)).",
      },
      {
        type: 'p',
        text: 'Beta testers outside the team can uncover problems insiders overlook. Log issues, prioritize by severity, fix, and retest.',
      },
      {
        type: 'figure',
        src: `${IMG}/testing-before-launch.webp`,
        alt: 'What an app should pass before launch: functionality, device compatibility, accessibility, network and error handling, and security, then test, record, prioritize, fix and retest',
      },
      { type: 'h2', id: 'release', text: '6. Prepare the release, not just the upload' },
      {
        type: 'p',
        text: 'A build is not launch-ready simply because it runs. Store descriptions, screenshots, privacy information, permissions, and review notes must accurately represent the app and its data practices.',
      },
      {
        type: 'p',
        text: "Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) require testing and accurate app information. App Store distribution also requires data-practice disclosures in [App Store Connect](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/). [TestFlight](https://developer.apple.com/testflight/) supports beta distribution; Google Play offers [internal, closed, and open testing tracks](https://support.google.com/googleplay/android-developer/answer/9845334).",
      },
      {
        type: 'p',
        text: 'Plan analytics, crash reporting, and support ownership. Store reviews are controlled by the platforms, so allow time for review and follow-up.',
      },
      { type: 'h2', id: 'learn', text: '7. Learn from the app once people use it' },
      {
        type: 'p',
        text: 'Launch begins real-world learning. Monitor stability and compare behavior with the measures chosen during discovery.',
      },
      {
        type: 'p',
        text: 'Look for friction in important journeys. Are users abandoning sign-up or failing to confirm bookings? Are support requests exposing unclear instructions? Use these signals to prioritize fixes, not simply add features.',
      },
      {
        type: 'p',
        text: 'Ongoing work may include resolving defects, updating dependencies, and checking compatibility as operating systems evolve.',
      },
      {
        type: 'figure',
        src: `${IMG}/launch-next-cycle.webp`,
        alt: 'Launch is the start of the next development cycle: real-world usage, observation, prioritization and product improvement, then monitor, learn, prioritize, improve and repeat',
      },
      { type: 'h2', id: 'connected-team', text: 'Why a connected team matters' },
      {
        type: 'p',
        text: 'Discovery, design, and engineering depend on one another. When context disappears at handoffs, teams can lose sight of why a feature exists. Shared project context keeps decisions about usability, feasibility, security, and scope connected.',
      },
      { type: 'h2', id: 'have-an-idea', text: 'Have an app idea?' },
      {
        type: 'p',
        text: 'You do not need every screen planned. You need a clear problem, an understanding of the users, and a purpose for version one.',
      },
      {
        type: 'p',
        text: '[MegaCloudWorks](/) can help turn that starting point into a practical product plan. [Talk with our team](/contact) about your idea and a sensible next step.',
      },
    ],
    faqs: [
      {
        q: 'How long does app development take?',
        a: 'It depends on features, platforms, integrations, design, and testing. A realistic estimate follows discovery and scope definition.',
      },
      {
        q: 'What should an MVP include?',
        a: "What users need to complete the app's central task. Add secondary features when feedback or business goals justify them.",
      },
      {
        q: 'Is native or cross-platform development better?',
        a: 'Neither fits every app. Native targets one operating system; cross-platform shares code across platforms. Choose based on device features, performance, user experience, budget, and maintenance.',
      },
      {
        q: 'What happens after launch?',
        a: 'Monitor stability, assess key journeys, and prioritize fixes. Maintenance includes dependency and compatibility updates.',
      },
    ],
  },
]

export const getPost = (slug: string | undefined) => POSTS.find((p) => p.slug === slug)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
