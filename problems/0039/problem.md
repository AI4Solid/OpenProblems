# AI4Solid-0039 · Material-Adaptive Design of Certified Complete Elastic Band Gaps

## Question

**Benchmark synopsis.** The linked source specifies the complete data and assessment rules.

Given a pair of isotropic linear elastic constituent solids arranged in a periodic two-phase composite, construct material-adaptive unit-cell geometries with as wide a rigorously certified complete elastic band gap as possible (including both in-plane and/or out-of-plane polarizations as specified).

## Physical setting and assumptions

Consider an unbounded periodic two-phase linearly elastic composite with unit cell $Y$, piecewise-constant mass density $\rho(x) \in \{\rho_1, \rho_2\}$, and isotropic stiffness tensor $\mathbb{C}(x) \in \{\mathbb{C}_1, \mathbb{C}_2\}$ with Lamé moduli $(\lambda_i, \mu_i)$. Time-harmonic elastic waves $\mathbf{u}(x,t) = \operatorname{Re}(\hat{\mathbf{u}}(x) e^{-i\omega t})$ obey the Navier–Cauchy eigenvalue system.

## Mathematical formulation

By Bloch–Floquet decomposition, for each wavevector $\mathbf{k}$ in the first Brillouin zone $\mathcal{B}$, seek eigenpairs $(\omega^2, \mathbf{v})$ with $\mathbf{v} \in H^1_{\mathrm{per}}(Y; \mathbb{R}^d)$ solving
$$
-\operatorname{div}_{\mathbf{k}}\bigl(\mathbb{C}(x) : \varepsilon_{\mathbf{k}}(\mathbf{v})\bigr) = \omega^2 \rho(x)\,\mathbf{v} \quad \text{in } Y,
$$
where $\varepsilon_{\mathbf{k}}(\mathbf{v}) = \operatorname{sym}(\nabla \mathbf{v} + i \mathbf{k} \otimes \mathbf{v})$. A complete band gap $(\omega_-, \omega_+)$ exists between consecutive bands $m$ and $m+1$ if $\sup_{\mathbf{k}\in\mathcal{B}} \omega_m(\mathbf{k}) < \inf_{\mathbf{k}\in\mathcal{B}} \omega_{m+1}(\mathbf{k})$, measured by the relative gap width $2(\omega_+ - \omega_-)/(\omega_+ + \omega_-)$.

## Boundary conditions and admissible solutions

Periodic displacement and traction continuity across phase interfaces and cell boundaries, with quasi-periodic Bloch phase factor $e^{i\mathbf{k}\cdot x}$ across all $\mathbf{k} \in \mathcal{B}$ (not merely along the irreducible Brillouin-zone boundary).

## Target and scope

Design explicit, manufacturable unit-cell topologies adapted to the constituent contrast parameters and provide a mathematically rigorous (certified) lower bound on the complete elastic band-gap width over the entire Brillouin zone. See companion problem `PC-90061` for uniform guarantees across continuous families of material pairs.

Use a periodic conforming tetrahedral partition with rational fractional vertices. Count ordered frequencies with multiplicity including the three zero translations. Certify $\omega_j(k)<a<b\le\omega_{j+1}(k)$ for every Bloch vector, $a>0$. Compare relative widths $2(b-a)/(b+a)$ at the same material pair.

## Source and scope

Indexed as **PC-90051** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90051).

[Full source statement · PC-90051](https://openrsi.foundation/openrsi-physics/commons/p/PC-090051/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
