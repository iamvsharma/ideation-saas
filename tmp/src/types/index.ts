export interface Idea {
  idea_name: string;
  problem: string;
  solution: string;
  target_user: string;
  monetization: string;
  market_gap: string;
}

export interface GenerateIdeaResponse {
  ideas: Idea[];
}

export interface User {
  id: string;
  email: string;
}
