# AI4Solid-0029 · Rigorous Derivation of Rod, Plate, and Shell Models from 3D Elasticity

## Question

Give a rigorous derivation of lower-dimensional models of rods, plates, and shells from three-dimensional nonlinear elasticity, proving that their solutions accurately approximate appropriate 3D solutions for small thickness $h > 0$.

## Physical setting and assumptions

Consider slender three-dimensional elastic bodies parametrized by a small thickness parameter $h > 0$:
- **Rod:** $\Omega_h = \{r(s) + Q(s)(0, x') : s \in (0,L),\; x' \in hD\}$, where $r : (0,L) \to \mathbb{R}^3$ is a smooth embedded arc-length-parametrized curve, $D \subset \mathbb{R}^2$ is a bounded cross-section containing $0$, and $Q : (0,L) \to \mathrm{SO}(3)$ has $Q(s)e_1 = r'(s)$.
- **Shell:** $\Omega_h = \{r(s_1, s_2) + \tau n(s_1, s_2) : (s_1, s_2) \in S,\; |\tau| \le h\}$, where $S \subset \mathbb{R}^2$ is a bounded domain and $r : S \to \mathbb{R}^3$ is a smooth embedded oriented surface with unit normal $n$.
- **Plate (flat shell):** $\Omega_h = S \times (-h, h)$.

The body has a frame-indifferent stored-energy function $W : M^{3\times 3} \to [0,\infty]$ with total elastic energy
$$
I^h(y) = \int_{\Omega_h} W(Dy(x))\,dx.
$$

## Mathematical formulation

As $h \to 0$ (with appropriate scaling of energy and external loads—e.g., $I^h \sim h$ for membrane plates vs. $I^h \sim h^3$ for bending plates), compare the 3D equilibrium/evolution solution sets against limiting 1D rod theories (with variables $(s,t)$) or 2D plate/shell theories (with variables $(s_1, s_2, t)$). For instance, Friesecke–James–Müller (2002) derive the nonlinear bending plate functional
$$
\frac{1}{24} \int_S Q_2(\mathrm{II})\,ds_1 ds_2,
$$
where $\mathrm{II}$ is the second fundamental form and $Q_2(A) = \min_{a \in \mathbb{R}^3} D^2 W(\mathbf{1})(A + a\otimes e_3 + e_3\otimes a,\, A + a\otimes e_3 + e_3\otimes a)$.

## Boundary conditions and admissible solutions

General mixed displacement–traction boundary conditions (including clamped ends of rods, prescribed resultant loads/moments, and combined membrane–bending plate/shell boundary conditions), in both elastostatics and elastodynamics.

## Target and scope

1. Show that solution sets of 3D boundary-value problems (and, ideally, initial–boundary value problems in dynamics) converge as $h \to 0$ to those of the corresponding rod, plate, or shell theory, with rigorous error estimates.
2. Make the convergence and estimates uniform with respect to load parameters so that 3D buckling correlates rigorously with lower-dimensional buckling.
3. Resolve boundary-layer behaviour as $h \to 0$ (e.g., at rod ends in connection with Saint-Venant's principle) and derive unified theories for general boundary conditions mixing membrane and bending regimes (as well as higher-order director theories).

This problem is related to `AI4Solid-0011` (*Thin Shells and Isometric Embeddings*), which focuses on low-energy isometric deformations of thin shells. Problem 18 in Ball (2002) is broader, covering rods, plates, shells, statics and dynamics, boundary layers, error estimates, and buckling correlation.

## Relation to existing work and open status

Ball (2002) surveys: Mielke (1988, 1990) on Saint-Venant's problem for rods via centre manifolds; Monneau on St. Venant–Kirchhoff plates under periodic BCs; $\Gamma$-convergence derivations of strings (Acerbi–Buttazzo–Percivale 1991), membranes (Le Dret–Raoult 1995–2000; Ben Belgacem 1997; Braides–Fonseca–Francfort 2000), martensitic thin films (Bhattacharya–James 1999; Shu 2000), and nonlinear bending plates (Friesecke–James–Müller 2002, cited as to appear); and John (1965, 1971) on interior shell estimates.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.

## Related problem

[AI4Solid-0011 · Thin Shells and Isometric Embeddings](../0011/index.html)
