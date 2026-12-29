# AI4Solid-0051 · Finite-Time Extinction of a Fixed-End String Under Dry Friction

## Question

Let $L > 0$. Consider a taut string of length $L$ with both ends fixed, unit wave speed, zero external forcing, and uniform dry (Coulomb) friction. Given arbitrary initial data with bounded slope and bounded velocity, must the string stop completely in finite time?

## Physical setting and assumptions

Small transverse vibrations $u(x,t)$ of a uniform elastic string on $(0,L)$ experience a set-valued dry friction force $-\operatorname{Sgn}(u_t)$ (the maximal monotone graph taking value $+1$ for $u_t > 0$, $-1$ for $u_t < 0$, and the interval $[-1,1]$ when $u_t = 0$). Unlike linear viscous damping, dry friction can arrest motion identically in finite time—leaving the string trapped in a static equilibrium profile satisfying $|u_{xx}| \le 1$—or potentially permit persistent asymptotic decay without finite-time stopping.

## Mathematical formulation

Study the hyperbolic differential inclusion
$$
u_{tt} - u_{xx} + \operatorname{Sgn}(u_t) \ni 0 \qquad \text{on } (0,L) \times (0,\infty),
$$
with fixed Dirichlet boundary conditions $u(0,t) = u(L,t) = 0$ and initial conditions
$$
u(\cdot, 0) = u_0 \in W^{1,\infty}(0,L) \cap H_0^1(0,L), \qquad u_t(\cdot, 0) = u_1 \in L^\infty(0,L).
$$

## Boundary conditions and admissible solutions

Strong/semigroup solutions in the sense of maximal monotone operator theory with fixed endpoints $u(0,t) = u(L,t) = 0$.

## Target and scope

Prove that for every admissible pair $(u_0, u_1) \in (W^{1,\infty}\cap H_0^1) \times L^\infty$, there exists a finite time $T < \infty$ such that $u_t(\cdot, t) \equiv 0$ for all $t \ge T$, or construct a counterexample exhibiting motion that fails to extinguish in finite time. This is the open question posed by Alain Haraux.

Use a measurable friction selection in the distributional equation with $\operatorname{Sgn}(0)=[-1,1]$. Extinction means zero velocity in $L^2$ at all subsequent times; the limiting shape need not be flat. Do not impose bounded variation on the data.

## Source and scope

Indexed as **PC-90986** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90986), citing Haraux's remarks and recent papers (`arXiv:2612.22629`, `arXiv:2611.21213`, `doi.org/10.1002/mma.1670030120`).

[Full source statement · PC-90986](https://openrsi.foundation/openrsi-physics/commons/p/PC-090986/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
