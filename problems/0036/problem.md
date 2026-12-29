# AI4Solid-0036 · Predictive Variable-Amplitude Fatigue Crack Growth Under Periodic Overloads and Underloads

## Question

**Benchmark synopsis.** The linked source specifies the complete data and assessment rules.

Develop a physically grounded fatigue crack growth law—calibrated exclusively from baseline constant-amplitude data and monotonic/cyclic material properties—that quantitatively predicts crack propagation life and $a(N)$ curves in thin metallic sheets subjected to variable-amplitude spectra containing periodic tensile overloads and compressive underloads, without refitting parameters to the test spectrum.

## Physical setting and assumptions

Consider a center-cracked tension `M(T)` thin-sheet metallic specimen of width $W$, thickness $B$, and initial half-crack length $a_0$, characterized by yield strength $R_{p0.2}$, ultimate tensile strength $R_m$, and apparent fracture toughness. Under cyclic mode-I loading, crack-tip plasticity leaves a wake of residual plastic deformation that induces crack closure, while periodic tensile overloads retard subsequent growth and compressive underloads partially erase that retardation.

## Mathematical formulation

The crack-growth rate per cycle $\frac{da}{dN}$ is governed by a history-dependent evolution equation depending on the current half-crack length $a$, remote stress range $\Delta S_i = S_{\max,i} - S_{\min,i}$, stress ratio $R_i = S_{\min,i}/S_{\max,i}$, geometry factor $Y(a/W)$, and internal state variables encoding the plastic-wake / residual-stress / crack-opening history (e.g., effective stress-intensity range $\Delta K_{\mathrm{eff}} = K_{\max} - K_{\mathrm{op}}$):
$$
\frac{da}{dN} = F\bigl(\Delta K_{\mathrm{eff}}(a, \text{history}),\, K_{\max},\, \text{material parameters}\bigr).
$$

## Boundary conditions and admissible solutions

Far-field cyclic uniaxial tension–compression load history specified across both constant-amplitude baseline tests and mixed overload/underload spectra (`FCG-OLUL-3` benchmark). Model parameters are frozen prior to evaluating out-of-sample spectra.

## Target and scope

Achieve accurate blind predictions of fatigue crack growth trajectories $a(N)$ and cycles-to-failure across periodic overload and overload–underload sequences simultaneously, capturing both overload-induced retardation and underload-induced acceleration without ad hoc spectrum-dependent tuning.

Use blocks of 2,500 baseline cycles followed by one spike, with the overload-only and overload–underload cases kept distinct. The source fixes 70 specimens and the scoring protocol. This is a synopsis, not a substitute for those inputs. [Issue 860](https://github.com/OpenRSI-Foundation/physics-commons/issues/860) carries the source label **not-accepted**. Its title states the submitter’s claim only.

## Source and scope

Indexed as **PC-90017** (listed open in the 2026-12-27 index) in [Physics Commons](https://openrsi.foundation/openrsi-physics/#commons/p/PC-90017), referencing classical NASA crack-closure reports (Elber/Newman) and modern fatigue literature (e.g., *Int. J. Fatigue* 2026, `doi.org/10.1016/j.ijfatigue.2026.109583`).

[Full source statement · PC-90017](https://openrsi.foundation/openrsi-physics/commons/p/PC-090017/). This is an independent formulation. Consult the source for the precise benchmark and admissibility requirements. Contributor names follow the linked submissions; platform decisions are not independent proof checks.
