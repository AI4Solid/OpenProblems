# AI4Solid-0024 · Qualitative Dynamics of Nonlinear Elasticity and Thermomechanics

## Question

Develop a qualitative theory of long-time dynamics for properly formulated dissipative dynamic theories of nonlinear elasticity (thermoelasticity and thermoviscoelasticity).

## Physical setting and assumptions

Consider a homogeneous continuous body occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ with constant reference density $\rho_R > 0$, conservative body force $b = -\nabla_y h(x,y)$, zero heat supply $r = 0$, prescribed displacement $y(\cdot,t)|_{\partial\Omega_1} = \bar y(\cdot)$, zero traction on $\partial\Omega_2$, and constant boundary temperature $\theta(\cdot,t)|_{\partial\Omega} = \theta_0 > 0$.

## Mathematical formulation

Under the Second Law of Thermodynamics (Clausius–Duhem inequality), the ballistic free energy (equation (3.28) in Ball 2002)
$$
\mathcal{E}(y, y_t, \theta) = \int_\Omega \left(\tfrac{1}{2}\rho_R |y_t|^2 + U - \theta_0 \eta + h(x,y)\right)dx
$$
is a Lyapunov function, nonincreasing along solutions. In the isothermal limit ($\theta \to \theta_0$, $y_t \to 0$), its integrand reduces formally to $W(Dy) + h(x,y)$, where $W(A) = \psi(A, \theta_0)$ is the Helmholtz free energy.

## Boundary conditions and admissible solutions

Fixed displacement on $\partial\Omega_1$, zero traction on $\partial\Omega_2$, constant temperature $\theta_0$ on $\partial\Omega$ (or pure zero-traction boundary conditions where uniformly rotating equilibria arise and entropy maximization applies; see Lin 1990). Assume a global existence theory (cf. Problem 12) defines a semiflow on the phase space of triples $(y, y_t, \theta)$.

## Target and scope

Analyze the asymptotic structure of the resulting dissipative dynamical system:
1. Convergence of dynamic orbits to equilibrium states as $t \to \infty$;
2. Structure of regions of attraction, stable and unstable manifolds of equilibria, and existence of a global attractor;
3. Whether dynamic orbits generically realize suitably defined local minimizing sequences for the ballistic free energy—especially when the free energy fails to attain a minimum (as in models of elastic crystals with fine microstructure; see Section 4.2 of Ball 2002).

## Relation to existing work and open status

For a 1D viscoelastic model of fine microstructure (Ball–Holmes–James–Pego–Swart 1991; Friesecke–McLeod 1996), no dynamic solutions realize global minimizing sequences; it remained unknown whether this is a 1D phenomenon.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
