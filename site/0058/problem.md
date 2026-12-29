# AI4Solid-0058 · Surface Folding in Two and Three Dimensions

## Question

Can three-dimensional folding improve the normalized instability threshold of a neo-Hookean free surface?

## Mathematical formulation and target

For $d=2,3$ use $H_d=\{x_d<0\}$ and a smooth injective map $\psi=x+u$ on its closure, smooth across the boundary, with compactly supported displacement and $\det D\psi=1$. Exclude the identity. Put
$$
A_d=\sup_{\psi}\frac{-\int_{H_d}(|\nabla u_d|^2+2\partial_d u_d)\,dx}{\sum_{i<d}\int_{H_d}|\nabla u_i|^2\,dx}.
$$
Apply tangential stretch $\lambda$ in each surface direction and normal stretch $\lambda^{1-d}$ after this map. With no surface energy, expansion of the squared Frobenius norm and integration of the tangential derivatives show that a negative energy difference is attainable exactly when $\lambda^{2d}<A_d$.

Decide whether $A_3=A_2$ or there is a strict gap. The critical stretches have different powers, so comparing them directly changes the question. See AI4Solid-0014 for the planar branch.

## Source and scope

Indexed as **PC-91087** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-91087), citing Zenodo deposit `doi.org/10.5281/zenodo.25632411`, `physics-commons` issue #1698, and `github.com/ssong26/Crease_Bounds`.

[Full source statement · PC-91087](https://openrsi.foundation/openrsi-physics/commons/p/PC-091087/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.

## Related problem

[AI4Solid-0014 · Critical Strain for Creasing of a Neo-Hookean Half-Plane](../0014/index.html)
