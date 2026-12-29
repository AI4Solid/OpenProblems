# AI4Solid-0007 · Morrey’s Conjecture in Two by Two Matrices

## Question

Does rank-one convexity imply quasiconvexity for every continuous real-valued integrand on two by two matrices?

## Precise implication

Let $f:\mathbb R^{2\times 2}\to\mathbb R$ be continuous. Suppose that for every $A$ and all $a,b\in\mathbb R^2$ the function $t\mapsto f(A+t\,a\otimes b)$ is convex. For $Q=(0,1)^2$, prove or disprove
$$
f(A)\le \int_Q f(A+\nabla\varphi(x))\,dx
\quad \text{for all }\varphi\in C_c^\infty(Q;\mathbb R^2).
$$

## What would decide it?

A negative answer requires both a proof of convexity along every rank-one line and a strict violation for an admissible test field. In elasticity this separates tests by simple layers from arbitrary compatible gradient fluctuations. The statement allows all real matrices, without a determinant constraint.

## Scope of the records

Harris, Kirchheim and Lin treat restricted supports of gradient Young measures. Gammer reports a reduction to a polynomial subclass. Neither entry supplies a general planar verdict. [Cassese’s rectangular examples](https://arxiv.org/abs/2608.03488) include a two by three construction, outside the dimensions fixed here.

## A positive result for incompressible isotropic elasticity

Ghiba, Martin and Neff (Theorem 3.2) consider $W:SL(2)\to\mathbb R$ with $W(RFS)=W(F)$ for every pair of proper planar rotations. Rank-one convexity is tested only on segments lying in $SL(2)$. Under these assumptions,
$$
\text{rank-one convexity}\Longrightarrow\text{polyconvexity}
\Longrightarrow\text{quasiconvexity}.
$$
The last implication applies to determinant-preserving tests, equivalently using the extension by $+\infty$ off $SL(2)$. Both the domain and the symmetry assumptions matter. This does not settle the unrestricted two by two problem. Compare the [three-dimensional isotropic counterexamples](../0013/index.html).
