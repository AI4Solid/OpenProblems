# AI4Solid-0046 · Logarithmic Cost of an Edge Dislocation in a Thin Annulus

## Question

Does a three-dimensional free annulus retain a logarithmic bending penalty after buckling?

## Mathematical formulation and target

Fix $0<\beta<1$, take $\epsilon=h^\beta$ and $M=\{\epsilon<r<1,\ 0<z<h\}$ with $r^2=x^2+y^2$. Use $P=I+\frac{\epsilon}{2\pi}e_1\otimes(-y,x,0)/r^2$. Minimize over single-valued $W^{1,2}(M;\mathbb R^3)$ maps without boundary or injectivity constraints:
$$
m=\inf_f\frac{\int_M\operatorname{dist}^2(DfP^{-1},SO(3))\det P\,dV}{\int_M\det P\,dV}.
$$
Prove $m\ge c_\beta h^2\log(1/\epsilon)$ for all sufficiently small $h$, or find one fixed exponent and a sequence with vanishing normalized ratio. A reduced two-dimensional energy alone does not settle this estimate.

## Source and scope

Indexed as **PC-90416** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90416), citing Kupferman–Maor–Padilla-Garza (`arXiv:2608.23134`) and related thin-sheet defect papers (`arXiv:1709.02728`, `arXiv:2511.18982`, `arXiv:2612.00263`).

[Full source statement · PC-90416](https://openrsi.foundation/openrsi-physics/commons/p/PC-090416/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
