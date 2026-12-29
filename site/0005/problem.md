# AI4Solid-0005 · Equilibrium and Regularity in Nonlinear Elasticity

## Question

When does an orientation-preserving energy minimizer satisfy force balance, and how regular must it be?

## Variational setting

On a smooth bounded reference body $D\subset\mathbb R^3$ prescribe smooth orientation-preserving boundary data with a finite-energy extension. Minimize
$$
I[y]=\int_D W(\nabla y)\,dX
$$
over $W^{1,p}$ maps with that trace and $\det\nabla y>0$ almost everywhere. Take $p>3$, no body forces, and a frame-indifferent polyconvex density smooth on positive determinants, infinite otherwise. Assume coercivity of order $p$ and divergence as the determinant approaches zero from above.

## Two targets

For a finite-energy minimizer, identify growth and distortion hypotheses that ensure $DW(\nabla y)$ is locally integrable and
$$
\int_D DW(\nabla y):\nabla\varphi\,dX=0
\quad(\varphi\in C_c^\infty(D;\mathbb R^3)).
$$
Independently, under quantitative ellipticity away from collapse, determine whether an interior singular set can occur and bound its dimension. The issue is gradient regularity, since $p>3$ already gives continuity of the map.

## Scope

A variation $y+t\varphi$ can violate orientation even at small amplitude. Stationarity under changes of spatial coordinates therefore needs a separate argument before it yields the displayed identity. Bevan studies a planar energy under a positive-twist hypothesis; this does not imply three-dimensional gradient regularity.

## Ball (2002) · Problem 3

When is the global energy minimizer $y^*$ guaranteed by Ball's existence theorem (Theorem 2.1 of Ball 2002) $C^\infty$ smooth in $\Omega$ and up to the boundary (away from $\partial\Omega_1 \cap \partial\Omega_2$)?

Separate interior regularity from boundary regularity away from the junction of boundary conditions. Identify the extra hypotheses on the energy, domain and data needed in each case.

## Ball (2002) · Problem 5

Prove or disprove that, under reasonable growth conditions on the stored-energy function $W$ (including the barrier $W(A) \to \infty$ as $\det A \to 0^+$), global or suitably defined local minimizers of the elastic energy satisfy the weak form of the Euler–Lagrange (equilibrium) equation.

In particular, determine when the first Piola stress is integrable and when differentiation under admissible variations is justified.
