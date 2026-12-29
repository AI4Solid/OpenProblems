# AI4Solid-0032 · Homogenization of Elasto-Plasticity Driven by Dislocation Motion

## Question

Formulate and rigorously justify macroscopic continuum laws for the evolution of continuous dislocation fields—and the resulting elasto-plastic deformation of crystalline solids—by homogenizing from discrete moving dislocation lines.

## Physical setting and assumptions

Consider a single crystal occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$. At the microscopic scale, plastic deformation arises from the motion of discrete dislocation lines carrying quantized Burgers vectors $b \in \mathcal{B} = \{\pm b_1, \dots, \pm b_m\}$. At the macroscopic scale, the displacement gradient splits into elastic and plastic distortions, which in the geometrically linear regime reads
$$
\nabla u = e + p,
$$
where the incompatibility $\operatorname{curl} p$ encodes the dislocation density (Kröner tensor). Crucially, the classical Kröner tensor alone loses kinetic information needed to pass from discrete lines to continuous fields; Rindler and Bonicatto retain space-time slip trajectories represented as 2D integral/normal currents $S^b$ in $\mathbb{R}^{1+3}$.

## Mathematical formulation

In the geometrically linear, rate-independent single-crystal benchmark of Rindler and Bonicatto (OWR 37/2024), the geometrically necessary distortion $\beta$ solves
$$
-\operatorname{div}(\mathbb{E}\beta) = 0 \text{ in } \Omega, \qquad \operatorname{curl}\beta = -\operatorname{curl} p \text{ in } \Omega, \qquad n^T \mathbb{E}\beta = 0 \text{ on } \partial\Omega,
$$
leaving the free deformation $\operatorname{fr}[\nabla u - p] := \nabla u - p - \beta$. The total energy functional is
$$
E\bigl(t, u, p, (T^b)_b\bigr) = \frac{1}{2}\int_\Omega |\operatorname{fr}[\nabla u - p]|_{\mathbb{E}}^2\,dx + \frac{1}{2}\sum_{b \in \mathcal{B}} M_{\psi_b}(T^b) - \int_\Omega f(t)\cdot u\,dx,
$$
coupled with the plastic flow formula $p_S(t) = p_0 + \frac{1}{2}\sum_{b\in\mathcal{B}} b \otimes \star p_*(S^b \llcorner (0,t)\times\mathbb{R}^3)$ preserving $\operatorname{curl} p(t) = \alpha(t) = \frac{1}{2}\sum_{b\in\mathcal{B}} b \otimes S^b(t)$.

## Boundary conditions and admissible solutions

Mixed displacement–traction boundary conditions with time-dependent body/surface forcing $f(t)$; plastic distortion $p(t)$ is a bounded Radon measure whose curl is also a Radon measure, and dislocation trajectories are space-time integral/normal currents of bounded variation (no “Flat Mountain” jump singularities).

## Target and scope

Extend the rigorous discrete-to-field homogenization beyond the prototypical geometrically linear, rate-independent, single-crystal setting to encompass:
- Finite (large-strain) multiplicative elasto-plasticity ($F = F_e F_p$);
- Rate-dependent dislocation mobility laws, cross-slip, and dislocation reactions/nucleation;
- Polycrystalline aggregates and work-hardening evolution laws (linking directly to [AI4Solid-0008](../0008/index.html)).

## Relation to existing work and open status

Rindler and Bonicatto (OWR 37/2024, pp. 2151–2154) prove existence of Mielke–Theil energetic solutions to the limit continuum dislocation-field model in the small-strain, rate-independent single-crystal regime using space-time currents. Broader finite-strain and rate-dependent homogenization remains open.
