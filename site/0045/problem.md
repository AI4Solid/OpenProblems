# AI4Solid-0045 · Optimal Crack History for Shielding in an Annulus

## Question

Does a path with one change of slope maximize leading crack-tip shielding?

## Mathematical formulation and target

Use log-radius $0<x<3$ and periodic angle. For real Lipschitz $p$ vanishing on $[0,1]$ and at $3$, with $|p'|\le1$, the crack follows $y=p(x)$ from $\delta$ to $3$, where $0<\delta<1$. Let $C_\delta(p)$ minimize the integral of $|\nabla v|^2$ on the cylinder over $H^1$ potentials equal to one on the inner rim and zero on the outer rim and crack. For unit screw mismatch define
$$
G_\delta(p)=e^{-\delta}\partial_\delta(1/(2C_\delta(p))),\quad
B(p)=\lim_{\delta\downarrow0}\log(1/\delta)\left(1-\frac{G_\delta(p)}{G_\delta(0)}\right).
$$
Test $B(p)\le B(P)$ for $P(x)=\max(0,\min(x-1,3-x))$. A turn here means a change in direction, not a full winding.

## Source and scope

Indexed as **PC-90397** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90397), referencing `arXiv:2502.16508`, `arXiv:1501.01815`, and `arXiv:2205.08107`.

[Full source statement · PC-90397](https://openrsi.foundation/openrsi-physics/commons/p/PC-090397/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
