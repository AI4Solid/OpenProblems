# AI4Solid-0060 · Bulk and Shear Moduli of Isotropic Two-Phase Composites

## Question

Two isotropic elastic phases are mixed in fixed proportions. Which pairs $(K_*,\mu_*)$ can the isotropic composites attain?

## Mathematical formulation

Let $d\in\{2,3\}$. For a symmetric strain $E$ write $\operatorname{dev}E=E-\tfrac1d(\operatorname{tr}E)I$. An isotropic material with bulk modulus $K$ and shear modulus $\mu$ stores
$$
E:C E=K(\operatorname{tr}E)^2+2\mu\,|\operatorname{dev}E|^2 .
$$

Fix two phases $(K_1,\mu_1)$ and $(K_2,\mu_2)$ with positive finite moduli and a volume fraction $f\in(0,1)$ of phase 1. For a periodic arrangement $C(x)$ of the two phases, the effective tensor $C_*$ is defined by
$$
E:C_*E=\inf_{v\in H^1_{\rm per}}\Big\langle (E+e(v)):C(x)(E+e(v))\Big\rangle,\qquad e(v)=\operatorname{sym}\nabla v ,
$$
where the brackets denote the cell average.

Let $G_f$ be the closure of all such tensors over all cells and arrangements with fraction $f$. Define
$$
P_f=\{(K_*,\mu_*):\ \text{the isotropic tensor with moduli }K_*,\mu_*\ \text{belongs to }G_f\}.
$$

## Target and scope

1. Determine $P_f$ in the $(K_*,\mu_*)$ plane for every pair of phases and every $f$, for $d=3$ and for $d=2$.
2. For each boundary point give a microstructure or a sequence of microstructures that approaches it. A bound without a matching construction is a partial result.

Fixing $f$ is our choice, since Milton's statement does not prescribe a fraction. The set for free proportions follows by taking the union over $f$.

## Relation to existing work and open status

Hashin and Shtrikman (1963) bounded each modulus separately. Coupled bounds were given by Cherkaev and Gibiansky (1993) for $d=2$ and by Berryman and Milton (1988) for $d=3$. Milton (2021) calls these the tightest known at that time and expects that they are not optimal. Kern (2026) reports tighter bounds for $d=3$. Bogdan (2026) claims the answer when one phase is void or rigid and leaves two finite phases open.

The formulation is by AI4Solid. Milton states the question more briefly, and the choices made here are marked as ours. Later records are author claims and have not been verified by this registry.

## Related problems

- [AI4Solid-0056 · Maximum Shear Modulus at Minimum Bulk Modulus](../0056/index.html) asks for one boundary point of $P_f$ for one pair of phases.
- [AI4Solid-0061 · Elasticity Tensors of a Solid with Voids or Rigid Inclusions](../0061/index.html) drops isotropy of the composite when one phase is void or rigid.
