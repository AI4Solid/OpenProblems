# AI4Solid-0010 · Crystallization from Atomistic Energy Minimization

## Question

When do unconstrained ground states of interacting atoms develop periodic order in the bulk?

## A concrete model

For $N$ distinct points $x_i\in\mathbb R^3$ at zero temperature, allow free boundaries and no lattice constraint. Choose length and energy units so that the pair potential is minimized at unit distance:
$$
E_N=\sum_{i<j}\left(|x_i-x_j|^{-12}-2|x_i-x_j|^{-6}\right).
$$
Determine the limiting minimum energy per atom and the local structure of minimizing configurations as $N\to\infty$.

## Separate questions

Identify candidate periodic structures and optimize their spacing. Compare face-centered cubic and hexagonal close-packed arrangements with all competitors, including nonperiodic ones. For a fixed observation radius and tolerance, determine whether the fraction of atoms whose neighborhoods fail to match a candidate bulk structure up to rigid motion tends to zero.

Equality of limiting energies alone need not select a unique orientation or rule out grain boundaries. Distinguish bulk crystallization from finite cluster shape.

## Scope

Flatley and Theil treat a class of two- and three-body interactions. Their energy-per-particle conclusion cannot simply be transferred to the pair potential above.

## One-dimensional crystallization in the 1970s

Ventevogel (1978) studied identical particles on a line under several classes of pair interactions, including convex repulsion at prescribed density and potentials of Lennard–Jones type. The assumptions vary with the interaction.

Gardner and Radin (1979) treated the classical 12–6 Lennard–Jones chain. Order the particles as $x_1<\cdots<x_N$ and write $d_i=x_{i+1}-x_i$. They proved uniqueness of the minimizing chain up to the choice of position and convergence to uniform spacing in the infinite-volume bulk. This does not require every finite chain to have identical end and interior spacings.

For the normalization above, an infinite equally spaced chain of spacing $a$ has energy per particle
$$
e(a)=\sum_{j=1}^{\infty}[(ja)^{-12}-2(ja)^{-6}]
=\zeta(12)a^{-12}-2\zeta(6)a^{-6}.
$$
Minimizing within this family gives $a^6=\zeta(12)/\zeta(6)$. Proving that the unconstrained chain actually approaches this family is the crystallization step. In three dimensions there is no analogous linear ordering of neighbors.

## Related problem

[AI4Solid-0026 · Derivation of Continuum Elasticity from Atomistic Models](../0026/index.html)
