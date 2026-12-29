# AI4Solid-0021 · Uniqueness of Smooth Equilibria for Pure Displacement on a Ball

## Question

Prove or disprove the uniqueness of sufficiently smooth equilibrium solutions to pure displacement boundary-value problems for homogeneous hyperelastic bodies when the stored-energy function $W$ is strictly polyconvex and the reference domain $\Omega$ is homeomorphic to a ball.

## Physical setting and assumptions

Let $\Omega \subset \mathbb{R}^3$ be a bounded domain homeomorphic to the open unit ball $B(0,1)$, occupied by a homogeneous hyperelastic body in its reference configuration. The stored-energy function $W : M^{3\times 3} \to [0,\infty]$ is frame-indifferent, smooth on $M^{3\times 3}_+$, diverges as $\det A \to 0^+$, equals $\infty$ for $\det A \le 0$, and is *strictly polyconvex*:
$$
W(A) = g(A, \operatorname{cof} A, \det A)
$$
for a strictly convex function $g$.

## Mathematical formulation

Consider classical (sufficiently smooth, orientation-preserving, $\det Dy > 0$) solutions $y : \overline{\Omega} \to \mathbb{R}^3$ of the equilibrium system with zero body force:
$$
\operatorname{div} D_A W(Dy) = 0 \quad \text{in } \Omega.
$$
One may also require $y$ to be globally invertible (injective) on $\Omega$ to exclude self-interpenetrating equilibria.

## Boundary conditions and admissible solutions

Prescribe pure displacement (Dirichlet) boundary conditions on the entire boundary ($\partial\Omega_1 = \partial\Omega$, $\partial\Omega_2 = \emptyset$):
$$
y|_{\partial\Omega} = \bar y,
$$
where $\bar y : \partial\Omega \to \mathbb{R}^3$ is a smooth (injective) boundary deformation admitting at least one smooth orientation-preserving extension to $\Omega$.

## Target and scope

Either prove that at most one sufficiently smooth equilibrium solution $y$ satisfies the boundary condition (under specified geometric assumptions on $\Omega$ and/or $\bar y$), or construct an explicit/rigorous counterexample of two distinct smooth equilibria for the same strictly polyconvex $W$, domain $\Omega$ homeomorphic to a ball, and boundary displacement $\bar y$.

Ball (2002) notes that the answer likely depends on both domain geometry and boundary data—for example, severely squeezing a ball into a dumbbell shape may allow multiple smooth equilibria where material is pulled through the narrow neck.

## Relation to existing work and open status

For uniformly small strains (but possibly large rotations), Fritz John (1972) proved uniqueness of smooth equilibria. For linear boundary data $\bar y(x) = Ax$ on a star-shaped domain $\Omega$, Knops & Stuart (1984) proved uniqueness (see also Taheri). For non-simply-connected domains (2D annulus, 3D torus), non-uniqueness was established rigorously by Post & Sivaloganathan (1997), confirming John's heuristic counterexample. For discontinuous equilibria, cavitation already gives non-uniqueness on a ball (Ball 1982).

Two 2026 manuscripts report nonuniqueness results. Compare their smoothness, constitutive assumptions and boundary conditions separately before assigning any resolution status.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
