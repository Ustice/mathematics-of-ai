import { describe, expect, test } from 'bun:test';
import { activationKeys, activationPoint, leakyReluAlpha } from '../src/lib/activation-functions.js';

describe('activation functions widget math', () => {
  test('sigmoid stays between zero and one with its largest derivative at zero', () => {
    const center = activationPoint('sigmoid', 0);
    const left = activationPoint('sigmoid', -4);
    const right = activationPoint('sigmoid', 4);

    expect(center).toEqual({ derivative: 0.25, output: 0.5 });
    expect(left.output).toBeGreaterThan(0);
    expect(right.output).toBeLessThan(1);
    expect(left.derivative).toBeLessThan(center.derivative ?? 0);
    expect(right.derivative).toBeLessThan(center.derivative ?? 0);
  });

  test('tanh is zero-centered and saturates in both tails', () => {
    const center = activationPoint('tanh', 0);
    const left = activationPoint('tanh', -4);
    const right = activationPoint('tanh', 4);

    expect(center).toEqual({ derivative: 1, output: 0 });
    expect(left.output).toBeLessThan(0);
    expect(right.output).toBeGreaterThan(0);
    expect(left.derivative).toBeLessThan(center.derivative ?? 0);
    expect(right.derivative).toBeLessThan(center.derivative ?? 0);
  });

  test('ReLU gates negative inputs and passes positive inputs unchanged', () => {
    expect(activationPoint('relu', -2)).toEqual({ derivative: 0, output: 0 });
    expect(activationPoint('relu', 0)).toEqual({ derivative: null, output: 0 });
    expect(activationPoint('relu', 2)).toEqual({ derivative: 1, output: 2 });
  });

  test('leaky ReLU retains its configured negative-side slope', () => {
    expect(activationPoint('leakyRelu', -2)).toEqual({
      derivative: leakyReluAlpha,
      output: -2 * leakyReluAlpha,
    });
    expect(activationPoint('leakyRelu', 0)).toEqual({ derivative: null, output: 0 });
    expect(activationPoint('leakyRelu', 2)).toEqual({ derivative: 1, output: 2 });
  });

  test('the explorer exposes exactly the activation functions compared in Lesson 41', () => {
    expect(activationKeys).toEqual(['sigmoid', 'tanh', 'relu', 'leakyRelu']);
  });
});
