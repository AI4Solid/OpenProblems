# AI4Solid-0004 · Strong Eshelby Conjecture

## Question

Can a non-ellipsoidal inclusion sustain a uniform interior strain under **one** nonzero uniform eigenstress with exactly two equal principal values? This is the inverse question. The [classical forward problem](../0001/index.html) starts with an ellipsoid and asks for its elastic field.

## Mathematical formulation

Let $\Omega\subset\mathbb R^3$ be a nonempty bounded connected Lipschitz domain in a homogeneous isotropic infinite solid with shear modulus $\mu>0$ and $-1<\nu<1/2$. In principal coordinates prescribe

$$
S=\operatorname{diag}(k_1,k_1,k_3),\qquad k_1\ne k_3.
$$

Let $u$ be a whole-space weak solution with $\nabla u\in L^2(\mathbb R^3)$, where $C$ is the isotropic elasticity tensor and $\varepsilon(u)$ is the symmetric gradient. Use the sign convention

$$
\operatorname{div}\big(C:\varepsilon(u)-S\,\mathbf 1_\Omega\big)=0.
$$

If $\varepsilon(u)$ is constant almost everywhere in $\Omega$, prove that $\Omega$ is an ellipsoid or construct a counterexample. The hypothesis concerns a single loading, not every possible eigenstress.

## Scope of the recorded result

[Song (2026), Theorem 1](https://doi.org/10.5281/zenodo.25554554) reports rigidity for

$$
k_1\ne0,\qquad 2\nu\le k_3/k_1\le 3-4\nu .
$$

The author reports equality up to a null set for bounded connected open inclusions and exact equality for Lipschitz domains. The archive includes a Lean 4 formalization of Theorem 1.

## Outside this result

The uniaxial case $k_1=0$ and ratios outside the stated interval are not covered by this record. This describes the scope of the cited version, without making a claim about all subsequent work.
