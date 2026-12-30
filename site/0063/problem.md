# AI4Solid-0063 · Compression and Shear Bounds for Composites at Finite Strain

## Question

Which bounds couple the resistance of a composite to compression and to shear when the deformations are not infinitesimal?

## Mathematical formulation

Let $d\in\{2,3\}$. Take two hyperelastic phases with stored energies $W_1,W_2\ge0$ that are frame-indifferent and isotropic, vanish at $F=I$, and tend to infinity as $\det F\to0^+$. A periodic layout $\chi$ of unit period with fraction $f$ of phase 1 gives an energy density $W_\chi(x,F)$. Its effective energy admits patterns that are larger than one cell:
$$
\overline W_\chi(F)=\inf_{k\in\mathbb N}\ \inf_{\varphi\ \text{periodic on }(0,k)^d}\ \frac1{k^d}\int_{(0,k)^d}W_\chi(x,F+\nabla\varphi)\,dx .
$$
For a volume ratio $J>0$ and a shear $\gamma$ define
$$
\Phi_\chi(J)=\overline W_\chi\big(J^{1/d}I\big),\qquad
\Psi_\chi(J,\gamma)=\overline W_\chi\big(J^{1/d}(I+\gamma\,e_1\otimes e_2)\big).
$$
This choice of energies and of the two test deformations is ours. Milton asks for bounds of this kind without fixing a model.

## Target and scope

1. For given $W_1,W_2$ and $f$, find sharp inequalities between $\Phi_\chi(J)$ and $\Psi_\chi(J,\gamma)$ that hold for every layout $\chi$ with isotropic effective energy. Give layouts that approach equality.
2. Decide whether a composite can have little resistance to a finite compression and still keep a shear stiffness comparable to that of its phases. This is the finite-strain version of [AI4Solid-0062](../0062/index.html).
3. Check that the bounds reduce to bounds on $(K_*,\mu_*)$ for small strains.

State whether voids, self-contact and loss of injectivity are allowed. An estimate for one family of layouts is not a bound for all layouts.

## Relation to existing work and open status

Ogden (1978) derived bounds for nonlinear elastic composites from extremum principles. Müller (1987) justified the effective energy with patterns over many cells and showed that one cell may not suffice. Ponte Castañeda (2002) developed second-order estimates, which are approximations and in general not bounds. Bogdan (2026) reports one sharp bound for two constructed pairs of phases and states that the general question stays open.

The formulation is by AI4Solid. Milton states the question more briefly, and the choices made here are marked as ours. Later records are author claims and have not been verified by this registry.
