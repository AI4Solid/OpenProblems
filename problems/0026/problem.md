# AI4Solid-0026 · Derivation of Continuum Elasticity from Atomistic Models

## Question

Establish the rigorous status of continuum nonlinear elasticity with respect to atomistic models: is it possible to derive continuum elasticity (its stored-energy function, governing equations, function space, and dynamics) from discrete atomistic descriptions?

## Physical setting and assumptions

Atomistic descriptions range from full quantum many-body theory to density-functional theory, Thomas–Fermi theory, and empirical interatomic potentials (for crystalline solids and cross-linked polymers). Let $N$ atoms interact in a bounded domain $\Omega \subset \mathbb{R}^3$ (or $\mathbb{R}^2$), with atomic positions $x_1, \dots, x_N$ and discrete energy $E_N(x_1, \dots, x_N)$ scaled appropriately as $N \to \infty$ (atomic spacing $\varepsilon \to 0$).

## Mathematical formulation

Two main static strategies exist for crystals:
1. **Cauchy–Born ansatz:** Assume atoms lie on a periodic reference lattice deformed smoothly by $y$, and pass to the scaling limit of $E_N$ to obtain a bulk energy
$$
I(y) = \int_\Omega W(Dy)\,dx
$$
(plus possible surface corrections).
2. **True discrete minimizers:** Study the $\Gamma$-limit or thermodynamic limit of true minimizers (or statistical ensembles) of $E_N$ under prescribed boundary conditions, determining both the limiting functional (which may be a bulk energy or an $\mathrm{SBV}$ fracture energy) and the appropriate continuum function space.

## Boundary conditions and admissible solutions

Prescribed macroscopic boundary displacements (e.g., linear data $y(x) = Ax$ on $\partial\Omega$), periodic conditions, or finite-temperature statistical ensembles (with or without constraints deterring dislocations).

## Target and scope

1. Solve the foundational *crystal problem* (why low-temperature ground states of many atoms are spatially periodic) and develop a statistical mechanics of crystal stability and instabilities.
2. Determine when the Cauchy–Born rule holds or fails for true minimizers of realistic many-body and quantum atomistic models (noting that pair potentials force Cauchy relations $c_{ijkl} = c_{ikjl}$, which fail in real crystals).
3. Deliver both the limiting continuum functional *and* the appropriate function space (critical because of the Lavrentiev phenomenon).
4. Extend atomistic-to-continuum derivations to non-global minimizers, dynamic theories of elasticity, thin structures (films, rods, tubes), and concurrent discrete–continuum coupling methods (e.g., the quasicontinuum method).

This problem is related to `AI4Solid-0010` (*Crystallization from Atomistic Energy Minimization*), which focuses specifically on the unconstrained ground-state crystallization conjecture. Problem 15 in Ball (2002) is a broader multiscale research programme encompassing Cauchy–Born, statistical mechanics, fracture/$\mathrm{SBV}$ limits, dynamics, and quasicontinuum matching.

## Relation to existing work and open status

Ball (2002) cites Blanc–Le Bris–Lions (2001) (Cauchy–Born limit for two-body and Thomas–Fermi models), Friesecke–Theil (2002, preprint) (validity and failure of Cauchy–Born in a 2D mass-spring lattice), Penrose (2002) (2D rotatable-disk statistical ensemble), Braides–Gelli / Foccardi–Gelli ($\Gamma$-limits yielding $\mathrm{SBV}$ fracture functionals), Friesecke–James (2000) (thin films/nanotubes), and Tadmor–Ortiz–Phillips (1996) (quasicontinuum).

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.

## Related problem

[AI4Solid-0010 · Crystallization from Atomistic Energy Minimization](../0010/index.html)
