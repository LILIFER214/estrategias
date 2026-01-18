
export type TabType = 'dashboard' | 'calendar' | 'reels' | 'acquisition' | 'ai-tools';

export interface ContentItem {
  day: number;
  title: string;
  type: 'Reel' | 'Carousel' | 'Story' | 'Post';
  description: string;
  pillar: 'Human' | 'Utility' | 'Data' | 'AI';
  steps: string[];
  script?: string;
  goal: string;
}

export interface ReelScript {
  id: number;
  title: string;
  hook: string;
  body: string;
  cta: string;
  visuals: string;
}
