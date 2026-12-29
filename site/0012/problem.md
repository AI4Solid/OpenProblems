# AI4Solid-0012 · The Elastic Calderón Problem

## Question

Can boundary displacement and traction measurements recover both spatially varying Lamé moduli?

## Full static data

Let $D\subset\mathbb R^3$ be bounded, connected and smooth. For real smooth coefficients on the closure assume $\mu>0$ and $3\lambda+2\mu>0$. Given boundary displacement $f\in H^{1/2}(\partial D;\mathbb R^3)$ solve
$$
\operatorname{div}\sigma(u)=0,\quad u|_{\partial D}=f,
\qquad \sigma(u)=\lambda(\operatorname{div}u)I+2\mu\,\varepsilon(u),
$$
where $\varepsilon(u)$ is the symmetric gradient. With outward unit normal $n$, set $\Lambda_{\lambda,\mu}f=\sigma(u)n|_{\partial D}$ in the weak traction sense. Does equality of these operators imply $\lambda_1=\lambda_2$ and $\mu_1=\mu_2$ throughout $D$?

## Recorded branch

OpenAI reports global uniqueness for this full-data smooth isotropic formulation and provides a Lean scope statement. The publication and its accompanying formalization are grouped in one record.

## Further branches

For a proper open boundary patch $\Gamma$, restrict inputs to smooth displacements supported in $\Gamma$ and compare only tractions on $\Gamma$. Determine which geometric and coefficient hypotheses suffice for uniqueness. Separately, quantify stability under bounded measurement error on a prescribed regularity class. Neither branch follows just from exact full-data uniqueness.
