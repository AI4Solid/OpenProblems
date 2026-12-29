# AI4Solid-0022 · Existence of Non-Global Local Minimizers and Non-Minimizing Weak Equilibria

## Question

Devise general methods for proving the existence of local minimizers of the nonlinear elastic energy that are not global minimizers, and of other (non-minimizing) weak solutions of the equilibrium equations.

## Physical setting and assumptions

Consider a homogeneous hyperelastic body occupying a bounded Lipschitz domain $\Omega \subset \mathbb{R}^3$ with boundary $\partial\Omega = \partial\Omega_1 \cup \partial\Omega_2 \cup N$, $\mathcal{H}^2(N) = 0$. The stored-energy function $W : M^{3\times 3} \to [0,\infty]$ is frame-indifferent, $C^1$ on $M^{3\times 3}_+$, diverges as $\det A \to 0^+$, and equals $\infty$ for $\det A \le 0$.

## Mathematical formulation

For the total elastic energy
$$
I(y) = \int_\Omega W(Dy(x))\,dx, \qquad \mathcal{A} = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : I(y) < \infty,\; y|_{\partial\Omega_1} = \bar y\},
$$
a deformation $y \in \mathcal{A}$ is a *$W^{1,p}$ local minimizer* ($1 \le p \le \infty$) if there exists $\varepsilon > 0$ such that $I(z) \ge I(y)$ for all $z \in \mathcal{A}$ with $\|z - y\|_{W^{1,p}} \le \varepsilon$ (similarly for $L^q$ local minimizers).

The direct method yields global minimizers, which cannot detect metastable states (strict local but not global minimizers) or saddle-type equilibrium solutions.

## Boundary conditions and admissible solutions

Mixed displacement–traction boundary conditions ($y|_{\partial\Omega_1} = \bar y$ and zero or prescribed traction on $\partial\Omega_2$), including pure displacement ($\partial\Omega_2 = \emptyset$) and dead-load traction problems.

## Target and scope

Develop general variational or topological tools capable of establishing:
1. Existence of local, non-global minimizers in realistic 3D elasticity problems (e.g., direct minimization inside a weakly closed/open subset $U \subset \mathcal{A}$ with $\inf_{\partial U} I > \inf_U I > \inf_{\mathcal{A}} I$, or higher-dimensional generalizations of the Weierstrass fundamental sufficiency theorem for $W^{1,p}$ / $L^q$ local minimizers).
2. Existence of weak equilibrium solutions that are not local minimizers (e.g., via Morse theory or mountain-pass methods adapted to handle the blow-up condition $W(A) \to \infty$ as $\det A \to 0^+$ and failure of standard Palais–Smale conditions).

## Relation to existing work and open status

Ball (2002) notes that direct-method local minimizers had been constructed using homotopy classes on non-simply-connected domains (Post & Sivaloganathan 1997; Taheri). Specific $L^1$ local (non-global) minimizers for CuAlNi dead-load experiments were obtained via geometric incompatibility (Ball & James; Ball–Chu–James 1995). Non-minimizing equilibria can sometimes be exhibited when a trivial solution fails quasiconvexity at the boundary (Ball & Marsden 1984). For a two-well model problem using mountain-pass techniques, see Zhang (2001).

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
