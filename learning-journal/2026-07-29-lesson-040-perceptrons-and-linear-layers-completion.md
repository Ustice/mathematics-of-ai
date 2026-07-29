# Lesson 40 - Perceptrons and Linear Layers Completion

## What Clicked

- The corrected concrete layer computation produced \(z=(1,1)^T\) with compatible forward shapes.
- Decision-boundary side labels were separated correctly from score sign conventions.
- The linear-layer reverse pass now preserves the course's column-gradient convention: \(W^T\nabla_zL\), \(\nabla_zLx^T\), and \(\nabla_zL\).
- ReLU inactivity was correctly identified as zero local gradient and dead-unit behavior, not a failure to receive inputs.
- Central finite differences were implemented independently for every weight, bias, and input coordinate.

## What Was Confusing

- The first submission had the correct backward operations in pseudocode but inconsistent handwritten matrix order.
- Finite differences initially sounded like part of every training pass rather than an automated verification technique.

## Notation Issues

- A weight displacement and its gradient have shape \(m\times n\); avoid using \(n\times n\) merely because both indices are present.
- Numerical gradient checks should end with executable assertions that each failure collection is empty.

## Concepts To Reinforce

- Keep analytical gradients and their numerical oracle independent.
- Continue using mixed-sign upstream gradients so indexing and transpose bugs are less likely to cancel.

## Connections Made

- Shape checking, reverse-mode derivation, and finite-difference testing are three views of the same linear-layer contract.
- An arbitrary upstream sensitivity defines the scalar probe \(g^Tz\) used to test a vector-valued operation.

## Next Actions

- Study activation functions as nonlinear forward gates and derivative gates in Lesson 41.
