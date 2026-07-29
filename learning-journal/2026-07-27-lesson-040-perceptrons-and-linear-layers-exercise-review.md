# Lesson 40 - Perceptrons and Linear Layers Exercise Review

## What Clicked

- The roles of inputs, weights, biases, and pre-activation scores are conceptually clear.
- Decision-boundary geometry is secure: weights determine the normal direction and bias translates the boundary without changing its orientation.
- Scalar-unit chain-rule derivatives and the collapse of consecutive affine layers were reconstructed correctly.
- The TypeScript backward-pass pseudocode uses the correct computational operations: transpose-weight multiplication, an outer product for weight gradients, and direct propagation for bias gradients.

## What Was Confusing

- The supplied vector in the concrete layer computation was left symbolic instead of being substituted, so the requested numerical output was not produced.
- The geometric labels for the two test points were reversed even though their score signs were computed correctly.
- A ReLU in the negative region still receives inputs; the practical problem is that its zero local derivative blocks parameter updates and can leave the unit permanently inactive.

## Notation Issues

- Under the course's column-gradient convention, the input gradient is \(W^T\nabla_zL\), not \(\nabla_zL\,W^T\).
- The weight gradient is \(\nabla_zL\,x^T\), and its shape matches \(W\): \(m\times n\).
- Preserve the original input name when collapsing affine layers so the final combined map does not accidentally refer to an intermediate activation.

## Concepts To Reinforce

- Re-derive the three linear-layer gradients by matching the differential to the vector and Frobenius inner-product conventions.
- Treat dimension checks as independent failure conditions; a bias mismatch or any ragged or wrong-width weight row must fail.
- Use finite differences for every input, weight, and bias coordinate rather than relying only on formula inspection.

## Connections Made

- The correct backward-pass code shows that the computational structure is stronger than the handwritten matrix notation currently suggests.
- Shape checking is the shared invariant connecting the differential derivation, the implementation, and numerical gradient tests.

## Next Actions

- Complete one concrete forward calculation with the supplied input.
- Repair the linear-layer differential derivation with shapes on every factor.
- Add and run exhaustive finite-difference checks for the TypeScript layer.
