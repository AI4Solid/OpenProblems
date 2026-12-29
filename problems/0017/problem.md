# AI4Solid-0017 · Verifying Polyconvexity and Quasiconvexity for Anisotropic Stored-Energy Functions

## Question

Are there practical representation theorems or sufficient/necessary conditions for verifying polyconvexity and quasiconvexity for useful classes of anisotropic nonlinearly elastic stored-energy functions?

## Physical setting and assumptions

Consider a homogeneous hyperelastic solid in three dimensions with stored-energy function $W : M^{3\times 3} \to [0,\infty]$ that is finite and $C^1$ on $M^{3\times 3}_+ = \{A \in M^{3\times 3} : \det A > 0\}$, with $W(A) \to \infty$ as $\det A \to 0^+$ and $W(A) = \infty$ for $\det A \le 0$.

The material is frame-indifferent and has a nontrivial material symmetry (isotropy) group $\mathcal{S} \subsetneq \mathrm{SO}(3)$ (for example, the cubic group $P^{24}$, transverse isotropy, or orthotropy):
$$
W(RA) = W(A) \quad \forall R \in \mathrm{SO}(3), \qquad W(AQ) = W(A) \quad \forall Q \in \mathcal{S}.
$$

## Mathematical formulation

Recall that $W$ is *polyconvex* if there exists a convex function $g : M^{3\times 3} \times M^{3\times 3} \times (0,\infty) \to \mathbb{R}$ such that
$$
W(A) = g(A, \operatorname{cof} A, \det A) \qquad \forall A \in M^{3\times 3}_+.
$$
It is *quasiconvex* if for every $A \in M^{3\times 3}$ and $\varphi \in C_0^\infty(\Omega; \mathbb{R}^3)$,
$$
\int_\Omega W(A + D\varphi(x))\,dx \ge \int_\Omega W(A)\,dx.
$$
In the isotropic case ($\mathcal{S} = \mathrm{SO}(3)$), Ball (1977) established tractable verification theorems using the symmetric singular-value representation
$$
W(A) = \Phi(v_1, v_2, v_3),
$$
where $v_i = v_i(A)$ are the eigenvalues of $(A^T A)^{1/2}$. Unlike the principal-invariant representation $W(A) = h(I_1, I_2, I_3)$, the function $\Phi$ retains the same regularity as $W$ (Ball 1984, Sylvester 1985, Šilhavý 2000) and lends itself directly to checking convexity conditions.

## Boundary conditions and admissible solutions

This is a constitutive characterization problem independent of specific boundary conditions. Any resulting class of polyconvex anisotropic energies should also support coercivity estimates of the form
$$
W(A) \ge c_0(|A|^2 + |\operatorname{cof} A|^{3/2}) - c_1 \qquad (c_0 > 0),
$$
so that existence of global minimizers in $W^{1,1}(\Omega; \mathbb{R}^3)$ follows immediately from Theorem 2.1 of Ball (2002).

## Target and scope

Construct usable representations and verifiable criteria (analogous to the singular-value theorems in the isotropic case) for proving polyconvexity or quasiconvexity of anisotropic stored-energy functions, starting with important symmetry groups such as cubic symmetry. Explain how to combine these convexity conditions with physically realistic stress-free reference states, growth conditions as $\det A \to 0^+$, and linear elasticity moduli.

## Relation to existing work and open status

Ball (2002) notes that standard integrity bases in terms of polynomial invariants (such as those in Green & Adkins 1970) are generally inconvenient for verifying polyconvexity even for cubic symmetry.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
