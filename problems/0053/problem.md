# AI4Solid-0053 · Counting Local Minima in Waiting-Time Recovery

## Question

Can an n-mode Maxwell solid produce more than n strictly optimal local fits to one noiseless two-step stress trace?

## Mathematical formulation and target

Take $n\ge3$ strictly increasing positive rates and positive weights summing to one. With no equilibrium spring, use $G(t)=\sum_i p_i e^{-\lambda_i t}$. The second strain step has one fifth of the first amplitude. For a wait $w$ define the normalized response after the second step and the error at true wait $w_*>0$ by
$$
R_w(t)=\frac{G(w+t)+G(t)/5}{G(w)+1/5},\qquad E(w)=\int_0^\infty|R_w(t)-R_{w_*}(t)|^2\,\frac{dt}{t}.
$$
With all parameters except $w$ fixed, prove or refute the bound of $n$ distinct strict local minima in $(0,\infty)$, counting $w_*$ and excluding endpoints.

## Source and scope

Indexed as **PC-90995** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90995), citing `arXiv:2612.05461`, `arXiv:0911.4015`, `arXiv:2501.02343`, `arXiv:2612.11231`, and `arXiv:2612.26056`.

[Full source statement · PC-90995](https://openrsi.foundation/openrsi-physics/commons/p/PC-090995/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
