export interface EngineerProfile {
  name: string;
  role: string;
  studioName: string;
  portfolioVersion: string;
  education: {
    degree: string;
    institution: string;
    standing: string;
    cgpa: string;
  };
  positioning: string;
  interests: string[];
  links: {
    githubProfile: string;
    githubRepo: string;
    linkedin: string;
  };
}

export const ENGINEER_PROFILE: EngineerProfile = {
  name: 'Vaidik Patel',
  role: 'AI Engineer / AI Automation Developer',
  studioName: 'AI AGENT STUDIO',
  portfolioVersion: 'ENGINEERING PORTFOLIO / 2026',
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'KJ Somaiya Institute of Technology',
    standing: 'Third Year',
    cgpa: '9.12',
  },
  positioning:
    'An engineering student interested in building practical AI systems with an emphasis on automation, structured generation, retrieval, reliability, and human-centered AI workflows.',
  interests: [
    'AI Agents',
    'LLM Applications',
    'Workflow Automation',
    'Retrieval-Augmented Generation',
    'Full-Stack Development',
    'AI Product Engineering',
  ],
  links: {
    githubProfile: 'https://github.com/Vaidik00',
    githubRepo: 'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio',
    linkedin: 'https://www.linkedin.com/in/vaidik-patel-524979388',
  },
};
