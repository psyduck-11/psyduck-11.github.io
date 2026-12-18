// ============================================================================
// SINGLE SOURCE OF TRUTH FOR YOUR PERSONAL PORTFOLIO
// Edit the fields marked "EDIT HERE" to customize the entire site.
// ============================================================================

export interface SkillGroup {
  title: string;
  code: string;
  items: string[];
}

export interface Certification {
  name: string;
  code: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  summary: string;
}

export interface RoadmapStage {
  stage: string;
  period: string;
  active?: boolean;
  focus: string;
  goals: string[];
}

export const profile = {
  // EDIT HERE: Your name and brand header
  name: 'Nguyen Anh Duc',
  shortBrand: '',
  role: 'Robotics Engineering Sophomore',

  // EDIT HERE: Hero headline and short bio (for recruiters & research lab PIs)
  headline: 'Designing soft robotic hands & compact mechatronic systems.',
  bio: 'Undergraduate sophomore in Robotics Engineering and Soft Robotics Research Assistant at VNU-UET. Currently designing a compliant soft robotic hand with a crossed-linkage mechanism in SolidWorks & Fusion 360, building a Microduck robot as a side project, and certified in Python (PCEP & PCAP).',

  availability: {
    active: true,
    // EDIT HERE: Update for your target internship / lab season
    label: 'Open to Research Labs & Summer Internships',
  },

  university: {
    // EDIT HERE: Your university details
    name: 'VNU University of Engineering and Technology',
    degree: 'B.S. in Robotics Engineering',
    standing: 'Sophomore',
    expectedGraduation: '2029',
    location: 'Hanoi, Vietnam',
    honors: [
      {
        title: 'Vietnam Government Scholarship for Key Engineering & Strategic Technologies',
        detail: 'Decree No. 179/2026/NĐ-CP · Academic Year 2026–2027',
      },
    ],
  },

  links: {
    // EDIT HERE: Your real links
    github: 'https://github.com/psyduck-11',
    linkedin: 'https://www.linkedin.com/in/doriaz/',
    email: 'doriaz.business@gmail.com',
    // Drop your PDF into public/resume.pdf and set this to '/resume.pdf' to enable the Resume button
    resumeUrl: '/resume.pdf',
  },

  research: {
    role: 'Undergraduate Research Assistant — Soft Robotics',
    lab: 'Soft Robotics Research Group, VNU-UET',
    period: '2026 — Present',
    // EDIT HERE: Replace with your professor's name and faculty profile URL
    advisor: 'Dr. Nguyen Quang Dinh',
    advisorUrl: 'https://fet.uet.vnu.edu.vn/2024/07/18/nguyen-quang-dinh/',
    focus:
      'Designing a compliant soft robotic hand utilizing a crossed-linkage mechanism in SolidWorks & Fusion 360, building on prior tendon-driven hand prototyping.',
  },

  quickSpecs: [
    { label: 'PRIMARY FOCUS', value: 'Soft Robotics (Crossed-Linkage Hand)' },
    { label: 'LAB ROLE', value: 'Undergrad Researcher, VNU-UET' },
    { label: 'SIDE BUILD', value: 'Microduck Bipedal Robot' },
    { label: 'CORE TOOLS', value: 'SolidWorks / Fusion 360 + Python' },
    { label: 'CREDENTIALS', value: 'PCEP & PCAP (Coursera)' },
  ],

  skillGroups: [
    {
      code: 'MECH // 01',
      title: 'Soft Robotics & Mechanical',
      items: [
        'Crossed-Linkage & Compliant Mechanisms',
        'Robotic Hand Prototyping (Soft & Tendon-Driven)',
        'Parametric CAD (SolidWorks / Fusion 360)',
        '3D Printing (PLA / TPU) & Rapid Prototyping',
        'Design for Assembly & Tolerance Iteration',
      ],
    },
    {
      code: 'SW // 02',
      title: 'Software & Control',
      items: [
        'Python (PCEP & PCAP Certified)',
        'Git & GitHub Workflows',
        'Scripting & Hardware Testing Automation',
        'Intro Kinematics & Control Fundamentals',
      ],
    },
    {
      code: 'ELEC // 03',
      title: 'Mechatronics & Lab',
      items: [
        'Tendon-Driven & Servo Actuation',
        'Arduino / ESP32 Embedded Prototyping',
        'Bench Testing, Wiring & Iteration Logs',
        'Technical Documentation & Spec Sheets',
      ],
    },
  ] satisfies SkillGroup[],

  certifications: [
    {
      code: 'PCAP',
      name: 'Certified Associate in Python Programming',
      issuer: 'Coursera / Python Institute',
      date: 'Completed',
      // EDIT HERE: Paste your Coursera or Credly verification link when ready
      verifyUrl: 'https://coursera.org/share/d154c07842e83abce3cc75ae3fc8e90e',
      summary:
        'Object-oriented programming, modules and packages, exception handling, and structured Python software design.',
    },
    {
      code: 'PCEP',
      name: 'Certified Entry-Level Python Programmer',
      issuer: 'Coursera / Python Institute',
      date: 'Completed',
      // EDIT HERE: Paste your Coursera or Credly verification link when ready
      verifyUrl: 'https://coursera.org/share/c083d44348afb2dd02d50ef1450e8603',
      summary:
        'Core Python syntax, data structures, control flow, functions, and algorithmic problem solving.',
    },
  ] satisfies Certification[],

  // EDIT HERE: Update with your actual completed or current robotics coursework
  coursework: [
    'Introduction to Robotics & Mechatronics',
    'Engineering Graphics & Parametric CAD',
    'Statics & Dynamics',
    'Python Programming for Engineers',
    'Linear Algebra & Multivariable Calculus',
  ],

  roadmap: [
    {
      stage: 'Sophomore (Now)',
      period: '2026 — 2027',
      active: true,
      focus: 'Foundations & Compliant Manipulation',
      goals: [
        'Iterate on Soft Robotic Hand geometry, CAD molds, and actuation',
        'Assemble and script the Microduck side project',
        'Advance Soft Robotics lab prototypes & pursue summer engineering internships',
      ],
    },
    {
      stage: 'Junior (Next)',
      period: '2027 — 2028',
      focus: 'Sensing, Control & ROS 2',
      goals: [
        'Integrate tactile/flex sensors and closed-loop control',
        'Expand into C++, ROS 2, and physics simulation (MuJoCo / Gazebo)',
        'Publish documented hardware test results and open-source CAD',
      ],
    },
    {
      stage: 'Senior (Capstone)',
      period: '2028 — 2029',
      focus: 'Autonomous Compliant Systems',
      goals: [
        'Lead an end-to-end senior capstone in soft/dexterous manipulation',
        'Deliver a validated hardware + software system for industry or grad research',
      ],
    },
  ] satisfies RoadmapStage[],
};
