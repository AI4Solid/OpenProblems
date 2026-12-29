# AI4Solid-0041 · Surface Smoothing and Dislocation Confinement in a Rough Film

## Question

How do worst-case screening and core-confinement thicknesses compare as the period grows?

## Mathematical formulation and target

Set $s_j=64\cdot2^j$, $L=s_J$ and $h(x)=\sum_{j=0}^J2^{j/3}\cos(2\pi x/s_j+\phi_j)$ with independent phases. On the periodic strip of height $m\in\mathbb N$, $m\ge8$, take square-integrable distortion $H$, $e=\operatorname{sym}H$, and periodic zero-mean top displacement $w\in H^1$. Minimize
$$
\int (|e|^2+\tfrac12(\operatorname{tr}e)^2)+\tfrac12\int_0^L|w'|^2\,dx+N
$$
with $He_x=h'e_z$ below and $H_{zx}=w'$ above. The row curl $\partial_x H_{\cdot z}-\partial_z H_{\cdot x}$ is a sum of $N$ uniform unit-mass disks of radius $1/4$ with weights $\pm e_x$. Centers lie at integer heights from 1 to $m-1$, at least one apart in periodic distance, with zero net weight on each level.

Find the least integer heights beyond which every minimizer for every phase choice has respectively RMS top displacement below one and every entire core in the lower half. Determine both orders including logarithms and whether the first is little-oh of the second.

## Source and scope


