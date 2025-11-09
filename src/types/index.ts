export interface Project {
  id: string;
  name: string;
  description: string;
  category: 'web' | 'poster' | 'carousel' | 'logo' | 'video';
  tools: string[];
  thumbnail: string;
  liveLink?: string;
  demoLink?: string;
}

export interface Service {
  id: string;
  name: string;
  category: 'development' | 'ai-automation' | 'design' | 'video-media' | 'consulting';
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'design' | 'ai' | 'tools';
}

export interface Content {
  hero: {
    tagline: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    brandStory: string;
    founderIntro: string;
  };
  contact: {
    email: string;
    socialLinks: {
      instagram?: string;
      linkedin?: string;
      github?: string;
      youtube?: string;
    };
  };
  meta: {
    title: string;
    description: string;
    tagline: string;
  };
}

