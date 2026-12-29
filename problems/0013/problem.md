# AI4Solid-0013 · Morrey’s Problem for 3 × 3 Matrices

## Question

Does rank-one convexity imply quasiconvexity on three by three matrices? Can counterexamples satisfy the constraints of isotropic elasticity?

## General matrix problem

For continuous $f:\mathbb R^{3\times3}\to\mathbb R$, assume convexity on every line $A+t\,a\otimes b$. Must $f(A)$ be bounded above by the mean of $f(A+\nabla\varphi)$ for every compactly supported smooth vector field on the unit cube? No material symmetry or orientation constraint is imposed here.

## Šverák’s negative answer and the third column

Šverák’s 1992 construction already works on three by two matrices. To see the three by three consequence, let $g$ be that integrand, $P$ the projection retaining the first two columns, and set $f(A)=g(PA)$. The projection takes a rank-one line to a rank-one line or a point, preserving convexity.

Take a violating planar test $\psi$ at $B=PA$. On the cube use
$$
\varphi_\delta(x)=\eta_\delta(x_3)\psi(x_1,x_2),
$$
where the smooth cutoff is compactly supported in $(0,1)$, lies between zero and one, and equals one on $[\delta,1-\delta]$. The projected gradient is $\eta_\delta\nabla\psi$. The large cutoff derivative appears only in the discarded column. Hence the mean energy converges to the strictly lower planar mean and the violation persists for small $\delta$.

## What the elasticity constraints change

Discarding a column singles out a material direction. The extension does not supply right rotational invariance or enforce volume preservation. Song reports counterexamples within the more restrictive classes below. Earlier records marked v1.0.0 were registered when this page focused on that branch.

## Two elastic subclasses

Take either $G=GL^+(3)$ or $G=SL(3)$. Require $W(RFS)=W(F)$ for $R,S\in SO(3)$, $W\ge0$, with zero set $SO(3)$. Assume convexity on each rank-one segment contained in $G$. On the unit cube $Q$, must
$$
W(F)\le\int_Q W(F+\nabla\varphi)\,dx
$$
hold for every $F\in G$ and smooth compactly supported perturbation with $F+\nabla\varphi\in G$? For the compressible branch require blow-up at collapse and at infinity. For the incompressible branch preserve the determinant exactly.

## Counterexamples reported by Song

The author reports a negative answer in both classes. The first construction starts on all three by three matrices and yields a compressible stored energy. The second uses a volume-preserving competitor affine near the boundary. The two Lean projects correspond to Theorems 1.1 and 1.2.

The [planar Morrey conjecture](../0007/index.html) concerns two by two matrices and remains a separate entry.

## Related result in dimension fourteen

Ali Uyar addresses Cassese’s Conjecture 1, a different restriction of Morrey’s problem. For some $\varepsilon>0$ and each $7<p<7+\varepsilon$, Uyar reports a rank-one convex, $p$-homogeneous integrand on $\mathbb R^{14\times14}$ invariant under independent left and right rotations in $SO(14)$. A zero-boundary test on the unit cube gives
$$
\int_{(0,1)^{14}} f_p(\nabla\varphi)\,dx < f_p(0)=0 .
$$

The base matrix is zero, outside both three-dimensional elastic domains above. Song’s examples test nonzero gradients and do not impose homogeneity. The two constructions answer different questions within the isotropic Morrey family.
