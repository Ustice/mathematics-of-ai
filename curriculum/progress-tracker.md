# Progress Tracker

This tracker records progress through the learning program. Source transcripts and exercise images are supporting artifacts; lesson completion is represented by a Lesson Page and, when exercises exist, an Exercise Artifact Module.

## Milestones

Milestones are evidence gates, not lesson-order instructions. A milestone should be marked complete only when the repo contains enough lesson, exercise, implementation, or paper-reading artifacts to support it.

| Capability | Evidence gate |
| --- | --- |
| Linear Algebra | PCA from first principles. |
| Statistical Modeling | Likelihood, MAP, predictive distributions, and regularized objectives. |
| Optimization | Gradient descent, SGD, momentum, optimizer behavior, and training loops. |
| Neural Networks | Small neural network from scratch. |
| Information Theory | Entropy, cross entropy, KL divergence, and mutual information in objectives. |
| Transformers | Attention and a minimal transformer block. |
| Paper Reading | Classic transformer reproduction, followed by an independent recent-paper critique. |

- [ ] M1: Implement PCA and logistic regression.
- [ ] M2: Build a small neural network from scratch.
- [ ] M3: Implement reverse-mode automatic differentiation.
- [ ] M4: Implement multi-head attention.
- [ ] M5: Read and reproduce results from a classic transformer paper.
- [ ] M6: Read a recent ML paper and evaluate it independently.

## Phase I — Foundations

### Linear Algebra for ML

- [x] Vectors and vector spaces.
- [x] Bases and change of basis.
- [x] Linear maps as transformations.
- [x] Matrix multiplication.
- [x] Determinants.
- [x] Inverse matrices.
- [x] Eigenvalues and eigenvectors.
- [x] Projections.
- [x] Least squares.
- [x] SVD.
- [x] PCA.
- [x] Covariance geometry.
- [x] Matrix calculus notation introduced and reviewed through Lesson 38.

### Probability and Statistics

- [x] Random variables.
- [x] Expectation.
- [x] Variance and covariance.
- [x] Gaussian distributions.
- [x] Multivariate Gaussian.
- [x] Likelihood.
- [x] MLE.
- [x] MAP.
- [x] Bayesian estimation.
- [x] Predictive distributions.

### Optimization

- [x] Gradients introduced and reviewed in Lesson 35.
- [x] Jacobians introduced and reviewed in Lesson 36.
- [x] Chain rule for computation graphs introduced and reviewed in Lesson 37, including Practice 37.1.
- [x] Matrix calculus notation introduced and reviewed in Lesson 38.
- [x] Taylor series and local approximation introduced and reviewed in Lesson 39.
- [x] Hessians.
- [x] Convexity.
- [x] Constrained optimization.
- [x] Gradient descent.
- [x] SGD.
- [x] Momentum.
- [x] Adam.
- [x] Learning rate schedules.
- [x] Regularization.

### Neural Networks

- [x] Perceptrons and linear layers introduced and reviewed through Lesson 40.
- [ ] Activation functions introduced in the Lesson 41 page; exercises pending.
- [ ] Multilayer networks.
- [ ] Training a small neural network from scratch.

### Information Theory

- [ ] Entropy.
- [ ] Cross entropy.
- [ ] KL divergence.
- [ ] Mutual information.
- [ ] Coding and compression intuition.

## Phase II — Mathematical Maturity

### Real Analysis for ML

- [ ] Limits.
- [ ] Convergence.
- [ ] Continuity.
- [ ] Compactness.
- [ ] Normed spaces.

### Functional Analysis and Kernels

- [ ] Hilbert spaces.
- [ ] Operators.
- [ ] Spectral theorem intuition.
- [ ] RKHS.
- [ ] Kernel methods.

### Learning Theory

- [ ] PAC learning.
- [ ] VC dimension.
- [ ] Generalization.
- [ ] Bias and variance.
- [ ] Concentration inequalities.

## Phase III — Modern ML Mathematics

### Representation Theory

- [ ] Symmetry.
- [ ] Group actions.
- [ ] Equivariance.
- [ ] Applications to equivariant neural networks.

### Differential Geometry

- [ ] Manifolds.
- [ ] Tangent spaces.
- [ ] Information geometry.
- [ ] Geometric deep learning.

### Spectral Graph Theory

- [ ] Graph Laplacians.
- [ ] Eigenvectors of graphs.
- [ ] Message passing.
- [ ] Graph neural networks.

### Optimal Transport

- [ ] Wasserstein distance.
- [ ] Transport plans.
- [ ] Generative modeling connections.

### Category Theory in ML

- [ ] Compositionality.
- [ ] Differentiable programming.
- [ ] Lenses and optics.
- [ ] Categorical probability.

## Phase IV — Research Reading

- [ ] Read a classic paper and identify its mathematical assumptions.
- [ ] Reproduce a core mathematical argument from a paper.
- [ ] Implement a selected idea from a paper.
- [ ] Critique a recent paper independently.

## Existing Source Material

The following lesson transcripts exist under [../lessons/transcripts](../lessons/transcripts/) and now have corresponding MDX lesson pages under [../src/content/lessons](../src/content/lessons/). Transcripts remain preserved source material.

- [x] Lesson 1: Vectors - Lesson Page available.
- [x] Lesson 2: Matrices as Linear Transformations - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 3: Matrix Multiplication and Composition - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 4: Determinants - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 5: Inverse Matrices - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 6: Eigenvectors and Eigenvalues - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 7: Change of Basis - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 8: Projection - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 9: Least Squares - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 10: Singular Value Decomposition - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 11: Principal Component Analysis - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 12: Covariance - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 13: Probability as Linear Algebra - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 14: Covariance Geometry - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 15: Multivariate Gaussian - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 16: Maximum Likelihood Estimation - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 17: Loss Functions - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 18: MAP Estimation - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 19: Bayesian Estimation Introduction - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 20: Bayesian Estimation Update - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 21: Bayesian Predictive Distributions - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 22: Model Complexity - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 23: Regularization - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 24: Early Stopping - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 25: Dropout - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 26: Gradient Descent - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 27: Stochastic Gradient Descent - Lesson Page and Exercise Artifact Module available.
- [x] Lesson 28: Momentum - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 29: Adam - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 30: Learning Rate Schedules - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 31: Hessians and Curvature - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 32: Convexity - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 33: Constrained Optimization - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 34: Partial Derivatives - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 35: Gradients - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 36: Jacobians - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 37: Chain Rule for Computation Graphs - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 38: Matrix Calculus Notation - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 39: Taylor Series and Local Approximation - Lesson Page and reviewed Exercise Artifact Module available.
- [x] Lesson 40: Perceptrons and Linear Layers - Lesson Page and reviewed Exercise Artifact Module available.
- [ ] Lesson 41: Activation Functions - Lesson Page available; exercises pending.
