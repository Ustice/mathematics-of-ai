# Notation

This reference is the canonical compact notation guide for the course. Lessons should still define symbols locally when formulas are introduced, and overloaded recurring symbols should be tracked in [symbol-table.md](symbol-table.md).

## Linear Algebra

| Symbol | Name | Meaning |
|---|---|---|
| \(x\) | vector | A point, input, or feature vector depending on context |
| \(A\) | matrix | A linear map or table of coefficients |
| \(A^T\) | transpose of A | Matrix with rows and columns swapped |
| \(A^{-1}\) | inverse of A | Matrix that undoes A when it exists |
| \(\det(A)\) | determinant of A | Signed area or volume scaling factor of a square matrix |
| \(v\) | vector | A generic vector, often used for directions or eigenvectors |
| \(x \cdot y\) | dot product | Alignment measure between two vectors |
| \(\lVert x \rVert\) | norm of x | Length or magnitude of a vector |
| \(\operatorname{proj}_u(v)\) | projection of v onto u | Closest point to v on the line spanned by u |
| \(e\) | residual | Difference between an observation and its projection or prediction |
| \(Q\) | orthogonal matrix | Matrix whose columns form an orthonormal basis |
| \(\lambda\) | eigenvalue | A scalar that stretches an eigenvector under a linear map |
| \(\sigma\) | singular value | A nonnegative scaling factor in an SVD |
| \(U\Sigma V^T\) | SVD | Singular value decomposition of a matrix |

## Probability

| Symbol | Name | Meaning |
|---|---|---|
| \(X\) | random variable | A quantity whose value is uncertain |
| \(E[X]\) | expected value of X | The average value of a random variable under its distribution |
| \(Var(X)\) | variance of X | Expected squared deviation from the mean |
| \(Cov(X, Y)\) | covariance of X and Y | A measure of how two random variables vary together |
| \(\tilde{X}\) | centered X | Mean-zero version of X, usually \(X - E[X]\) |
| \(\rho(X, Y)\) | correlation | Normalized covariance, analogous to cosine similarity |
| \(D\) | observed data | Fixed evidence after observations are collected |
| \(p(x)\) | probability density or mass | The probability rule evaluated at x, depending on context |
| \(P(D \mid \theta)\) | likelihood | Data score when theta is treated as the varying candidate parameter |
| \(P(\theta)\) | prior | Belief or parameter preference before the current data |
| \(P(\theta \mid D)\) | posterior | Belief about theta after conditioning on observed data |
| \(P(x_{\text{next}} \mid D)\) | posterior predictive | Prediction after averaging over posterior uncertainty |

## Optimization

| Symbol | Name | Meaning |
|---|---|---|
| \(\theta\) | parameters | Values adjusted by learning or inference |
| \(\theta_t\) | parameters at step t | Current parameter value during an iterative optimizer |
| \(L(\theta)\) | loss function | A function measuring model error or objective badness |
| \(\ell(\theta)\) | log-likelihood | Log of the likelihood, often optimized instead of the raw likelihood |
| \(\nabla L(\theta)\) | gradient of the loss | Direction of steepest increase of the loss with respect to parameters |
| \(H_L(\theta)\) | Hessian of the loss | Matrix of second partial derivatives describing local curvature |
| \(v^T H_L(\theta)v\) | directional quadratic form | Curvature along direction \(v\) when \(v\) is a unit vector; otherwise scaled by \(\lVert v\rVert^2\) |
| \(\eta\) | learning rate | Step size used by an optimizer |
| \(\Delta \theta\) | parameter update | Change applied to parameters during one optimization step |
| \(g_t\) | gradient estimate at step t | Mini-batch gradient used by stochastic optimizers |
| \(m_t\) | Adam first moment estimate | Running average of recent gradients |
| \(v_t\) | optimizer state at step t | Momentum velocity in Lesson 28; Adam second moment estimate in Lesson 29 |
| \(\beta\) | exponential memory coefficient | Retention factor for momentum-style optimizer state |
| \(\beta_1\) | Adam first-moment decay | Retention factor for Adam's running gradient average |
| \(\beta_2\) | Adam second-moment decay | Retention factor for Adam's running squared-gradient average |
| \(\hat{m}_t\) | bias-corrected first moment | Adam first moment after zero-initialization correction |
| \(\hat{v}_t\) | bias-corrected second moment | Adam second moment after zero-initialization correction |
| \(\epsilon\) | numerical stability constant | Small positive value added to Adam's denominator |
| \(\lambda\) | regularization strength | Penalty weight in a regularized objective |
| \(L_{\text{train}}(e)\) | training loss at epoch e | Loss measured on the training set during early stopping |
| \(L_{\text{val}}(e)\) | validation loss at epoch e | Loss measured on held-out validation data |
| \(p\) | keep probability | Probability of keeping a unit active during dropout |
| \(C\) | feasible set | Set of parameter values satisfying every constraint in a constrained optimization problem |
| \(g(x)=0\) | equality constraint | Restriction that must hold exactly |
| \(h(x)\le 0\) | inequality constraint | Restriction that permits one side of a boundary |
| \(\mathcal{L}(x,\lambda,\mu)\) | Lagrangian | Objective combined with multiplier-weighted constraint terms |
| \(\lambda\) | equality-constraint multiplier | Scale balancing an equality-constraint gradient against the objective gradient |
| \(\mu\) | inequality-constraint multiplier | Nonnegative scale associated with an inequality constraint |
| \(\frac{\partial f}{\partial x_i}\) | partial derivative | Local sensitivity of a scalar function to coordinate \(x_i\) while the other coordinates are held fixed |
| \(df\) | total differential | First-order change assembled from partial derivatives and coordinate changes |
| \(F:\mathbb R^n\to\mathbb R^m\) | vector-valued function | Function with an \(n\)-dimensional input and an \(m\)-dimensional output |
| \(J_F(x)\) | Jacobian | \(m\times n\) output-by-input matrix representing the local derivative of \(F\) at \(x\) |
| \(\Delta y\approx J_F(x)\Delta x\) | Jacobian linear approximation | First-order prediction of vector output change from a small input displacement |
| \(J_{G\circ F}(x)=J_G(F(x))J_F(x)\) | Jacobian chain rule | Local derivative of a composition, ordered so the first function's Jacobian acts first on an input displacement |
| \(\bar v=\frac{\partial L}{\partial v}\) | reverse sensitivity / adjoint | Sensitivity of a final scalar loss \(L\) to an intermediate value \(v\); define locally because bar notation is context-dependent |
| \(df=(\nabla_x f)^Tdx\) | vector differential convention | Pairs a column gradient with a column displacement to produce the first-order scalar change |
| \(df=\operatorname{tr}((\nabla_X f)^TdX)\) | matrix differential convention | Pairs a matrix gradient with a same-shaped matrix displacement through the Frobenius inner product |
| \(\nabla_x(x^TAx)=(A+A^T)x\) | quadratic-form gradient | General gradient for constant \(A\); simplifies to \(2Ax\) when \(A\) is symmetric |
| \(h=x-a\) | Taylor displacement | Offset from the fixed anchor \(a\) to the nearby point \(x\) being approximated |
| \(T_1(a+h;a)=f(a)+\nabla f(a)^Th\) | first-order Taylor model | Local affine approximation built from the value and gradient at \(a\) |
| \(T_2(a+h;a)=f(a)+\nabla f(a)^Th+\frac12h^TH_f(a)h\) | second-order Taylor model | Local quadratic approximation adding curvature from the Hessian at \(a\) |

## Neural Networks

| Symbol | Name | Meaning |
|---|---|---|
| \(z=Wx+b\) | pre-activation | Affine layer output before applying a nonlinear activation |
| \(a=\phi(z)\) | activation | Coordinatewise result of applying activation rule \(\phi\) to \(z\) |
| \(\sigma(z)=\frac{1}{1+e^{-z}}\) | sigmoid | Smooth activation mapping a scalar score into \((0,1)\) |
| \(\operatorname{ReLU}(z)=\max(0,z)\) | rectified linear unit | Activation that preserves positive inputs and maps nonpositive inputs to zero |
| \(\odot\) | Hadamard product | Elementwise multiplication of matching coordinates |
| \(\nabla_zL=\nabla_aL\odot\phi'(z)\) | activation backward rule | Incoming sensitivity multiplied coordinatewise by the activation's local derivative |

## Information Theory

| Symbol | Name | Meaning |
|---|---|---|
| \(H(X)\) | entropy of X | Average uncertainty or information content of a random variable |
| \(H(p, q)\) | cross entropy | Expected code length when q is used to encode data from p |
| \(D_{KL}(p \Vert q)\) | KL divergence | Extra information cost of using q when p is the target distribution |
| \(I(X; Y)\) | mutual information | Amount of information shared between X and Y |

## Learning Theory

| Symbol | Name | Meaning |
|---|---|---|
| \(h\) | hypothesis | A candidate model or function |
| \(\mathcal{H}\) | hypothesis class | A set of candidate models or functions |
| \(R(h)\) | risk | Expected loss of a hypothesis |
| \(\hat{R}(h)\) | empirical risk | Average loss measured on observed data |
