# AI4Solid-0020 · Justification of the Ciarlet–Nečas Model for Smooth Self-Contact

## Question

Justify the Ciarlet–Nečas constrained minimization problem, or an appropriate modification of it, as a mathematically rigorous model of smooth (frictionless) self-contact in nonlinear elastostatics.

## Physical setting and assumptions

Consider a homogeneous hyperelastic body occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ with boundary $\partial\Omega = \partial\Omega_1 \cup \partial\Omega_2 \cup N$, $\mathcal{H}^2(N) = 0$. The stored-energy function $W : M^{3\times 3} \to [0,\infty]$ is frame-indifferent, $C^1$ on $M^{3\times 3}_+$, satisfies $W(A) \to \infty$ as $\det A \to 0^+$, and equals $\infty$ for $\det A \le 0$.

Under large deformations, distinct parts of the free boundary $\partial\Omega_2$ may come into contact without interpenetrating.

## Mathematical formulation

To prevent global interpenetration of matter, Ciarlet & Nečas (1985) proposed minimizing the elastic energy
$$
I(y) = \int_\Omega W(Dy(x))\,dx
$$
subject to the global non-interpenetration constraint
$$
\int_\Omega \det Dy(x)\,dx \le \operatorname{volume}(y(\Omega)).
$$
Under suitable polyconvexity and coercivity assumptions (weakened by Qi, 1988), a global minimizer exists and is injective almost everywhere in $\Omega$.

## Boundary conditions and admissible solutions

Prescribe $y|_{\partial\Omega_1} = \bar y$ in the sense of trace, with no external traction on $\partial\Omega_2$ (or prescribed dead loads on non-contacting parts), over the subset of $\mathcal{A} = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : I(y) < \infty,\; y|_{\partial\Omega_1} = \bar y\}$ satisfying the Ciarlet–Nečas inequality.

## Target and scope

1. Construct admissible variations in a neighbourhood of a self-contact region of a minimizer—without assuming *a priori* regularity of $y(\partial\Omega_2)$—to prove that, in a suitable weak sense, the tangential components of the normal stress vector vanish on the contacting boundary (frictionless contact), and that the normal component is non-positive (compressive).
2. A more ambitious target is to establish regularity properties of the deformed free boundary $y(\partial\Omega_2)$ in both the self-contacting and non-self-contacting regions.

The core obstacle is that two contacting parts of $\partial\Omega_2$ may in principle be wildly deformed and interlocked in a complex configuration, making naive boundary variations violate the global injectivity constraint.

## Relation to existing work and open status

Ciarlet & Nečas (1985) proved that tangential stress components vanish under the assumption of sufficient regularity of the free boundary $y(\partial\Omega_2)$. Related formulations were proposed by Pantz (2001) and Giaquinta–Modica–Souček (1994). Ball (2002) lists rigorous justification without assumed regularity as open.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
