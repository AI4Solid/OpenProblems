# AI4Solid-0028 · Attainment vs. Non-Attainment of Minimum Energy in Elastic Crystals

## Question

For Helmholtz free-energy functions $\psi(A, \theta)$ of elastic crystals undergoing phase transformations, determine for which boundary subsets $\partial\Omega_1 \subset \partial\Omega$ and boundary displacements $g : \partial\Omega_1 \to \mathbb{R}^3$ the minimum of the free energy is attained, and for which it is not.

## Physical setting and assumptions

Consider a single crystal occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$, with frame-indifferent, symmetry-invariant Helmholtz free energy $\psi(A, \theta) \ge 0$ normalized so that $\min_A \psi(A, \theta) = 0$, and compact multi-well zero set $K(\theta) = \{A \in M^{3\times 3}_+ : \psi(A, \theta) = 0\}$ as in Problem 16.

## Mathematical formulation

Consider minimizing
$$
I_\theta(y) = \int_\Omega \psi(Dy, \theta)\,dx
$$
over $\mathcal{A} = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : y|_{\partial\Omega_1} = g\}$.

An especially clean special case is the pure linear displacement problem: $\partial\Omega_1 = \partial\Omega$, $g(x) = Ax$ with $A \in K(\theta)^{\mathrm{qc}} \setminus K(\theta)$. Because $\inf_{\mathcal{A}} I_\theta = 0$ for such $A$, attainment is equivalent to the differential inclusion problem: *does there exist $y \in W^{1,1}(\Omega; \mathbb{R}^3)$ satisfying*
$$
Dy(x) \in K(\theta) \quad \text{a.e. in } \Omega, \qquad y|_{\partial\Omega} = Ax?
$$

## Boundary conditions and admissible solutions

Mixed displacement–traction conditions ($y|_{\partial\Omega_1} = g$, optionally with applied loads on $\partial\Omega_2$), and in particular the affine pure-displacement case $y|_{\partial\Omega} = Ax$ with $A \in K(\theta)^{\mathrm{qc}} \setminus K(\theta)$.

## Target and scope

Characterize which boundary data lead to attainment vs. non-attainment of $\min_{\mathcal{A}} I_\theta$, and clarify whether non-attainment is generic or exceptional (testing the Ball–James 1987 hypothesis linking microstructure formation to non-attainment). In the affine case $A \in K(\theta)^{\mathrm{qc}} \setminus K(\theta)$, determine whether exact (“exotic”) convex-integration solutions exist in 3D, and if so, whether they are admissible as $\varepsilon \to 0$ limits of minimizers of the interfacial-energy regularized functional
$$
I_\theta^\varepsilon(y) = \int_\Omega \left[\psi(Dy(x), \theta) + \varepsilon^2 |D^2 y(x)|^2\right]dx.
$$

## Relation to existing work and open status

For the 3D two-well problem $K = \mathrm{SO}(3)U \cup \mathrm{SO}(3)V$ with $U = \operatorname{diag}(\eta_1, \eta_2, \eta_3)$, $V = \operatorname{diag}(\eta_2, \eta_1, \eta_3)$, Ball & Carstensen (1999) proved non-attainment for $A \in K^{\mathrm{qc}} \setminus K$ (using Ball & James 1991). In 2D, however, Müller & Šverák (1996) used Gromov's convex integration to show exact attainment for every $A \in K^{\mathrm{qc}}$ (with further developments by Dacorogna–Marcellini, Müller–Sychev, Sychev, Kirchheim). In 3D with $K(\theta)$, the answer remained open in Ball (2002).

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
