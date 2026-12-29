# AI4Solid-0003 · T-Stress and Path Stability of Pressurized Cracks

## Question

When a crack is opened by internal pressure, what quantity plays the role of the T-stress in the Cotterell–Rice criterion for the stability of straight Mode I growth? The question arises from a disagreement over the T-stress reported by Abaqus for cracks with loaded faces. The quantity extracted from the straight-crack stress field and the coefficient governing a perturbation of the crack path both need an explicit definition.

## Technical statement

Start with a straight crack in a homogeneous, isotropic, two-dimensional linear elastic solid in plane strain, with symmetric Mode I loading. Let $x$ point along the crack extension, $y$ be normal to the crack, and take tension as positive. Apply a prescribed uniform pressure $p>0$ to both crack faces, with zero shear traction. For the baseline propagation problem, assume the same pressure acts normal to the newly created faces up to the moving tip. Compare this with a case where a fluid lag leaves a finite traction-free segment behind the tip.

Let $T_{xx}^{(0)}$ denote the constant coefficient of the physical stress $\sigma_{xx}$ after removing the $K_I$ singular field. With pressure reaching the tip, the in-plane constant stress tensor of the straight-crack field is $\operatorname{diag}(T_{xx}^{(0)},-p)$. The constant tangential stress in the field shifted by $pI$ is therefore $T_{xx}^{(0)}+p$. For the fully pressurized benchmark, this shift makes the face tractions zero on any orientation, provided the outer boundary data are transformed consistently.

Derive the first-order change of $K_{II}$ for a small perturbation of the advancing crack path, including the traction on the perturbed faces, and impose local symmetry ($K_{II}=0$) at the advancing tip. Determine whether the sign governing growth or decay of the perturbation is that of $T_{xx}^{(0)}$, $T_{xx}^{(0)}+p$, or a quantity involving additional pressure or geometry terms. State the assumptions under which any single-coefficient criterion applies.

## Benchmark requirements

Relate the two reporting conventions to the actual path perturbation problem. A resolution should recover the original Cotterell–Rice result as $p\to0$, show explicitly what changes if pressure stops short of the advancing tip, and check the prediction in a benchmark where the two reported coefficients have opposite signs. The pressurized edge crack used by Wang and Dempsey provides a starting point for that comparison.

