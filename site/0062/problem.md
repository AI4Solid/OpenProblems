# AI4Solid-0062 · Shear Stiffness of Porous Solids with Vanishing Bulk Modulus

## Question

How much of its shear modulus can an elastic solid keep when voids are arranged so that its effective bulk modulus vanishes?

## Mathematical formulation

Let $d\in\{2,3\}$. For a symmetric strain $E$ write $\operatorname{dev}E=E-\tfrac1d(\operatorname{tr}E)I$. An isotropic material with bulk modulus $K$ and shear modulus $\mu$ stores
$$
E:C E=K(\operatorname{tr}E)^2+2\mu\,|\operatorname{dev}E|^2 .
$$

Take one solid with moduli $K,\mu>0$ and voids with $C(x)=0$. The solid fraction is free. For a periodic cell the effective tensor $C_*$ is defined by
$$
E:C_*E=\inf_{v\in H^1_{\rm per}}\Big\langle (E+e(v)):C(x)(E+e(v))\Big\rangle,\qquad e(v)=\operatorname{sym}\nabla v ,
$$
where the brackets denote the cell average. Let $Q$ be the closure of the set of pairs $(K_*,\mu_*)$ over all cells whose effective tensor is isotropic. The elementary bounds are
$$
0\le K_*\le K,\qquad 0\le\mu_*\le\mu .
$$
A small ratio $K_*/\mu_*$ corresponds to a Poisson ratio close to its lower limit. Here the shear modulus must also stay large, which many mechanisms with rotating parts do not provide.

## Target and scope

1. For $c>0$ determine
$$
\sup_{(K_*,\mu_*)\in Q}\,(\mu_*-cK_*).
$$
In particular decide whether the limit pair $(0,\mu)$ belongs to the closure $Q$, for $d=2$ and $d=3$.
2. Find isotropic microstructures that attain or approach the supremum.
3. For $d=2$ and an incompressible solid, determine the supremum of $\mu_*$ among composites with $K_*=0$. Milton's construction gives $4\mu/5$.

All statements concern linear elasticity. Microstructures of this kind may contain thin parts that deform strongly, so the linear result need not describe finite strains. See [AI4Solid-0063](../0063/index.html).

## Relation to existing work and open status

Milton (1992) constructed composites with Poisson ratio close to $-1$. The value $4\mu/5$ in Milton (2021) uses the planar polycrystal results of Avellaneda and coauthors (1996). Chen (2026) reports a planar honeycomb that keeps more than $0.8528\mu$ at zero bulk modulus. Bogdan (2026) claims that the supremum of $\mu_*-cK_*$ equals $\mu$ for every $c>0$ and is not attained, and that the largest planar shear modulus at $K_*=0$ for an incompressible solid is also $\mu$, as a supremum.

The formulation is by AI4Solid. Milton states the question more briefly, and the choices made here are marked as ours. Later records are author claims and have not been verified by this registry.

## Related problems

- [AI4Solid-0060 · Bulk and Shear Moduli of Isotropic Two-Phase Composites](../0060/index.html)
- [AI4Solid-0061 · Elasticity Tensors of a Solid with Voids or Rigid Inclusions](../0061/index.html)
