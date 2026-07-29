# Glossary

This is the canonical short glossary for recurring course vocabulary. Keep entries concise and learner-friendly; expanded concept cards belong in [mathematical-vocabulary.md](mathematical-vocabulary.md).

## Terms

**Vector:** A quantity with components. Geometrically, it can represent a point, displacement, feature list, or direction in a vector space.

**Basis:** A set of vectors used as coordinate directions for representing other vectors in a space.

**Linear map:** A function between vector spaces that preserves addition and scalar multiplication.

**Determinant:** The signed area or volume scaling factor of a square linear transformation.

**Inverse matrix:** A matrix that undoes another matrix transformation when such an undoing operation exists.

**Eigenvector:** A nonzero vector whose direction is unchanged by a linear map.

**Eigenvalue:** The scalar factor by which a linear map stretches or flips an eigenvector.

**Orthogonal matrix:** A matrix whose columns form an orthonormal basis, so its transpose is its inverse.

**Projection:** The closest point to a vector on a chosen line or subspace.

**Residual:** The leftover difference after a projection or prediction.

**Least squares:** A method for choosing parameters that minimize squared residual error.

**Singular value decomposition:** A factorization that reads a matrix as an input rotation, axis-wise scaling, and output rotation.

**Singular value:** A nonnegative scaling factor from the singular value decomposition of a matrix.

**Principal component:** A direction of high variance in centered data, usually found from covariance eigenvectors or SVD.

**Covariance:** A measure of how two quantities vary together around their means.

**Correlation:** Covariance normalized by standard deviations, analogous to cosine similarity for centered variables.

**Whitening:** A coordinate transformation that recenters, rotates, and rescales data so covariance becomes close to the identity.

**Precision matrix:** The inverse of a covariance matrix; in Gaussian geometry, it controls covariance-scaled distance.

**Mahalanobis distance:** Distance measured in units of covariance, so directions with larger variance count as less surprising.

**Likelihood:** A score for how well a parameter value explains observed data.

**Maximum likelihood estimation:** Choosing the parameter value that maximizes the likelihood of the observed data.

**Prior:** A probability distribution or preference over parameters before the current data is observed.

**Posterior:** An updated probability distribution after conditioning on observed evidence.

**Evidence:** The normalizing probability of the observed data in Bayes' rule.

**MAP estimation:** Choosing the parameter value with the highest posterior probability or density.

**Posterior predictive distribution:** A prediction for a future observation that averages over the posterior distribution of parameters.

**Model averaging:** Combining predictions from multiple plausible models or parameter values using weights.

**Model capacity:** The flexibility a model has to fit patterns in data.

**Underfitting:** Failing to capture real structure because the model or training process is too limited.

**Overfitting:** Fitting training data details so closely that performance on new data gets worse.

**Regularization:** A constraint or penalty that discourages overly complex models and can improve generalization.

**Weight decay:** L2 regularization expressed as a pressure that shrinks weights toward zero.

**Sparsity:** A pattern where many parameters are exactly or nearly zero.

**Generalization:** A model's ability to perform well on data beyond the examples used for training.

**Validation set:** Held-out data used to tune choices such as early stopping without directly training on it.

**Early stopping:** Stopping training when validation performance stops improving, before the model overfits.

**Patience:** The number of non-improving validation checks tolerated before early stopping triggers.

**Dropout:** A neural-network regularization method that randomly disables units during training.

**Co-adaptation:** A brittle pattern where units rely too heavily on specific other units instead of learning robust features.

**Inverted dropout:** Dropout convention that scales kept activations during training so inference needs no extra scaling.

**Gradient:** A vector of partial derivatives pointing in the direction of steepest local increase of a scalar function.

**Hessian:** A matrix of second partial derivatives that describes how a multivariable function's gradient changes locally.

**Directional curvature:** The quadratic form $v^T H v$ for a unit direction $v$, measuring local curvature along that direction.

**Saddle point:** A stationary point where the function curves upward in some directions and downward in others.

**Convex set:** A set containing the full line segment between every pair of its points.

**Convex function:** A function whose value at a convex combination of inputs is no greater than the same convex combination of endpoint values.

**Feasible set:** The set of all points satisfying every constraint in an optimization problem.

**Lagrangian:** A function combining an objective with multiplier-weighted constraints so their gradient balance can be studied together.

**Lagrange multiplier:** A scalar that balances a constraint gradient against the objective gradient and can measure sensitivity to a constraint boundary.

**Active constraint:** An inequality constraint that holds at equality at the candidate solution.

**Complementary slackness:** The KKT condition requiring an inequality multiplier times its constraint value to equal zero.

**Partial derivative:** The local rate of change of a multivariable function with respect to one input while the other inputs are held fixed.

**Total differential:** A first-order approximation of total output change formed by combining each partial derivative with its corresponding input change.

**Jacobian:** The output-by-input matrix of first partial derivatives that represents a vector-valued function's local linear map.

**Chain rule:** The rule for differentiating a composition by composing its local derivatives in the order forced by their input and output shapes.

**Computation graph:** A directed graph whose nodes store intermediate values and whose edges record which values are inputs to later operations.

**Forward pass:** Evaluation of a computation graph from inputs toward its final output while storing intermediate values needed later.

**Backward pass:** Propagation of a final output's sensitivity backward through local derivatives, adding contributions when several paths reach the same value.

**Numerator layout:** A derivative-array convention that places output coordinates in rows and input coordinates in columns, giving an output-by-input Jacobian.

**Denominator layout:** A derivative-array convention that transposes the output-by-input arrangement; for a scalar function of a column vector, it produces a column-shaped derivative.

**Differential:** The first-order change in a function written in terms of small input displacements; matching its standard form can expose a gradient without memorizing a formula.

**Matrix gradient:** The same-shaped matrix that pairs with a matrix displacement through the Frobenius inner product to produce a scalar differential.

**Frobenius inner product:** The entrywise inner product of two same-shaped matrices, equal to $\operatorname{tr}(A^TB)$.

**Taylor approximation:** A local polynomial model whose coefficients are determined by a function's derivatives at a fixed anchor point.

**Anchor point:** The fixed point where a Taylor model evaluates the function and its derivatives.

**Remainder:** The difference between a function's actual value and the value predicted by a chosen Taylor polynomial.

**First-order approximation:** A local affine model using the function value and gradient at an anchor point.

**Second-order approximation:** A local quadratic model that adds a Hessian-based curvature correction to the first-order model.

**Gradient descent:** An iterative optimization method that moves parameters opposite the gradient to reduce a loss.

**Learning rate:** A positive step-size parameter controlling how far gradient descent moves at each update.

**Loss landscape:** The geometric view of a loss function as assigning height or badness to each parameter choice.

**Convergence:** The process by which an iterative optimizer settles according to some criterion, such as small updates, small gradients, or stable loss.

**Momentum:** An optimization method that keeps a running velocity from recent gradients to smooth noisy updates and preserve persistent downhill directions.

**Adaptive optimizer:** An optimizer that changes effective step sizes separately for different parameters using information from gradient history.

**Adam:** An adaptive optimizer that combines a momentum-like first moment estimate with a squared-gradient second moment estimate.

**First moment estimate:** In Adam, the running average of recent gradients, used as direction memory.

**Second moment estimate:** In Adam, the running average of recent squared gradients, used as per-parameter scale memory.

**Bias correction:** Adam's adjustment for the early shrinkage caused by initializing optimizer moment estimates at zero.

**Pre-activation:** The affine score \(z=Wx+b\) before an activation function is applied.

**Activation function:** A usually nonlinear rule applied to a unit's pre-activation to produce its activation and control local gradient flow.

**Elementwise operation:** An operation applied independently to matching coordinates rather than through matrix multiplication.

**Saturation:** A region where an activation changes very little as its input changes, producing a local derivative near zero.

**Dead ReLU:** A ReLU unit whose pre-activation remains negative for every relevant example, so it outputs zero and receives no gradient-based parameter update through those examples.

**Hadamard product:** Elementwise multiplication of two same-shaped vectors or matrices.
