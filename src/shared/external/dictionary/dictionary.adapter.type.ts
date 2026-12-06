export type GetInput = { word: string };
export type GetOutput = {
  pos: string;
  senses: Array<{
    definition: string;
    examples: string[];
  }>;
};
