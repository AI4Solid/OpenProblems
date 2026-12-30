# AI4Solid-0056 · Maximum Shear Modulus at Minimum Bulk Modulus

## Question

What is the largest isotropic shear modulus at effective bulk modulus 24/17 for a half-and-half mixture?

## Mathematical formulation and target

In three dimensions mix $(K,\mu)=(1,1)$ and $(2,2)$ equally by volume. Use $E:C E=K(\operatorname{tr}E)^2+2\mu|\operatorname{dev}E|^2$ for symmetric strain. On each periodic cell define the effective quadratic form by minimizing the cell average of $(E+e(v)):C(x)(E+e(v))$ over periodic $H^1$ vector fields with $e(v)=\operatorname{sym}\nabla v$.

Take the closure over all cells and geometries. Require only the limiting effective tensor to be isotropic. At $K_*=24/17$ establish a sharp upper bound on $\mu_*$ and exhibit a realization or sequence approaching it.

## Source and scope

Indexed as **PC-91062** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-91062), citing `arXiv:2008.03394`, `arXiv:2611.29402v3`, `arXiv:2612.35862v1`, and `doi.org/10.1088/0022-3727/21/1/013`.

[Full source statement · PC-91062](https://openrsi.foundation/openrsi-physics/commons/p/PC-091062/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.

## Related problem

This is a special case of [AI4Solid-0060 · Bulk and Shear Moduli of Isotropic Two-Phase Composites](../0060/index.html).
