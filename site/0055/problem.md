# AI4Solid-0055 · Outer-Scale Uniqueness for Near-Optimal Radial Pad Loads

## Question

Do all near-optimal contact loads have the same rescaled outer distribution?

## Mathematical formulation and target

Represent an axisymmetric pad load of unit total mass by a probability law $P$ of radius in $[0,R]$. At unit spin and translation speed $s$, average the sliding speed over angle:
$$
A(s,r)=\frac1{2\pi}\int_0^{2\pi}\sqrt{s^2+r^2-2sr\cos\theta}\,d\theta,\quad
E(P)=\sup_{s\ge0}\left|\frac{\int A(s,r)\,dP(r)}{\sqrt{1+s^2}}-1\right|.
$$
Write $E_R$ for its minimum. If $E(P_R)-E_R=o(R^{-3})$, must $R^3\int\psi(r/R)\,dP_R(r)$ converge to a family-independent value for every continuous test on $[0,1]$ vanishing near zero? This concerns outer-scale asymptotics, not uniqueness of a finite-radius optimizer.

## Source and scope

Indexed as **PC-91043** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-91043), citing `arXiv:physics/0210024`, `arXiv:2612.26550`, `doi.org/10.1016/0043-1648(91)90104-3`, and `arXiv:2308.01123`.

[Full source statement · PC-91043](https://openrsi.foundation/openrsi-physics/commons/p/PC-091043/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
