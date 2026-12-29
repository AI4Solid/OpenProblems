# AI4Solid-0006 · Global Well-Posedness of Nonlinear Elastodynamics

## Question

Which admissibility conditions select a unique evolution of a hyperelastic body after smooth motion breaks down?

## Periodic benchmark

Use unit reference density and no forcing on $\mathbb T^3$. Write $F=\bar F+\nabla u$ for a constant average gradient and periodic displacement, and $v=\partial_tu$. For smooth polyconvex $W$ on positive determinants study
$$
\partial_t F=\nabla v,\qquad
\partial_t v=\operatorname{Div} DW(F).
$$
Prescribe smooth compatible initial fields of finite energy with positive determinant. Require the gradient constraint and positive determinant almost everywhere at later times.

## Admissibility and continuation

Seek distributional solutions with integrable stress and nonincreasing total energy
$$
E(t)=\int_{\mathbb T^3}\left(\tfrac12 |v|^2+W(F)\right)\,dX .
$$
Specify a constitutive class and a selection rule, for example a fixed vanishing-viscosity approximation. Prove global existence, uniqueness and continuous dependence in a stated topology, or exhibit a breakdown of that selection rule. Distinguish uniqueness of a limit from uniqueness of all energy-admissible weak solutions.

## Scope

Weak–strong uniqueness controls agreement while a classical solution exists. The registered measure-valued result does not select a unique post-shock continuation.

## Ball (2002) · Problem 12

Prove the global existence and uniqueness of solutions to initial–boundary value problems for properly formulated three-dimensional dynamic theories of nonlinear elasticity (including isothermal elastodynamics, full thermoelasticity, and frame-indifferent thermoviscoelasticity).

The periodic benchmark above addresses one part of this programme. Specify the solution class and admissibility criterion separately for each material model.
