# AI4Solid-0038 · Elastic Shakedown Limit of a 3D Circular Hertzian Rolling–Sliding Contact

## Question

**Benchmark synopsis.** The linked source specifies the complete data and assessment rules.

For a homogeneous, isotropic, elastic–perfectly plastic von Mises half-space ($\nu = 0.3$, shear yield strength $k$) subjected to repeated passages of a circular Hertzian contact patch with both normal pressure and tangential traction, determine the sharp elastic shakedown limit $p_0^{\mathrm{sd}}/k$ as a function of friction coefficient $\mu$, especially across the subsurface-to-surface yielding transition.

## Physical setting and assumptions

Take the half-space $\Omega = \{(x,y,z) \in \mathbb{R}^3 : z \ge 0\}$ ($z$ pointing inward) obeying small-strain linear elasticity inside the yield surface and associative perfectly plastic von Mises yielding ($\sqrt{J_2(\mathbf{s})} \le k$, where $\mathbf{s}$ is the deviatoric stress tensor). A rigid sphere traverses the surface in the $x$-direction under full-slip Coulomb friction ($\mathbf{q} = \mu p\,\mathbf{e}_x$ on the circular patch $x^2 + y^2 \le a^2$), producing the classical Hertz normal pressure $p(x,y) = p_0\sqrt{1 - (x^2+y^2)/a^2}$.

## Mathematical formulation

The benchmark defines static admissibility by the existence of a time-independent, self-equilibrated residual stress field $\boldsymbol{\sigma}^r(y,z)$ (independent of $x$ due to translational invariance of rolling) satisfying $\operatorname{div}\boldsymbol{\sigma}^r = \mathbf{0}$ in $\Omega$, $\boldsymbol{\sigma}^r \mathbf{e}_z = \mathbf{0}$ on $z = 0$, and
$$
\sqrt{J_2\!\left(\operatorname{dev}\!\bigl(\boldsymbol{\sigma}^e(x,y,z) + \boldsymbol{\sigma}^r(y,z)\bigr)\right)} \le k \qquad \forall (x,y,z) \in \Omega,
$$
where $\boldsymbol{\sigma}^e$ is the elastic Hertz + tangential traction stress field. The shakedown limit is the supremum of $p_0/k$ admitting such a residual stress field.

## Boundary conditions and admissible solutions

Traction-free residual boundary condition $\sigma^r_{xz} = \sigma^r_{yz} = \sigma^r_{zz} = 0$ on $z = 0$, decaying at infinity ($z \to \infty$), with self-equilibration inside the half-space.

## Target and scope

Compute tight certified lower bounds (via admissible residual stress fields) and upper bounds (via Koiter's kinematic theorem) for the dimensionless shakedown limit $p_0^{\mathrm{sd}}/k$ across the subsurface-to-surface transition regime of friction coefficients $\mu$ (the `H3D-SD` benchmark).

Use $\nu=0.3$ and evaluate $\mu=0.20,0.22$ separately. Require symmetric residual stress in $L^2$ of the transverse half-plane with zero transverse divergence and vanishing normal traction in the weak trace sense. The objective is the static Melan supremum. A sampled grid maximum is not a continuum certificate.

## Source and scope

Indexed as **PC-90024** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90024), continuing classical shakedown analyses (Huber 1904; Hamilton & Goodman 1966; Hills & Ashelby 1983).

[Full source statement · PC-90024](https://openrsi.foundation/openrsi-physics/commons/p/PC-090024/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
