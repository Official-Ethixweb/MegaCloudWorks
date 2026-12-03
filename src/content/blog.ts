// Blog posts. Inline text supports **bold** and [label](href): hrefs starting
// with "/" stay on-site, anything else opens in a new tab. Newest post first.

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'figure'; src: string; alt: string; caption?: string }
  | { type: 'table'; head: [string, string]; rows: [string, string][] }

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
const IMG_NX = '/blog/native-vs-cross-platform-app-development'

export const POSTS: BlogPost[] = [
  {
    slug: 'native-vs-cross-platform-app-development',
    title: 'Native vs Cross-Platform App Development: Which One Fits Your Product?',
    metaTitle: 'Native vs Cross-Platform App Development',
    description:
      'Compare native vs cross-platform app development, including Flutter, React Native, and Kotlin Multiplatform, to choose the right architecture.',
    excerpt:
      'Native, Flutter, React Native or Kotlin Multiplatform: how each approach works, where each fits, and four questions to answer before you commit.',
    category: 'Engineering',
    publishedAt: '2026-12-03',
    readMinutes: 5,
    cover: {
      src: `${IMG_NX}/two-approaches.webp`,
      thumb: `${IMG_NX}/two-approaches-800.webp`,
      share: `${IMG_NX}/two-approaches-share.jpg`,
      alt: 'Two approaches, one goal: native development with separate Swift and Kotlin codebases versus cross-platform development with one shared codebase for iOS and Android',
    },
    body: [
      {
        type: 'p',
        text: 'Imagine a customer booking an appointment in your app. They choose a time, upload a photo, receive a reminder, and reschedule later. What looks like a few taps involves camera access, notifications, reliable data, and an experience that feels right on iPhone and Android.',
      },
      {
        type: 'p',
        text: 'That is the decision behind **native vs cross-platform app development**. It is not simply one codebase versus two. It is about what needs platform-specific attention, what can be shared, and what your team can maintain after launch.',
      },
      { type: 'h2', id: 'control-not-just-code', text: 'The Trade-Off Is Control, Not Just Code' },
      {
        type: 'p',
        text: "Native development means building specifically for each operating system. Android teams commonly use Kotlin and Jetpack Compose; Apple-platform teams use Swift and SwiftUI. These tools provide direct access to platform APIs and familiar operating-system conventions. See [Android's Kotlin-first guidance](https://developer.android.com/kotlin/first), [Jetpack Compose](https://developer.android.com/compose), and [Apple's SwiftUI overview](https://developer.apple.com/swiftui/).",
      },
      {
        type: 'figure',
        src: `${IMG_NX}/two-approaches.webp`,
        alt: 'Two approaches, one goal: native development with separate Swift and Kotlin codebases versus cross-platform development with one shared codebase for iOS and Android',
      },
      {
        type: 'p',
        text: 'That control can matter for specialized camera behavior, Bluetooth, graphics, or background tasks. The trade-off is duplicated work: features, fixes, and testing may need separate implementation. Designs, backend services, and product rules can still be shared, but each app needs maintenance.',
      },
      { type: 'h2', id: 'cross-platform-approaches', text: 'Cross-Platform Is Not One Single Approach' },
      {
        type: 'p',
        text: 'Cross-platform frameworks reduce duplicated work in different ways. The distinction matters.',
      },
      { type: 'h3', text: 'Flutter: When Visual Consistency Matters' },
      {
        type: 'p',
        text: "Flutter uses Dart and draws its interface with its own rendering engine, not the operating system's built-in UI widgets. For mobile release builds, Dart is ahead-of-time compiled into native machine code. This can suit a product that needs a consistent, custom visual language. [Flutter's FAQ](https://docs.flutter.dev/resources/faq) explains its rendering and compilation model.",
      },
      {
        type: 'p',
        text: "Device features may need a plugin, native library, or platform-specific code. Check the quality and maintenance of the integration your app actually requires. See [Flutter's platform integration guide](https://docs.flutter.dev/platform-integration).",
      },
      { type: 'h3', text: 'React Native: Familiar Ground for React Teams' },
      {
        type: 'p',
        text: 'React Native lets developers build iOS and Android apps with React and JavaScript or TypeScript. Its components are backed by native platform views, so the result is not simply a website inside an app. [The React Native component guide](https://reactnative.dev/docs/intro-react-native-components) explains the model.',
      },
      {
        type: 'p',
        text: 'React teams may find it familiar, but iOS and Android still differ. React Native supports platform-specific code and native modules for features that need platform-level implementation. See its guides to [platform-specific code](https://reactnative.dev/docs/platform-specific-code) and [native integration](https://reactnative.dev/docs/native-platform).',
      },
      { type: 'h3', text: 'Kotlin Multiplatform: Share Logic, Keep Native Screens' },
      {
        type: 'p',
        text: "Kotlin Multiplatform (KMP) lets teams choose what to share. A project can reuse networking, data handling, and business rules while keeping SwiftUI or UIKit on iOS and native UI on Android. Compose Multiplatform can also share interfaces. [JetBrains' KMP overview](https://kotlinlang.org/docs/multiplatform/kmp-overview.html) explains the options.",
      },
      {
        type: 'p',
        text: 'Think of KMP as a dial, not an all-or-nothing switch. Start with one well-defined module and expand when useful. It still needs clear boundaries and people who can maintain shared and platform-specific code.',
      },
      {
        type: 'figure',
        src: `${IMG_NX}/three-frameworks.webp`,
        alt: 'Flutter vs React Native vs Kotlin Multiplatform: language, UI approach, shared elements and main advantage of each framework',
      },
      { type: 'h2', id: 'hardest-user-journey', text: 'Choose for the Hardest User Journey, Not the App Category' },
      {
        type: 'p',
        text: 'A booking app is not automatically cross-platform, and a camera app is not automatically native. Start with the workflow that would be most damaging if it felt slow or unreliable: capturing images, syncing offline data, connecting to Bluetooth, or completing a purchase.',
      },
      {
        type: 'table',
        head: ['Your main priority', 'Evaluate first'],
        rows: [
          ['Deep platform integration or specialized device behavior', 'Native'],
          ['A consistent, custom interface', 'Flutter'],
          ['Reusing React skills with native mobile UI', 'React Native'],
          ['Shared business logic with native screens', 'Kotlin Multiplatform'],
        ],
      },
      {
        type: 'p',
        text: 'Treat this as a shortlist, not a verdict. Any approach may need platform-specific work. The best fit depends on the features, team skills, and support plan.',
      },
      {
        type: 'figure',
        src: `${IMG_NX}/architecture-decision.webp`,
        alt: 'Which mobile architecture fits your product: a decision tree pointing to native, Flutter, React Native or Kotlin Multiplatform based on what matters most',
      },
      { type: 'h2', id: 'four-questions', text: 'Four Questions to Answer Before You Commit' },
      {
        type: 'p',
        text: '**1. What must the phone do?** List camera, location, Bluetooth, notifications, offline access, and background tasks. Identify the riskiest dependency first.',
      },
      {
        type: 'p',
        text: '**2. How should each platform feel?** Decide whether consistency is the goal or whether each app should follow familiar platform patterns.',
      },
      {
        type: 'p',
        text: '**3. Who will maintain it?** Consider team experience, libraries, testing capability, and ownership of native integrations.',
      },
      {
        type: 'p',
        text: '**4. What happens after launch?** Account for OS updates, security fixes, accessibility, store submissions, dependency upgrades, and future features. The first release is only the beginning.',
      },
      { type: 'h2', id: 'prove-the-architecture', text: 'Make the Architecture Prove Itself' },
      {
        type: 'p',
        text: 'Build a proof of concept around your most challenging requirement rather than focusing only on a polished login screen. Test it on representative iOS and Android devices to evaluate the user experience, integrations, real-world performance, and effort required to maintain both platforms.',
      },
      {
        type: 'p',
        text: 'Choosing the right architecture is only the beginning. A structured development process helps turn that decision into a reliable, scalable product. [MegaCloudWorks](/) can help you navigate this journey. Learn more about the [app development process](/blog/app-development-process) and the key stages involved in building a successful application.',
      },
      {
        type: 'p',
        text: 'The right architecture is not the one with the loudest promise or the shortest demo. It is the one that helps your app deliver a consistent experience across supported devices and keeps working reliably long after launch.',
      },
      {
        type: 'figure',
        src: `${IMG_NX}/pre-development-checklist.webp`,
        alt: 'Before you choose your mobile app architecture: a pre-development checklist covering device capabilities, user experience, technical readiness and long-term maintenance',
      },
    ],
    faqs: [
      {
        q: 'Can a cross-platform app use the camera, GPS, and Bluetooth?',
        a: 'Yes. Frameworks can access device features through plugins, native modules, or custom native code. Verify support for critical features and test on the devices your audience uses.',
      },
      {
        q: 'Is Flutter better than React Native?',
        a: 'Neither is best for every product. Flutter renders its own UI; React Native uses platform-backed components. Compare design needs, team skills, integrations, and likely platform-specific code.',
      },
      {
        q: 'Are cross-platform apps slower than native apps?',
        a: 'Not automatically. Performance depends on the framework, implementation, device, and workload. Benchmark demanding features in a prototype rather than relying on broad claims.',
      },
      {
        q: 'Can an app combine native and cross-platform development?',
        a: 'Yes. KMP can share selected logic while retaining native interfaces. Flutter and React Native can also connect to platform-specific code when needed.',
      },
    ],
  },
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
