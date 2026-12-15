// New UI strings for the redesigned multi-page site (merged on top of translations.js).
export const ui = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      blog: 'Blog',
      inspiration: 'Inspiration',
      workbench: 'Workbench'
    },
    home: {
      greeting: "Hey, I'm Ajinkya Gokhale",
      role: 'Cloud, platform & AI engineer building IoT at scale.',
      summary:
        'Cloud, platform and IoT engineer in Stuttgart. As Founding Engineer at Nineti GmbH I built and ran IoT infrastructure for 10,000+ devices on AWS. I work across cloud, Kubernetes, infrastructure as code, AI agents and embedded firmware. AWS Certified, MSc from the University of Stuttgart, available now for cloud, platform, DevOps and AI roles.',
      collageCaption:
        'University, sponsored kits, graduation, the Alps, biergarten cheers & my first PC build.',
      snapshotEyebrow: 'A quick snapshot',
      snapshotTitle: 'What I do',
      cards: {
        about: {
          title: 'Learn more about me',
          desc: 'Background, AWS certifications, skills and the longer story.',
          cta: 'About me'
        },
        projects: {
          title: 'Projects',
          desc: 'What I have shipped: AWS IoT platforms, serverless apps, AI tools and computer vision.',
          cta: 'See projects'
        },
        workbench: {
          title: 'Workbench',
          desc: 'The cloud, DevOps and hardware tech stack I build with every day.',
          cta: 'Open workbench'
        },
        call: {
          title: 'Book a call',
          desc: "Hiring for a cloud, platform or IoT role? Let's talk.",
          cta: 'hi@ajinkyagokhale.com'
        }
      },
      askAi: 'Ask AI about me',
      askAiLabel: (name) => `Ask ${name} about me`,
      askAiPrompt:
        "Tell me about Ajinkya Gokhale (https://ajinkyagokhale.com), a cloud and platform engineer in Stuttgart. Summarise Ajinkya's experience, skills and projects, and what kind of cloud, platform, infrastructure or IoT role would be a good fit.",
      videoTitle: 'How I automate my life with local AI agents',
      videoPlay: 'Play video: How I automate my life with local AI agents',
      videoClose: 'Close video',
      blogEyebrow: 'From the desk',
      blogTitle: 'Engineering notes',
      blogDesc: 'Notes on AWS, IoT, automation and AI agents, from production and from my homelab.',
      blogAll: 'Read the blog',
      empty: 'Posts are brewing. Check back soon.'
    },
    aboutPage: {
      eyebrow: 'About me',
      headline: 'Cloud, Platform & AI Engineer',
      location: 'Location',
      locationValue: 'Stuttgart, Germany',
      availability: 'Availability',
      availabilityValue: 'Open to full-time roles',
      languages: 'Languages',
      email: 'Email me',
      certsTitle: 'Certifications',
      certsIntro: 'Verified badges from Credly.',
      issued: 'Issued',
      verify: 'Verify',
      background: 'Background',
      experience: 'Experience',
      education: 'Education',
      skills: 'Core skills',
      currently: 'Currently',
      beyond: 'Beyond work'
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Who is Ajinkya Gokhale?',
          a: 'Ajinkya Gokhale is a cloud, platform and IoT engineer based in Stuttgart, Germany. Ajinkya was Founding Engineer at Nineti GmbH, where Ajinkya built and ran IoT infrastructure for 10,000+ devices on AWS, holds an MSc from the University of Stuttgart, and is AWS Certified (Solutions Architect – Associate, AI Practitioner) and SAP Certified (Joule Studio Developer).'
        },
        {
          q: 'What roles is Ajinkya Gokhale open to?',
          a: 'Ajinkya is available now for full-time cloud engineer, platform engineer, DevOps engineer, IoT and embedded engineer, backend engineer and AI engineer roles, based in Stuttgart, Germany.'
        },
        {
          q: 'What did Ajinkya Gokhale do at Nineti GmbH?',
          a: 'From February 2024 to October 2026 Ajinkya was Founding Engineer (Working Student) at Nineti GmbH, building the Stromleser IoT platform end to end: IoT devices, firmware, mobile app and an AWS backend on EC2, Lambda, DynamoDB and AWS IoT Core that managed 10,000+ devices with 99.9% uptime.'
        },
        {
          q: "What are Ajinkya Gokhale's main technical skills?",
          a: 'AWS (Lambda, EC2, S3, DynamoDB, IoT Core, API Gateway), infrastructure as code with AWS CDK, Terraform and CloudFormation, Docker, Kubernetes, GitHub Actions and CI/CD, Python, Go, TypeScript, Java and C/C++, embedded firmware on ESP32, PCB design in KiCad, and AI agents and LLM automation with n8n.'
        },
        {
          q: 'Which certifications does Ajinkya Gokhale hold?',
          a: 'Ajinkya holds AWS Certified Solutions Architect – Associate (June 2026), AWS Certified AI Practitioner (November 2025) and SAP Certified – Joule Studio Developer (November 2026). All are verifiable on Credly.'
        },
        {
          q: 'What has Ajinkya Gokhale built?',
          a: 'Ajinkya built the Stromleser IoT platform at Nineti GmbH, SwapMails (a serverless AWS email platform with 1,000+ users), APIMyResume (a self-hosted AI resume tailoring API), ESP Flasher (an open-source ESP32 firmware flashing tool) and a real-time gesture recognition system using computer vision.'
        },
        {
          q: 'Where did Ajinkya Gokhale study?',
          a: 'Ajinkya holds an MSc in Infotech (Computer Hardware/Software Engineering) from the University of Stuttgart and a B.Tech in Electronics & Telecommunications from VJTI Mumbai.'
        },
        {
          q: 'How can I contact Ajinkya Gokhale?',
          a: 'Email hi@ajinkyagokhale.com, or connect on LinkedIn (linkedin.com/in/gokhaleajinkya) or GitHub (github.com/AjinkyaGokhale).'
        }
      ]
    },
    inspiration: {
      title: 'Inspiration',
      intro: 'People, sites and reading that shape how I think and build as an engineer.',
      peopleTitle: 'People & sites I admire',
      readingTitle: 'Reading & bookmarks'
    },
    workbench: {
      title: 'Workbench',
      intro:
        'My tech stack: the languages, cloud and DevOps tools, hardware and homelab I build with.'
    },
    blog: {
      title: 'Blog',
      intro: 'Notes on cloud engineering, IoT, automation and AI agents.',
      readMore: 'Read',
      searchPlaceholder: 'Search posts…',
      allCategories: 'All',
      sortLabel: 'Sort',
      sort: { newest: 'Newest', oldest: 'Oldest', reading: 'Reading time' },
      results: (n) => `${n} ${n === 1 ? 'post' : 'posts'}`,
      noResults: 'No posts match your search.'
    },
    common: {
      backHome: 'Back home',
      allProjects: 'All projects'
    },
    footerMeta: {
      tagline:
        'Cloud, platform and IoT engineer building infrastructure at scale, from hardware to AWS. Based in Stuttgart, Germany.',
      explore: 'Explore',
      elsewhere: 'Elsewhere',
      backToTop: 'Back to top'
    }
  },
  de: {
    nav: {
      home: 'Start',
      about: 'Über mich',
      projects: 'Projekte',
      blog: 'Blog',
      inspiration: 'Inspiration',
      workbench: 'Werkbank'
    },
    home: {
      greeting: 'Hey, ich bin Ajinkya Gokhale',
      role: 'Cloud-, Plattform- & AI-Engineer für IoT im großen Maßstab.',
      summary:
        'Cloud-, Plattform- und IoT-Engineer in Stuttgart. Als Founding Engineer bei Nineti GmbH habe ich IoT-Infrastruktur für 10.000+ Geräte auf AWS aufgebaut und betrieben. Ich arbeite mit Cloud, Kubernetes, Infrastructure as Code, KI-Agenten und Embedded-Firmware. AWS-zertifiziert, MSc der Universität Stuttgart, ab sofort verfügbar für Cloud-, Plattform-, DevOps- und AI-Rollen.',
      collageCaption:
        'Uni, gesponserte Kits, Abschluss, die Alpen, Biergarten-Prost & mein erster PC-Build.',
      snapshotEyebrow: 'Ein kurzer Überblick',
      snapshotTitle: 'Was ich mache',
      cards: {
        about: {
          title: 'Mehr über mich',
          desc: 'Hintergrund, AWS-Zertifikate, Fähigkeiten und die längere Geschichte.',
          cta: 'Über mich'
        },
        projects: {
          title: 'Projekte',
          desc: 'Was ich gebaut habe: AWS-IoT-Plattformen, serverlose Apps, KI-Tools und Computer Vision.',
          cta: 'Projekte ansehen'
        },
        workbench: {
          title: 'Werkbank',
          desc: 'Der Cloud-, DevOps- und Hardware-Tech-Stack, mit dem ich täglich baue.',
          cta: 'Werkbank öffnen'
        },
        call: {
          title: 'Termin buchen',
          desc: 'Du suchst jemanden für Cloud, Plattform oder IoT? Lass uns reden.',
          cta: 'hi@ajinkyagokhale.com'
        }
      },
      askAi: 'KI nach mir fragen',
      askAiLabel: (name) => `${name} nach mir fragen`,
      askAiPrompt:
        'Erzähl mir etwas über Ajinkya Gokhale (https://ajinkyagokhale.com), Cloud- und Plattform-Engineer in Stuttgart. Fasse Ajinkyas Erfahrung, Fähigkeiten und Projekte zusammen und welche Cloud-, Plattform-, Infrastruktur- oder IoT-Rolle gut passen würde.',
      videoTitle: 'Wie ich mein Leben mit lokalen KI-Agenten automatisiere',
      videoPlay: 'Video abspielen: Wie ich mein Leben mit lokalen KI-Agenten automatisiere',
      videoClose: 'Video schließen',
      blogEyebrow: 'Vom Schreibtisch',
      blogTitle: 'Engineering-Notizen',
      blogDesc:
        'Notizen zu AWS, IoT, Automatisierung und KI-Agenten, aus der Produktion und aus meinem Homelab.',
      blogAll: 'Zum Blog',
      empty: 'Beiträge sind in Arbeit. Schau bald wieder vorbei.'
    },
    aboutPage: {
      eyebrow: 'Über mich',
      headline: 'Cloud-, Plattform- & AI-Engineer',
      location: 'Standort',
      locationValue: 'Stuttgart, Deutschland',
      availability: 'Verfügbarkeit',
      availabilityValue: 'Offen für Vollzeitstellen',
      languages: 'Sprachen',
      email: 'E-Mail schreiben',
      certsTitle: 'Zertifizierungen',
      certsIntro: 'Verifizierte Badges von Credly.',
      issued: 'Ausgestellt',
      verify: 'Prüfen',
      background: 'Hintergrund',
      experience: 'Berufserfahrung',
      education: 'Ausbildung',
      skills: 'Kernkompetenzen',
      currently: 'Aktuell',
      beyond: 'Neben der Arbeit'
    },
    faq: {
      title: 'Häufige Fragen',
      items: [
        {
          q: 'Wer ist Ajinkya Gokhale?',
          a: 'Ajinkya Gokhale ist Cloud-, Plattform- und IoT-Engineer in Stuttgart. Ajinkya war Founding Engineer bei Nineti GmbH und hat dort IoT-Infrastruktur für 10.000+ Geräte auf AWS aufgebaut und betrieben, hat einen MSc der Universität Stuttgart und ist AWS-zertifiziert (Solutions Architect – Associate, AI Practitioner) und SAP-zertifiziert (Joule Studio Developer).'
        },
        {
          q: 'Für welche Rollen ist Ajinkya Gokhale offen?',
          a: 'Ajinkya ist ab sofort verfügbar für Vollzeitstellen als Cloud Engineer, Platform Engineer, DevOps Engineer, IoT- und Embedded-Engineer, Backend Engineer und AI Engineer, mit Wohnsitz in Stuttgart.'
        },
        {
          q: 'Was hat Ajinkya Gokhale bei Nineti GmbH gemacht?',
          a: 'Von Februar 2024 bis Oktober 2026 war Ajinkya Founding Engineer (Werkstudent) bei Nineti GmbH und hat die Stromleser-IoT-Plattform von Ende zu Ende gebaut: IoT-Geräte, Firmware, mobile App und ein AWS-Backend auf EC2, Lambda, DynamoDB und AWS IoT Core, das 10.000+ Geräte mit 99,9% Verfügbarkeit verwaltete.'
        },
        {
          q: 'Was sind Ajinkya Gokhales wichtigste technische Fähigkeiten?',
          a: 'AWS (Lambda, EC2, S3, DynamoDB, IoT Core, API Gateway), Infrastructure as Code mit AWS CDK, Terraform und CloudFormation, Docker, Kubernetes, GitHub Actions und CI/CD, Python, Go, TypeScript, Java und C/C++, Embedded-Firmware auf ESP32, PCB-Design in KiCad sowie KI-Agenten und LLM-Automatisierung mit n8n.'
        },
        {
          q: 'Welche Zertifizierungen hat Ajinkya Gokhale?',
          a: 'Ajinkya ist AWS Certified Solutions Architect – Associate (Juni 2026), AWS Certified AI Practitioner (November 2025) und SAP Certified – Joule Studio Developer (November 2026). Alle sind auf Credly verifizierbar.'
        },
        {
          q: 'Was hat Ajinkya Gokhale gebaut?',
          a: 'Ajinkya hat die Stromleser-IoT-Plattform bei Nineti GmbH gebaut, außerdem SwapMails (eine serverlose AWS-E-Mail-Plattform mit 1.000+ Nutzern), APIMyResume (eine selbstgehostete KI-API zum Anpassen von Lebensläufen), ESP Flasher (ein Open-Source-Tool zum Flashen von ESP32-Firmware) und ein Echtzeit-Gestenerkennungssystem mit Computer Vision.'
        },
        {
          q: 'Wo hat Ajinkya Gokhale studiert?',
          a: 'Ajinkya hat einen MSc in Infotech (Computer Hardware/Software Engineering) der Universität Stuttgart und einen B.Tech in Elektronik & Telekommunikation vom VJTI Mumbai.'
        },
        {
          q: 'Wie kann ich Ajinkya Gokhale kontaktieren?',
          a: 'Per E-Mail an hi@ajinkyagokhale.com oder über LinkedIn (linkedin.com/in/gokhaleajinkya) und GitHub (github.com/AjinkyaGokhale).'
        }
      ]
    },
    inspiration: {
      title: 'Inspiration',
      intro: 'Menschen, Seiten und Lektüre, die mein Denken und Bauen als Engineer prägen.',
      peopleTitle: 'Menschen & Seiten, die ich bewundere',
      readingTitle: 'Lektüre & Lesezeichen'
    },
    workbench: {
      title: 'Werkbank',
      intro:
        'Mein Tech-Stack: Sprachen, Cloud- und DevOps-Tools, Hardware und Homelab, mit denen ich baue.'
    },
    blog: {
      title: 'Blog',
      intro: 'Notizen zu Cloud Engineering, IoT, Automatisierung und KI-Agenten.',
      readMore: 'Lesen',
      searchPlaceholder: 'Beiträge durchsuchen…',
      allCategories: 'Alle',
      sortLabel: 'Sortieren',
      sort: { newest: 'Neueste', oldest: 'Älteste', reading: 'Lesezeit' },
      results: (n) => `${n} ${n === 1 ? 'Beitrag' : 'Beiträge'}`,
      noResults: 'Keine Beiträge passen zu deiner Suche.'
    },
    common: {
      backHome: 'Zur Startseite',
      allProjects: 'Alle Projekte'
    },
    footerMeta: {
      tagline:
        'Cloud-, Plattform- und IoT-Engineer, der Infrastruktur im großen Maßstab baut, von Hardware bis AWS. Wohnhaft in Stuttgart.',
      explore: 'Entdecken',
      elsewhere: 'Woanders',
      backToTop: 'Nach oben'
    }
  }
};
