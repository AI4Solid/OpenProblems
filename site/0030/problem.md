# AI4Solid-0030 · Transformation-Invariant Elastodynamic Cloaking and Realizable Metamaterial Tensors

## Question

Classical Navier–Cauchy elastodynamics is not form-invariant under general curvilinear coordinate transformations. Which generalized constitutive classes (such as Willis equations coupling stress to velocity and momentum density to strain) can be rigorously realized as homogenized limits of physically admissible microstructures to achieve exact or approximate elastic wave cloaking?

## Physical setting and assumptions

Consider a bounded obstacle embedded inside an infinite linear elastic background medium subjected to incident time-harmonic elastic waves of frequency $\omega$. Under a singular coordinate map collapsing a point (or small region) into a finite cloaked cavity, standard isotropic/anisotropic elasticity transforms into a medium with asymmetric stress–strain response, anisotropic mass density, and stress–velocity / momentum–strain Willis couplings.

## Mathematical formulation

With time dependence $e^{-i\omega t}$ let $v=-i\omega u$ and let $p$ denote momentum density. In the absence of body forces use
$$
\operatorname{div}\sigma=-i\omega p,\quad
\sigma=C:\nabla u+S v,\quad p=T:\nabla u+\rho v .
$$
The constitutive blocks may depend on frequency and on the transformation gauge. Specify reciprocity, passivity and the minor symmetries required in the chosen class. With zero coupling this reduces to $\operatorname{div}\sigma+\omega^2\rho u=0$.

## Boundary conditions and admissible solutions

Transmission continuity of displacement and traction across the cloak boundary, radiation condition at infinity, and positive-definite / passive homogenized constituent constraints inside the cloak shell.

## Target and scope

1. Characterize the full $G$-closure of realizable Willis effective tensors $(\mathbb{C}_*, \mathbf{S}_*, \boldsymbol{\rho}_*)$ obtainable from passive, locally resonant or conventional elastic constituents.
2. Construct realizable cloaking microstructures minimizing scattering over prescribed frequency bands without unphysical infinite density or loss of passivity.

## Relation to existing work and open status

Milton, Briane & Willis (2006) showed classical elastodynamics fails transformation invariance except in special cases; Milton (2007) introduced modified elastodynamic metamaterials admitting transformation-invariant form. Milton (2021) mentions cloaking as background; this question is not one of the numbered problems in that survey.
