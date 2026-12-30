# AI4Solid-0064 · Bulk and Shear Moduli of Isotropic Polycrystals in Three Dimensions

## Question

A polycrystal consists of grains of one elastic crystal in different orientations. Which pairs $(K_*,\mu_*)$ can an isotropic polycrystal have in three dimensions?

## Mathematical formulation

Let $C_0$ be a positive definite elasticity tensor on symmetric $3\times3$ strains. For a rotation $R$ let $R\cdot C_0$ be the tensor of the rotated crystal, so that $E:(R\cdot C_0)E=(R^TER):C_0(R^TER)$. In a periodic cell put $C(x)=R(x)\cdot C_0$ with a measurable field of rotations $R(x)\in SO(3)$. Then the effective tensor $C_*$ is defined by
$$
E:C_*E=\inf_{v\in H^1_{\rm per}}\Big\langle (E+e(v)):C(x)(E+e(v))\Big\rangle,\qquad e(v)=\operatorname{sym}\nabla v ,
$$
where the brackets denote the cell average.

Let $G(C_0)$ be the closure of these tensors over all cells and rotation fields. Let $P(C_0)$ be the set of pairs $(K_*,\mu_*)$ for which the isotropic tensor
$$
E:C_*E=K_*(\operatorname{tr}E)^2+2\mu_*\,|\operatorname{dev}E|^2,\qquad \operatorname{dev}E=E-\tfrac13(\operatorname{tr}E)I
$$
belongs to $G(C_0)$.

## Target and scope

Determine $P(C_0)$ for every crystal $C_0$, or first for one symmetry class such as cubic crystals. Give sharp bounds on $\mu_*$ at each admissible $K_*$ and polycrystals that approach them.

No assumption on the statistics of the grain orientations is allowed beyond isotropy of the effective tensor. All grain shapes and arrangements are admitted.

## Relation to existing work and open status

Hill (1952) bounded both moduli by the Voigt and Reuss averages. Avellaneda and Milton (1989) showed that the bounds on $K_*$ are optimal. The tighter shear bounds of Hashin and Shtrikman (1962) use additional assumptions on the grain orientations, which Milton (2021) notes need not hold. In the plane, Avellaneda and coauthors (1996) determined the attainable pairs for orthotropic crystals, and Kang (2026) claims the result for every planar crystal. Bogdan (2026) lists the three-dimensional question as open. A closely related formulation, proposed by Xiaotian Li, is listed in Physics Commons as [PC-91524](https://openrsi.foundation/openrsi-physics/commons/p/PC-091524/).

The formulation is by AI4Solid. Milton states the question more briefly, and the choices made here are marked as ours. Later records are author claims and have not been verified by this registry.

## Related problem

[AI4Solid-0060 · Bulk and Shear Moduli of Isotropic Two-Phase Composites](../0060/index.html)
