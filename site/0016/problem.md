# AI4Solid-0016 · Existence of Energy Minimizers for Quasiconvex Elastostatics with Blow-Up

## Question

Does the total elastic energy of a three-dimensional hyperelastic body attain a global minimum when the stored-energy function is merely quasiconvex (rather than polyconvex) and diverges as $\det Dy \to 0^+$?

## Physical setting and assumptions

Consider a homogeneous hyperelastic body occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ in its reference configuration, with boundary $\partial\Omega = \partial\Omega_1 \cup \partial\Omega_2 \cup N$, where $\partial\Omega_1, \partial\Omega_2$ are disjoint relatively open subsets of $\partial\Omega$ and $\mathcal{H}^2(N) = 0$. Assume $\mathcal{H}^2(\partial\Omega_1) > 0$ so that the displacement boundary condition rules out trivial rigid motions.

Let $M^{3\times 3}_+ = \{A \in M^{3\times 3} : \det A > 0\}$. The stored-energy function $W : M^{3\times 3} \to [0,\infty]$ is continuous, frame-indifferent ($W(RA) = W(A)$ for all $R \in \mathrm{SO}(3)$), finite and $C^1$ on $M^{3\times 3}_+$, and satisfies the orientation-preservation / non-interpenetration barrier
$$
W(A) \to \infty \quad \text{as } \det A \to 0^+, \qquad W(A) = \infty \quad \text{for } \det A \le 0.
$$

## Mathematical formulation

The total elastic energy of a deformation $y \in W^{1,1}(\Omega; \mathbb{R}^3)$ is
$$
I(y) = \int_\Omega W(Dy(x))\,dx,
$$
where $Dy(x) = (\partial y_i/\partial x_j)$ is the deformation gradient.

A Borel measurable function $f : M^{3\times 3} \to \mathbb{R} \cup \{+\infty\}$ bounded below is *quasiconvex* if for every $A \in M^{3\times 3}$ and every $\varphi \in C_0^\infty(\Omega; \mathbb{R}^3)$,
$$
\int_\Omega f(A + D\varphi(x))\,dx \ge \int_\Omega f(A)\,dx.
$$
By contrast, *polyconvexity* requires $W(A) = g(A, \operatorname{cof} A, \det A)$ for some convex function $g$. Under polyconvexity together with coercivity $W(A) \ge c_0(|A|^2 + |\operatorname{cof} A|^{3/2}) - c_1$, Theorem 2.1 of Ball (2002) guarantees existence of a global minimizer.

## Boundary conditions and admissible solutions

Prescribe a boundary displacement $\bar y : \partial\Omega_1 \to \mathbb{R}^3$ (with zero applied traction on $\partial\Omega_2$ and no body force). The admissible set is
$$
\mathcal{A} = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : I(y) < \infty,\; y|_{\partial\Omega_1} = \bar y\},
$$
assumed nonempty, where the boundary condition is understood in the sense of trace. Any $y \in \mathcal{A}$ satisfies $\det Dy(x) > 0$ for a.e. $x \in \Omega$.

## Target and scope

Prove the existence of a global minimizer $y^* \in \mathcal{A}$ of $I$ (and identify appropriate coercivity/growth hypotheses compatible with $W(A) \to \infty$ as $\det A \to 0^+$) assuming only that $W$ is quasiconvex, or construct a counterexample showing that quasiconvexity and the blow-up condition are insufficient for attainment.

This problem isolates the gap between polyconvexity and quasiconvexity under the singular determinant barrier. Standard existence theorems (Morrey, Acerbi–Fusco) require polynomial upper growth bounds $f(A) \le C_2(|A|^p + 1)$, which contradict $W(A) \to \infty$ as $\det A \to 0^+$. Moreover, it is unknown whether every quasiconvex $W$ satisfying the barrier can be written as the supremum of an increasing sequence of everywhere-finite continuous quasiconvex functions.

## Relation to existing work and open status

Ball (2002) notes that polyconvexity is strictly stronger than quasiconvexity and is not closed under periodic homogenization (Braides, 1994), whereas quasiconvexity is necessary for weak lower semicontinuity and existence under general lower-order perturbations. Šverák (1992) showed rank-one convexity does not imply quasiconvexity for $m \ge 3, n \ge 2$, and Kristensen (1999) proved there is no local characterization of quasiconvexity in those dimensions.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
