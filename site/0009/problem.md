# AI4Solid-0009 · Crack Nucleation and Evolution in Brittle Fracture

## Question

Can a continuum fracture model select when a crack nucleates and how its surface evolves under loading?

## Energetic model

Let $D$ be a bounded three-dimensional Lipschitz body with a prescribed displacement history on a boundary portion. For positive fracture toughness $G_c$ and positive definite stiffness $C$, consider
$$
\mathcal E(u,K)=\int_{D\setminus K}\tfrac12 e(u):C e(u)\,dx+G_c\mathcal H^2(K).
$$
Here $e(u)$ is the symmetric strain, $K$ a rectifiable crack containing the displacement jump set up to surface-null sets, and $K(s)\subseteq K(t)$ for $s<t$. Fix an initial crack, possibly empty, and take traction-free crack faces.

## Programme

Specify an incremental selection law. For example, at each time step minimize over compatible displacements and extensions of the old crack. Study joint limits of time step and spatial regularization. Establish surface regularity, energy balance and stability of the predicted initiation load. If limits depend on the approximation, identify the extra selection data.

## Scope

A stationary planar existence theorem does not establish uniqueness of an evolving three-dimensional crack path. The [pressurized-crack question](../0003/index.html) concerns a different loading and a local path criterion.

## Ball (2002) · Problem 11

Clarify the mathematical and physical status of variational fracture models defined on the space $\mathrm{SBV}(\Omega)$ of special functions of bounded variation with respect to classical fracture mechanics and to smooth/Sobolev nonlinear elastostatics.

Compare the jump-set energy with the Griffith criterion and recover the bulk elastic equations away from cracks.
