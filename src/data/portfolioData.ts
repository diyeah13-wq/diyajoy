export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  recognition?: string;
  summary: string;
  highlights: ProjectHighlight[];
  stack: string[];
  githubUrl: string;
  accentTheme: 'plum' | 'rose' | 'blush';
  caseStudy: {
    problem: string;
    solution: string;
    technology: string[];
    implementation: string[];
  };
}

export interface SkillGroup {
  index: string;
  category: 'Languages' | 'Mobile & Web' | 'AI & Data' | 'Tools & Workflow';
  filterKey: 'languages' | 'mobile-web' | 'ai-workflow';
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface JournalEntry {
  id: string;
  label: string;
  category: string;
  title: string;
  institution: string;
  summary: string;
}

export const PORTFOLIO_CONFIG = {
  /**
   * Portrait image appears ONLY once on the entire site (in the Hero section).
   */
  portraitUrl: "/diya-joy-portrait.jpg",
  portraitAlt: 'Bright editorial portrait of Diya Joy in a blush-ivory blouse',

  name: 'Diya Joy',
  roleKicker: 'Computer Science Engineering · Class of 2028',
  heroLead:
    'A third-year Computer Science student and aspiring software developer building thoughtful mobile experiences, machine learning pipelines, and purposeful digital products.',

  about: {
    pullQuote:
      'Engineering at the intersection of human-centered software, mobile craft, and intelligent systems.',
    paragraphs: [
      'I am currently pursuing a Bachelor of Technology in Computer Science and Engineering at Sahrdaya College of Engineering and Technology, Kerala, affiliated with APJ Abdul Kalam Technological University, with an expected graduation in 2028 and a current academic standing of 9.3 CGPA.',
      'Alongside my academic studies, I serve as the Vice Chairperson of the IEEE Education Society at my college, supporting technical learning initiatives and student collaboration. My core interests span software development, mobile application development, artificial intelligence, and machine learning.',
      'Whether designing a real-time sign language learning interface in Flutter or analyzing network packet flows with scikit-learn, I care deeply about building meaningful digital products that feel calm, useful, and thoughtfully engineered.'
    ],
    academicProfile: [
      { label: 'Degree', value: 'B.Tech Computer Science and Engineering' },
      { label: 'Institution', value: 'Sahrdaya College of Engineering and Technology, Kerala' },
      { label: 'University', value: 'APJ Abdul Kalam Technological University' },
      { label: 'Expected Graduation', value: '2028' },
      { label: 'Academic Standing', value: '9.3 CGPA' },
      { label: 'Leadership', value: 'Vice Chairperson, IEEE Education Society (College Chapter)' }
    ],
    interests: [
      'Software Development',
      'Mobile Application Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Meaningful Digital Products'
    ]
  },

  contact: {
    githubUrl: 'https://github.com/diyeah13-wq',
    githubHandle: 'diyeah13-wq',
    linkedinUrl: 'https://www.linkedin.com/in/diya-joy-02883a36b/',
    linkedinLabel: 'Diya Joy',
    email: 'diyajoy2006@gmail.com',
    cvUrl: "/Diya_Joy_CV.pdf",
    cvLabel: 'Diya_Joy_CV.pdf'
  }
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'lingo',
    index: '01',
    title: 'LINGO',
    subtitle: 'Interactive American Sign Language Learning & Translation App',
    domain: 'Mobile Application · Computer Vision',
    recognition: '2nd Prize · AppSprint 2026 (LBSITW × MuLearn)',
    summary:
      'Built a Flutter application for learning American Sign Language with real-time gesture recognition, graded practice, and live sign-to-text translation. Features an on-device MediaPipe and TensorFlow Lite pipeline using a custom GRU sequence classifier on 21 hand landmarks.',
    highlights: [
      { value: '84.2%', label: 'Test accuracy across 13 signs' },
      { value: '21', label: 'Hand landmarks tracked on-device' },
      { value: '2nd Place', label: 'AppSprint 2026 Project Expo' }
    ],
    stack: ['Flutter', 'Dart', 'MediaPipe', 'TensorFlow Lite', 'GRU Classifier', 'Firebase Auth'],
    githubUrl: 'https://github.com/diyeah13-wq/LINGO',
    accentTheme: 'plum',
    caseStudy: {
      problem:
        'Learning American Sign Language through static illustrations or passive video clips gives learners little immediate feedback on hand shape, finger placement, and signing posture.',
      solution:
        'LINGO pairs structured lessons and progress tracking with real-time camera-based gesture recognition, graded practice, and live sign-to-text translation directly on mobile devices.',
      technology: ['Flutter', 'Dart', 'MediaPipe', 'TensorFlow Lite', 'Custom GRU Sequence Classifier', 'Firebase Authentication'],
      implementation: [
        'Developed an on-device MediaPipe and TensorFlow Lite inference pipeline using a custom GRU sequence classifier over 21 hand landmarks, achieving 84.2% test accuracy across 13 signs.',
        'Integrated structured learning lessons, graded practice sessions, and personal progress tracking inside a clean Flutter interface.',
        'Added Firebase Authentication for user sign-in and continuity across practice sessions.'
      ]
    }
  },
  {
    id: 'nidai',
    index: '02',
    title: 'NIDAI',
    subtitle: 'Machine-Learning Network Intrusion Detection System',
    domain: 'Machine Learning · Network Security',
    summary:
      'Independently built a Python-based intrusion detection prototype with a Scapy packet capture pipeline, bidirectional flow reconstruction, and 69-feature extraction. Trained a seven-class HistGradientBoosting classifier on CIC-IDS2017 and paired it with a Streamlit dashboard for monitoring.',
    highlights: [
      { value: '98.9%', label: 'Port-scan recall (184/186 holdout)' },
      { value: '69', label: 'Extracted bidirectional flow features' },
      { value: '7-Class', label: 'HistGradientBoosting classifier' }
    ],
    stack: ['Python', 'Scikit-learn', 'Scapy', 'CIC-IDS2017', 'Streamlit'],
    githubUrl: 'https://github.com/diyeah13-wq/NIDAI',
    accentTheme: 'plum',
    caseStudy: {
      problem:
        'Modern network environments generate continuous packet streams where malicious traffic patterns can blend into ordinary activity, making manual inspection impractical.',
      solution:
        'NIDAI captures live packets, reconstructs bidirectional network flows into 69 statistical features, and classifies traffic with a supervised HistGradientBoosting model trained on CIC-IDS2017.',
      technology: ['Python', 'Scikit-learn (HistGradientBoosting)', 'Scapy Packet Capture', 'CIC-IDS2017 Dataset', 'Streamlit'],
      implementation: [
        'Engineered a Scapy-based live packet capture pipeline with bidirectional flow reconstruction and 69-feature extraction.',
        'Trained a seven-class HistGradientBoosting classifier on CIC-IDS2017 and adapted it with labelled lab traffic, achieving 98.9% port-scan recall (184/186) on a lab holdout.',
        'Built an interactive Streamlit dashboard for live traffic monitoring and prediction analysis.'
      ]
    }
  },
  {
    id: 'spill-the-news',
    index: '03',
    title: 'Spill the News',
    subtitle: 'AI-Assisted Conversational News Application',
    domain: 'Mobile Application · Generative AI',
    summary:
      'Developed a Flutter news application tailored for Gen Z, integrating NewsAPI for categorized live headlines and Google Gemini for clear article explanations and conversational Q&A, alongside search, bookmarks, and push notifications.',
    highlights: [
      { value: 'NewsAPI', label: 'Categorized live headlines feed' },
      { value: 'Gemini AI', label: 'Explanations & conversational Q&A' },
      { value: 'FCM', label: 'Cloud Messaging notifications' }
    ],
    stack: ['Flutter', 'Dart', 'NewsAPI', 'Google Gemini', 'SharedPreferences', 'Firebase Cloud Messaging'],
    githubUrl: 'https://github.com/diyeah13-wq/spill-the-news',
    accentTheme: 'plum',
    caseStudy: {
      problem:
        'Traditional news feeds often feel dense, fragmented, and overwhelming for younger readers who want clarity, context, and the ability to ask follow-up questions naturally.',
      solution:
        'Spill the News reimagines mobile news reading as a conversational experience in Flutter, combining categorized live headlines with Gemini-powered explanations and interactive Q&A.',
      technology: ['Flutter', 'Dart', 'NewsAPI', 'Google Gemini API', 'SharedPreferences', 'Firebase Cloud Messaging'],
      implementation: [
        'Integrated NewsAPI to surface categorized live headlines with fast keyword search and article bookmarking.',
        'Connected Google Gemini to provide approachable article explanations and conversational Q&A right inside the reading flow.',
        'Implemented personalized settings using SharedPreferences and push notification delivery via Firebase Cloud Messaging.'
      ]
    }
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Languages',
    filterKey: 'languages',
    description: 'Core programming and web markup languages used across coursework and independent builds.',
    items: [
      {
        name: 'Python',
        context: 'Data preprocessing, machine learning pipelines, and network traffic analysis.'
      },
      {
        name: 'C',
        context: 'Systems programming fundamentals, memory concepts, and data structures.'
      },
      {
        name: 'Dart',
        context: 'Strongly typed application logic and state management for Flutter apps.'
      },
      {
        name: 'JavaScript',
        context: 'Interactive browser interfaces and asynchronous web integrations.'
      },
      {
        name: 'HTML',
        context: 'Semantic document structure and accessible web foundations.'
      },
      {
        name: 'CSS',
        context: 'Responsive layouts, custom design tokens, and editorial typography systems.'
      }
    ]
  },
  {
    index: '02',
    category: 'Mobile & Web',
    filterKey: 'mobile-web',
    description: 'Frameworks and interface patterns for shipping responsive, human-friendly software.',
    items: [
      {
        name: 'Flutter',
        context: 'Cross-platform mobile UI architecture, camera integration, and custom layouts.'
      },
      {
        name: 'REST APIs',
        context: 'Consuming structured backend services, data serialization, and client error handling.'
      }
    ]
  },
  {
    index: '03',
    category: 'AI & Data',
    filterKey: 'ai-workflow',
    description: 'Applied intelligent systems spanning supervised learning and interactive experiences.',
    items: [
      {
        name: 'Machine Learning',
        context: 'Feature engineering, model training, and classification workflows with scikit-learn.'
      }
    ]
  },
  {
    index: '04',
    category: 'Tools & Workflow',
    filterKey: 'ai-workflow',
    description: 'Collaborative engineering habits and source control practices.',
    items: [
      {
        name: 'Git',
        context: 'Branching, commit hygiene, and versioned project history.'
      },
      {
        name: 'GitHub',
        context: 'Open-source collaboration, repository documentation, and code hosting.'
      }
    ]
  }
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'education',
    label: 'Expected 2028 · 9.3 CGPA',
    category: 'Education',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Sahrdaya College of Engineering and Technology, Kerala · APJ Abdul Kalam Technological University',
    summary:
      'Third-year undergraduate maintaining a 9.3 CGPA, focusing on software engineering fundamentals, algorithms, mobile development, and artificial intelligence.'
  },
  {
    id: 'appsprint-2026',
    label: '2026 · 2nd Place',
    category: 'Achievement',
    title: '2nd Place — AppSprint 2026 (LINGO)',
    institution: 'Conducted by LBSITW × MuLearn',
    summary:
      'Won 2nd place in AppSprint 2026 for LINGO, an interactive American Sign Language learning application built with Flutter, Dart, and hand landmark detection.'
  },
  {
    id: 'ieee-edsoc',
    label: 'Leadership',
    category: 'IEEE Education Society',
    title: 'Vice Chairperson, IEEE Education Society',
    institution: 'Sahrdaya College of Engineering and Technology',
    summary:
      'Serving as Vice Chairperson of the college IEEE Education Society chapter, contributing to technical education initiatives, student workshops, and peer engineering engagement.'
  },
  {
    id: 'open-source',
    label: 'Collaboration',
    category: 'Open Source',
    title: 'Open-Source Participation',
    institution: 'GitHub · @diyeah13-wq',
    summary:
      'Contributing to public codebases, practicing collaborative Git and GitHub workflows, and sharing personal engineering builds openly with the developer community.'
  }
];
