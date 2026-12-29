# AI4Solid-0014 · Critical Strain for Creasing of a Neo-Hookean Half-Plane

## Question

At what compressive strain can an incompressible half-plane lower its energy by forming a localized surface crease?

## Energetic threshold

In plane strain let $H=\{X_2<0\}$, with traction-free surface and imposed far-field gradient $F_\lambda=\operatorname{diag}(\lambda,\lambda^{-1})$, $0<\lambda\le1$. Consider localized perturbations $y=F_\lambda X+\varphi$ that preserve area and injectivity in the interior and may move the free surface. Compare finite energy differences for compactly supported perturbations on the closed half-plane:
$$
\Delta E=\frac{\mu}{2}\int_H (|\nabla y|^2-|F_\lambda|^2)\,dX,\qquad \mu>0 .
$$
Determine the critical stretch $\lambda_c$ separating nonnegative energy differences from loss of strong local minimality. Compression is $1-\lambda$. Allow finite changes of gradient even when the displacement is small.

## Bounds reported by Song

$$
0.6474<\lambda_c\le0.76 .
$$
The reported stability range extends through 24% compression and instability starts no later than 35.26%. The 31% stability bound requires a surface without overhang. The exact threshold between the general bounds is not determined by this work.

The main numerical bounds use computer-assisted estimates. The Lean formalization covers the 6% estimate for interior $C^2$ deformations with two classical facts assumed.

## Related problem

[AI4Solid-0058 · Surface Folding in Two and Three Dimensions](../0058/index.html)
