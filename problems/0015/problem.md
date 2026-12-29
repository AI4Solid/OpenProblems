# AI4Solid-0015 · Sharp Geometric Rigidity Constants with Fixed Boundary

## Question

What is the optimal squared-gradient rigidity constant when a deformation fixes the boundary?

## From Kohn’s estimates to a sharp constant

**Linear starting point.** For a displacement $w\in W^{1,2}_0$, Korn’s inequality gives
$$
\int_\Omega|\nabla w|^2\,dx\le 2\int_\Omega|\operatorname{sym}\nabla w|^2\,dx .
$$
The factor 2 is sharp for squared norms. Linearizing the distance to rotations at the identity gives the symmetric gradient. Does the same factor survive finite deformation?

**John (1961) and Kohn (1982).** John studied how local strain controls rotation. Robert V. Kohn then established nonlinear integral estimates. With a rigid motion prescribed on the boundary, his Theorem 2.1 controls displacement through a measure of stretching. For bi-Lipschitz maps, Theorem 1.10 also controls a squared gradient error using a strain measure to the first power. Neither statement specifies the best coefficient for the squared-distance inequality below.

**Geometric rigidity (2002–2016).** Friesecke, James and Müller proved control of the gradient by distance to rotations after choosing one rotation for the body. Lewicka and Müller obtained the sharp squared factor 2 on the whole plane. Here the boundary fixes the reference rotation in advance. The optimal coefficient in this setting is a separate question from the free-rotation constant on a bounded domain.

## Fixed-boundary inequality

For bounded open $\Omega\subset\mathbb R^n$, $n\ge2$, take $u-\mathrm{id}\in W^{1,n}_0(\Omega;\mathbb R^n)$ and $\det\nabla u\ge0$ almost everywhere. Determine the least $C_n$ such that
$$
\int_\Omega|\nabla u-I|^2\,dx\le C_n\int_\Omega\operatorname{dist}^2(\nabla u,SO(n))\,dx .
$$
Use the Frobenius norm. Prove optimality by constructing a sequence approaching the bound. Repeat with $\det\nabla u=1$ and $u-\mathrm{id}\in W^{1,2}_0$.

## Sharp constants reported by Song

The author reports $C_n=1+\sqrt{n-1}$, sharp even for smooth orientation-preserving diffeomorphisms equal to the identity near the boundary. For the volume-preserving class the reported constant is
$$
M_n=\sup_{\substack{v_i>0,\ \prod_i v_i=1\\v\ne(1,\ldots,1)}}\frac{\sum_i v_i^2-n}{\sum_i(v_i-1)^2}.
$$
In three dimensions $M_3=(18+3\sqrt3)/11$ while $C_3=1+\sqrt2$. These are squared-norm constants with the identity fixed, distinct from optimizing over a free rotation. Two reported formalizations follow the same mathematical proof.
