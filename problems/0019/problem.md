# AI4Solid-0019 · Uniform Positivity of the Jacobian Determinant for Energy Minimizers

## Question

Prove or disprove that, under reasonable growth conditions on the stored-energy function $W$ (with $W(A) \to \infty$ as $\det A \to 0^+$), global or suitably defined local minimizers $y^*$ of the elastic energy have Jacobian determinant uniformly bounded away from zero almost everywhere.

## Physical setting and assumptions

Consider a homogeneous hyperelastic body in a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ with boundary $\partial\Omega = \partial\Omega_1 \cup \partial\Omega_2 \cup N$, $\mathcal{H}^2(N) = 0$. The frame-indifferent stored-energy function $W : M^{3\times 3} \to [0,\infty]$ is $C^1$ on $M^{3\times 3}_+$, satisfies $W(A) \to \infty$ as $\det A \to 0^+$, and equals $\infty$ for $\det A \le 0$.

## Mathematical formulation

Minimize
$$
I(y) = \int_\Omega W(Dy(x))\,dx
$$
over $\mathcal{A} = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : I(y) < \infty,\; y|_{\partial\Omega_1} = \bar y\}$. Any $y^* \in \mathcal{A}$ automatically satisfies $\det Dy^*(x) > 0$ for a.e. $x \in \Omega$. The stronger uniform positivity condition (equation (2.19) in Ball 2002) asks whether there exists $\varepsilon > 0$ such that
$$
\det Dy^*(x) \ge \varepsilon \qquad \text{for a.e. } x \in \Omega.
$$

## Boundary conditions and admissible solutions

Prescribe $y|_{\partial\Omega_1} = \bar y$ in the sense of trace (with $\bar y$ compatible with finite energy and, if needed for boundary uniformity, strictly positive Jacobian behavior) and zero applied traction on $\partial\Omega_2$. Consider global minimizers or $W^{1,p}$ local minimizers ($1 \le p \le \infty$).

## Target and scope

Prove that under reasonable constitutive and growth hypotheses on $W$ (for example, polyconvexity, coercivity, and polynomial blow-up as $\det A \to 0^+$), a global or local minimizer $y^*$ satisfies $\operatorname{ess\,inf}_{x \in \Omega} \det Dy^*(x) \ge \varepsilon > 0$ (or locally on compact subsets $\Omega' \Subset \Omega$), or construct a counterexample where $I(y^*) < \infty$ yet $\operatorname{ess\,inf} \det Dy^* = 0$.

Note the significance: if $y^* \in W^{1,\infty}(\Omega; \mathbb{R}^3)$ and $\det Dy^* \ge \varepsilon > 0$ a.e., then the weak Euler–Lagrange equation (Problem 5) follows immediately by dominated convergence on the difference quotient.

## Relation to existing work and open status

Ball (2002) observes that finite energy alone does not enforce uniform positivity: for $\Omega = B(0,1)$, the smooth map $y(x) = |x|^2 x$ satisfies $I(y) < \infty$ and $\det Dy > 0$ a.e. for $W(A) = -\log\det A + g(A)$ while $\det Dy(0) = 0$. For $W(A) = g(A) + h(\det A)$ with polynomial blow-up of $h$, Bauman–Owen–Phillips (1991) prove that any $C^{1,\beta}$ solution of the energy-momentum equation satisfies $\det Dy \ge \varepsilon > 0$.

Goel reports a counterexample involving a knotted dent. Check the domain, boundary data and growth assumptions before inferring a conclusion for this formulation.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.

## Related work

The [knotted dent example](../0005/index.html#AI4Solid-0005-R005) concerns the Euler–Lagrange equation. Its relevance here is the role of the determinant bound.
