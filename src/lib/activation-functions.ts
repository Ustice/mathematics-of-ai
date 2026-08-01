export type ActivationKey = 'sigmoid' | 'tanh' | 'relu' | 'leakyRelu';

export type ActivationPoint = Readonly<{
  derivative: number | null;
  output: number;
}>;

export const leakyReluAlpha = 0.1;

const stableSigmoid = (input: number) => {
  if (input >= 0) {
    return 1 / (1 + Math.exp(-input));
  }

  const expInput = Math.exp(input);
  return expInput / (1 + expInput);
};

export const activationPoint = (activation: ActivationKey, input: number): ActivationPoint => {
  if (activation === 'sigmoid') {
    const output = stableSigmoid(input);

    return {
      derivative: output * (1 - output),
      output,
    };
  }

  if (activation === 'tanh') {
    const output = Math.tanh(input);

    return {
      derivative: 1 - output ** 2,
      output,
    };
  }

  if (activation === 'relu') {
    return {
      derivative: input === 0 ? null : input > 0 ? 1 : 0,
      output: Math.max(0, input),
    };
  }

  return {
    derivative: input === 0 ? null : input > 0 ? 1 : leakyReluAlpha,
    output: input >= 0 ? input : leakyReluAlpha * input,
  };
};

export const activationKeys = ['sigmoid', 'tanh', 'relu', 'leakyRelu'] as const satisfies readonly ActivationKey[];
