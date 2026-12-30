# AI4Solid-0061 · Elasticity Tensors of a Solid with Voids or Rigid Inclusions

## Question

One isotropic elastic solid is combined with voids, or with perfectly rigid inclusions. Which effective elasticity tensors can result when the composite may be anisotropic?

## Mathematical formulation

Let $d\in\{2,3\}$. For a symmetric strain $E$ write $\operatorname{dev}E=E-\tfrac1d(\operatorname{tr}E)I$. An isotropic material with bulk modulus $K$ and shear modulus $\mu$ stores
$$
E:C E=K(\operatorname{tr}E)^2+2\mu\,|\operatorname{dev}E|^2 .
$$

Fix a solid with moduli $K,\mu>0$ and a solid fraction $f\in(0,1)$. In a periodic cell put $C(x)=C$ in the solid and $C(x)=0$ in the voids. Then the effective tensor $C_*$ is defined by
$$
E:C_*E=\inf_{v\in H^1_{\rm per}}\Big\langle (E+e(v)):C(x)(E+e(v))\Big\rangle,\qquad e(v)=\operatorname{sym}\nabla v ,
$$
where the brackets denote the cell average.

Let $G_f^{\rm void}$ be the closure of all tensors $C_*$ over all cells and arrangements with solid fraction $f$. For rigid inclusions admit only fields with $E+e(v)=0$ in the inclusions, and let $G_f^{\rm rigid}$ be the closure of the corresponding compliance tensors $C_*^{-1}$.

## Target and scope

Characterize $G_f^{\rm void}$ and $G_f^{\rm rigid}$ completely for $d=2$ and $d=3$: give a condition on a tensor that can be checked and is both necessary and sufficient, and exhibit microstructures that approach every admissible tensor.

The tensor space has dimension 6 for $d=2$ and 21 for $d=3$. The mixture of two phases with finite moduli is a harder question and is not required here.

## Relation to existing work and open status

Milton and Cherkaev (1995) showed that every positive definite elasticity tensor can be realized when one phase is arbitrarily compliant and the other arbitrarily stiff. Milton, Briane and Harutyunyan (2017) and Milton, Harutyunyan and Briane (2017) obtained partial characterizations for the void and the almost rigid case. Bogdan (2026) claims a complete characterization at every fraction for $d=2$ and $d=3$.

The formulation is by AI4Solid. Milton states the question more briefly, and the choices made here are marked as ours. Later records are author claims and have not been verified by this registry.

## Related problems

- [AI4Solid-0060 · Bulk and Shear Moduli of Isotropic Two-Phase Composites](../0060/index.html)
- [AI4Solid-0062 · Shear Stiffness of Porous Solids with Vanishing Bulk Modulus](../0062/index.html)
