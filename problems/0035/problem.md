# AI4Solid-0035 · Interstitial Design for a Square Hertzian Protector

## Question

Which at most 16 of 64 interstitial sites minimize the largest individual wall force up to time 100?

## Mathematical formulation and target

Place a $9\times9$ square array of touching unit spheres against a wall on the right. A unit striker hits the left middle bead at horizontal speed one. All others start at rest. Fill selected elementary squares with centered spheres of radius $\sqrt2-1$. Use mass $r^3$ and planar translation only.

For each initial edge $p\to q$ with fixed unit normal $n$, apply opposite forces with force on $q$ equal to $\sqrt{r_pr_q/(r_p+r_q)}[(u_p-u_q)\cdot n]_+^{3/2}n$. Each rightmost sphere has wall reaction magnitude $2[u_x]_+^{3/2}$. Use Newton’s law without gravity or damping. Divide the peak over individual wall contacts and $0\le t\le100$ by $2(5/8)^{3/5}$ and minimize over subsets.

## Source and scope

Indexed as **PC-90004** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90004), building on experimental and numerical studies of wave redirection in granular crystals with intruders (Szelengowicz / Daraio group and follow-ups below).

[Full source statement · PC-90004](https://openrsi.foundation/openrsi-physics/commons/p/PC-090004/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
