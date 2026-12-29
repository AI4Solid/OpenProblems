# AI4Solid-0025 · Rigorous Criteria for Dynamic Stability and Instability of Elastic Equilibria

## Question

Develop rigorous criteria for the dynamic stability and instability of equilibrium solutions in three-dimensional nonlinear elasticity, justifying (or identifying the exact limits of) the classical energy criterion.

## Physical setting and assumptions

Consider an isothermal thermoviscoelastic body occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ with constant reference density $\rho_R > 0$, zero body force, frame-indifferent stored-energy function $W(A)$, and frame-indifferent viscous stress $S(Dy, Dy_t)$ obeying
$$
\rho_R y_{tt} - \operatorname{div} D_A W(Dy) - \operatorname{div} S(Dy, Dy_t) = 0.
$$
The corresponding Lyapunov functional is the total energy
$$
E(y, v) = \int_\Omega \left(\tfrac{1}{2}\rho_R |v|^2 + W(Dy)\right)dx,
$$
and let $I(y) = \int_\Omega W(Dy)\,dx$.

## Mathematical formulation

To establish Lyapunov stability of an equilibrium $(y^*, 0)$ in a topology with metric $d$ on deformations, it is not sufficient that $y^*$ be a strict local minimizer ($I(y) > I(y^*)$ for $0 < d(y, y^*) \le \varepsilon$). Standard arguments require that $y^*$ lie in a *potential well*:
$$
\inf_{d(y, y^*) = \varepsilon} I(y) > I(y^*)
$$
for some $\varepsilon > 0$, together with continuity of $I$ and of dynamic orbits in time with respect to $d$.

## Boundary conditions and admissible solutions

Mixed displacement–traction (or pure displacement) boundary conditions $y|_{\partial\Omega_1} = \bar y$, zero traction on $\partial\Omega_2$, with initial data $(y_0, y_1)$ near $(y^*, 0)$ in a phase space where the dynamics is well-posed.

## Target and scope

1. Identify which type of local minimizer ($W^{1,\infty}$, $W^{1,p}$ for $1 \le p < \infty$, $L^q$, etc.) and which constitutive hypotheses (including non-quasiconvex $W$) suffice to prove the potential-well property and hence Lyapunov or asymptotic stability of $y^*$.
2. Establish verifiable criteria justifying *instability* of an equilibrium solution (note that failing to be a local minimizer does not automatically imply dynamic instability!).

## Relation to existing work and open status

Koiter (1976) highlighted the energy criterion as a fundamental open problem. Potential-well arguments for strict $W^{1,p}$ ($1 < p < \infty$) local minimizers were given by Ball & Marsden (1984) (strictly polyconvex $W$) and Evans & Gariepy (1987) / Sychev (1999) (strictly quasiconvex $W$), though proving a given $y^*$ is a strict $W^{1,p}$ local minimizer remains difficult without a higher-dimensional Weierstrass sufficiency theorem. In 3D, Potier-Ferry (1982) proved asymptotic stability in $W^{2,p} \times W^{2,p}$ ($p > 3$) for pure displacement BCs and smooth equilibria with strictly positive second variation. For instability, Friesecke & McLeod (1997) constructed a 1D viscoelastic equilibrium that is dynamically stable yet *not* a local minimizer.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
