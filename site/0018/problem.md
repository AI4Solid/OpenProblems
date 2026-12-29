# AI4Solid-0018 · Lavrentiev Phenomenon Under Continuity-Guaranteeing Growth Conditions

## Question

Can the Lavrentiev phenomenon ($\inf_{\mathcal{A}_p} I < \inf_{\mathcal{A}_q} I$ for $p < q$, or $\inf_{\mathcal{A}_p} I < \inf_{C^1 \cap \mathcal{A}_p} I$) occur in nonlinear elastostatics under growth conditions on the stored-energy function that guarantee every finite-energy deformation is continuous?

## Physical setting and assumptions

Consider a homogeneous hyperelastic body in a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ (or its 2D analogue $\Omega \subset \mathbb{R}^2$), with frame-indifferent stored-energy function $W : M^{3\times 3} \to [0,\infty]$ that is $C^1$ on $M^{3\times 3}_+$, diverges as $\det A \to 0^+$, and equals $\infty$ for $\det A \le 0$.

Impose a coercivity condition forcing continuity of all finite-energy maps: in 3D,
$$
W(A) \ge c_0 |A|^p - c_1 \qquad (c_0 > 0,\; p \ge 3),
$$
since for $p > 3$ Sobolev embedding gives continuity and for $p = 3$ continuity follows from $\det Dy > 0$ a.e. (Vodop’yanov–Gol’dshtein–Reshetnyak, 1979). In 2D the analogous condition is $p > 2$ (or $p = 2$).

## Mathematical formulation

For the total elastic energy
$$
I(y) = \int_\Omega W(Dy(x))\,dx,
$$
define for $1 \le p \le q \le \infty$ the admissible spaces
$$
\mathcal{A}_r = \{y \in W^{1,r}(\Omega; \mathbb{R}^3) : I(y) < \infty,\; y|_{\partial\Omega_1} = \bar y\}
$$
(or with smooth boundary data / Lipschitz test functions). The Lavrentiev phenomenon occurs when
$$
\inf_{y \in \mathcal{A}_p} I(y) < \inf_{y \in \mathcal{A}_q} I(y)
$$
(for example, $q = \infty$ or $C^1$), meaning smooth or higher-regularity approximations cannot reach the true minimum energy.

## Boundary conditions and admissible solutions

Standard mixed displacement–traction boundary conditions $y|_{\partial\Omega_1} = \bar y$ with zero traction on $\partial\Omega_2$ (and pure displacement boundary conditions $\partial\Omega_2 = \emptyset$). Contrast with cavitation (Ball 1982), where $2 \le p < 3$ allows topological discontinuities ($\inf_{\mathcal{A}_1} I < \inf_{\mathcal{A}_3} I$), and with the 2D container-type example of Foss–Hrusa–Mizel (2001/2003).

## Target and scope

Construct an example of the Lavrentiev phenomenon in 2D or 3D nonlinear elastostatics (especially for mixed displacement–traction or pure displacement boundary conditions, or originating from an interior singularity) with a polyconvex stored-energy function satisfying the continuity-guaranteeing growth condition ($p \ge 3$ in 3D, $p > 2$ in 2D), or prove that no such energy gap can occur.

## Relation to existing work and open status

Ball (2002) notes that one-dimensional examples of the Lavrentiev phenomenon with continuous minimizers and unbounded gradients were constructed by Ball & Mizel (1985). In two dimensions, Foss, Hrusa & Mizel produced examples for a homogeneous isotropic polyconvex $W$ with $p > 2$ and $W(A) \to \infty$ as $\det A \to 0^+$ on a disk sector $\Omega_\alpha$ under “container” boundary constraints ($y(\Omega_\alpha) \subset \Omega_\beta$). Whether the phenomenon occurs for mixed displacement–traction boundary conditions (2.1), even in 2D, or from interior singularities remained open in Ball (2002).

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
