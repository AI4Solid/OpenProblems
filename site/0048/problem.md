# AI4Solid-0048 · The Universal Modulus Jump in a Triangular Dislocation Gas

## Question

Does the dimensionless renormalized modulus approach 16π on the solid side for sufficiently large core energy?

## Mathematical formulation and target

On a unit triangular lattice torus of side $L$, assign each site zero or a nearest-neighbor Burgers vector, with zero total charge. Let $\hat b$ be the unnormalized discrete transform. Average $(I-qq^\top/|q|^2)/|q|^2$ over shortest representatives $q$ of each nonzero Fourier class to define $M(k)$. With torus area $A$ take Gibbs weights proportional to $\exp(-\beta H)$ for
$$
H=\frac K{2A}\sum_{k\ne0}\hat b(k)^*M(k)\hat b(k)+E_c\sum_x|b(x)|^2.
$$
Use $\chi_L(k)=\beta K\,\mathbb E|k^\perp\cdot\hat b(k)|^2/(A|k|^4)$ at small nonzero modes. Form lower and upper envelopes of $K(1-\chi_L)$ by first taking infinite volume near each fixed nonzero wave vector, shrinking its neighborhood, then approaching zero. Denote them by $K_R^\pm$. Define $\beta_m$ as the infimum of inverse temperatures above which the lower envelope stays positive.

For every $K>0$ and all sufficiently large $E_c$, prove or refute finiteness of $\beta_m$ and $\lim_{\beta\downarrow\beta_m}\beta K_R^\pm=16\pi$ for both envelopes. The normalization includes inverse temperature.

## Source and scope


