export type SetInput = {
  key: string;
  value: Record<
    string,
    Array<{
      definition: string;
      examples: string[];
    }>
  >;
};

export type GetInput = { key: string };
export type GetOutput = SetInput["value"];
