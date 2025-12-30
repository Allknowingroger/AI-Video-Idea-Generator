
export interface Scene {
  sceneNumber: number;
  visuals: string;
  narration?: string;
}

export interface VideoIdea {
  title: string;
  veoPrompt: string;
  scenes: Scene[];
}
