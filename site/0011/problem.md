# AI4Solid-0011 · Thin Shells and Isometric Embeddings

## Question

Which isometric deformations can arise as low-energy limits of elastic shells as thickness vanishes?

## Two linked limits

Let $S$ be a smooth compact oriented midsurface patch with metric $g$ and unit normal $n$. For sufficiently small $h$ let $S_h=\{x+tn(x):x\in S,\ |t|<h/2\}$. Take free edges and a frame-indifferent density comparable to squared distance from $SO(3)$ near rotations, with a global quadratic lower bound. Study
$$
E_h(y_h)=h^{-1}\int_{S_h} W(\nabla y_h)\,dx .
$$
After removing rigid motions compare thickness averages with a limiting immersion $y:S\to\mathbb R^3$ satisfying $(Dy)^T Dy=g$ in local coordinates.

## Questions by curvature and regularity

For metrics of positive, zero or changing Gaussian curvature, identify when $C^{1,\alpha}$ isometries are rigid under specified boundary data and when convex integration yields flexibility. State whether global injectivity is required. Separately, for a chosen $\beta>0$, characterize which isometries admit recovery sequences with $E_h=O(h^\beta)$ and derive the limiting bending or stretching cost. For limits close to rigid motion, specify the rescaling of the displacement.

## Scope

The elliptic-shell matching result addresses a particular curvature class and $2<\beta<4$. Geometric approximation in a weak topology alone does not control the three-dimensional elastic energy at a prescribed rate.

## Related problem

[AI4Solid-0029 · Rigorous Derivation of Rod, Plate, and Shell Models from 3D Elasticity](../0029/index.html)
