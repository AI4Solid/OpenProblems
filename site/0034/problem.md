# AI4Solid-0034 · Elastic Hertz Chain: Optimal Grading of 19 Beads

## Question

Which admissible radii minimize the normalized peak wall force over the entire impact?

## Mathematical formulation and target

Choose $0.135\le r_i\le1$ for $1\le i\le19$ with $\sum r_i\le7.88$. Append these beads after a unit striker $r_0=1$, initially all touching, ending at a wall. Only the striker moves initially, toward the wall at speed one. Use masses $r_i^3$, overlaps $\delta_i=u_{i-1}-u_i$ and $\delta_{20}=u_{19}$. For positive overlap set
$$
F_i=k_i\sqrt{\delta_i}\max(0,\delta_i+A\dot\delta_i),\qquad
k_i=\sqrt{r_{i-1}r_i/(r_{i-1}+r_i)},\quad k_{20}=2\sqrt{r_{19}}.
$$
Use zero force otherwise and $F_0=0$. Integrate $r_i^3\ddot u_i=F_i-F_{i+1}$ until no overlaps remain and $v_0\le\cdots\le v_{19}\le0$. Determine the infimum of $\max_t F_{20}(t)/(2(5/8)^{3/5})$. Use $A=0$.

## Source and scope

Indexed as **PC-851** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-851), rooted in the granular-protector optimization literature (e.g., Porter–Mason–Daraio and subsequent nonlinear dynamics studies below).

[Full source statement · PC-851](https://openrsi.foundation/openrsi-physics/commons/p/PC-000851/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
