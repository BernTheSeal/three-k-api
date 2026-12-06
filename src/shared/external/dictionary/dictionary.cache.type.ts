export type SetInput = {
  key: string;
  value: Array<{
    pos: string;
    senses: Array<{
      definition: string;
      examples: string[];
    }>;
  }>;
};

export type GetInput = { key: string };
export type GetOutput = SetInput["value"];
