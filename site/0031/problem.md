# AI4Solid-0031 · Scaling Laws and $W²,²$ Isometric Immersion Regularity for Non-Euclidean Plates

## Question

For a thin elastic sheet $\Omega^h = \omega \times (-h/2, h/2)$ endowed with an incompatible target Riemannian metric $G_h$ (modeling differential growth, swelling, or residual strain), determine the sharp energy scaling law as $h \to 0$ and the exact conditions under which finite-energy limiting deformations correspond to $W^{2,2}$ isometric immersions of the mid-surface metric into $\mathbb{R}^3$.

## Physical setting and assumptions

Thin sheets such as plant leaves, hydrogels, and thermally patterned films develop intrinsic curvature that cannot be realized stress-free in $\mathbb{R}^3$ without out-of-plane buckling. Unlike classical Euclidean plates, the 3D stored-energy density vanishes on $\mathrm{SO}(3)A_h$ rather than $\mathrm{SO}(3)$, where $G_h = A_h^T A_h$ is the prescribed incompatible target metric.

## Mathematical formulation

Minimize the normalized 3D incompatible hyperelastic energy
$$
E^h(u) = \frac{1}{h}\int_{\Omega^h} W\!\left(\nabla u(x)\, A_h(x)^{-1}\right) dx
$$
over $u \in W^{1,2}(\Omega^h; \mathbb{R}^3)$, with free boundary conditions. For smooth positive definite $g$ and $G_h=\operatorname{diag}(g,1)$ independent of thickness, the order-$h^2$ bending regime under the elasticity hypotheses of Lewicka and Pakzad yields a material-dependent quadratic bending energy over $W^{2,2}(\omega; \mathbb{R}^3)$ isometric immersions satisfying $(\nabla y)^T \nabla y = g$.

## Boundary conditions and admissible solutions

Traction-free (unconstrained) outer boundary conditions; admissible limiting maps in $W^{2,2}(\omega; \mathbb{R}^3)$ (or lower regularity when Gauss curvature prevents $W^{2,2}$ immersion).

## Target and scope

1. Classify which 2D target metrics $g$ (especially with changing-sign Gauss curvature or singularities) admit $W^{2,2}$ isometric immersions into $\mathbb{R}^3$, and prove the corresponding rigidity vs. flexibility dichotomy (connecting to [AI4Solid-0011](../0011/index.html)).
2. In the absence of such an immersion, determine the asymptotic order of the infimum. Establish whether it is a power law before asking for an exponent. Negative curvature alone is not a global non-immersion criterion.

## Relation to existing work and open status

Efrati, Sharon & Kupferman (2009) introduced the 3D non-Euclidean plate framework; Lewicka & Pakzad (2011) established the rigorous $h^2$-scaling $\Gamma$-limit to $W^{2,2}$ isometric immersions. Sharp scaling laws and regularity for general incompatible metrics remain actively open.
