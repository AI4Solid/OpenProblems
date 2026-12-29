# AI4Solid-0047 · The $h⁵⁄³$ Lower Bound for Crumpling a Thin Elastic Disk in a Small Ball

## Question

Prove that any deformation confining a thin elastic unit disk $B_1 \subset \mathbb{R}^2$ of thickness $h \ll 1$ inside a three-dimensional ball of sufficiently small fixed radius $R$ requires elastic energy at least $c\,h^{5/3}$ for a constant $c = c(R) > 0$ independent of $h$.

## Physical setting and assumptions

When a thin sheet (such as a piece of paper) is crumpled into a rigid spherical cavity smaller than its own radius, it resists stretching far more strongly than bending. Consequently, elastic energy localizes into networks of nearly isometric facets separated by sharp stretching ridges and point-like developable cones ($d$-cones). The famous Witten–Lobkovsky ridge scaling predicts an energy per ridge scaling as $h^{5/3}$, matching the upper bound obtained from origami-like folded constructions (Conti & Maggi 2008).

## Mathematical formulation

In the geometrically exact Kirchhoff–membrane model for a map $u : B_1 \to \mathbb{R}^3$ in $W^{2,2}(B_1; \mathbb{R}^3)$ (with thickness $h > 0$), consider the normalized energy
$$
E_h(u) = \int_{B_1} \Bigl(\operatorname{dist}^2(\nabla u,\, O(2,3)) + h^2 |\nabla^2 u|^2\Bigr)\,dx,
$$
subject to the confinement constraint $|u(x)| \le R$ for all $x \in B_1$ (for $0<R\le R_0$ with some $R_0\in(0,1/2]$ independent of $h$).

## Boundary conditions and admissible solutions

Admissible maps $u \in W^{2,2}(B_1; \mathbb{R}^3)$ satisfying the pointwise ball-confinement constraint $u(B_1) \subset \overline{B_R(0)} \subset \mathbb{R}^3$, with no additional boundary clamping required.

## Target and scope

Prove the sharp lower bound
$$
\inf_{u \in W^{2,2}(B_1;\mathbb{R}^3),\; u(B_1)\subset \overline{B_R(0)}} E_h(u) \;\ge\; c(R)\,h^{5/3}
$$
for every $0<h\le1$, closing the scaling gap between the known $h^{5/3}$ upper bound and weaker known lower bounds in the confinement problem of Conti and Maggi (2008).

## Source and scope

Indexed as **PC-90690** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90690), citing `arXiv:2612.37296v1`, `arXiv:2612.00263v2`, `arXiv:2405.10097v2`, and `arXiv:2611.27844v1`.

[Full source statement · PC-90690](https://openrsi.foundation/openrsi-physics/commons/p/PC-090690/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
