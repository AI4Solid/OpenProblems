# AI4Solid-0040 · Uniform Certified Elastic Band-Gap Guarantees Over Continuous Material Families

## Question

**Benchmark synopsis.** The linked source specifies the complete data and assessment rules.

For a prescribed continuous parameter family $\mathcal{M}$ of two-solid isotropic linear elastic material pairs $(\rho_1, \lambda_1, \mu_1; \rho_2, \lambda_2, \mu_2)$, construct a periodic unit-cell design rule (fixed or explicitly parametrized over $\mathcal{M}$) and prove a certified positive uniform lower bound on the relative complete elastic band-gap width holding simultaneously for every material pair in $\mathcal{M}$.

## Physical setting and assumptions

Companion to `PC-90051`. Each material pair in $\mathcal{M}$ defines a lossless, periodic, two-phase linear elastic medium with piecewise-constant density and stiffness tensors. Unlike point-by-point optimization, the design rule must remain valid and certified uniformly across an entire continuum of density and stiffness contrasts.

## Mathematical formulation

Let $g(D; m)$ denote the relative complete elastic band-gap width of unit-cell geometry $D$ evaluated on material pair $m \in \mathcal{M}$ across the full Bloch–Floquet spectrum ($\mathbf{k} \in \mathcal{B}$). The goal is to find an admissible design map $m \mapsto D(m)$ maximizing a rigorously certified lower bound
$$
\inf_{m \in \mathcal{M}} g(D(m); m) \ge \gamma > 0.
$$

## Boundary conditions and admissible solutions

Full Bloch–Floquet quasi-periodicity on the unit cell $Y$, with continuity of displacement and normal traction across internal phase interfaces.

## Target and scope

Certify a positive uniform gap-width guarantee $\gamma$ over the continuous family $\mathcal{M}$ using rigorous spectral enclosure / perturbation / interval-arithmetic or analytical arguments (avoiding uncertified finite-mesh sampling).

For benchmark M the independent ranges for $\rho_B/\rho_A,E_B/E_A,\nu_A,\nu_B$ are $[10,14],[75,105],[0.34,0.39],[0.32,0.37]$. The geometry, band index and interval may vary by parameter subregion. Certify a common positive lower bound for relative width $2(b-a)/(b+a)$ over all materials and wave vectors.

## Source and scope

Indexed as **PC-90061** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90061), companion to `PC-90051`.

[Full source statement · PC-90061](https://openrsi.foundation/openrsi-physics/commons/p/PC-090061/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
