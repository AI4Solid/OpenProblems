# AI4Solid-0027 · Quasiconvexification of Multi-Well Energy Sets in Martensitic Crystals

## Question

Determine the quasiconvexification $K(\theta)^{\mathrm{qc}}$ of the energy-minimizing gradient set $K(\theta)$ for diffusionless crystalline (austenite–martensite) phase transformations for temperatures $\theta \le \theta_c$.

## Physical setting and assumptions

Consider a single crystal undergoing a diffusionless phase transformation at critical temperature $\theta_c$, with cubic austenite symmetry group $\mathcal{S} = P^{24}$ (the 24 rotations mapping a cube into itself). Taking undistorted austenite at $\theta = \theta_c$ as reference configuration, normalize the frame-indifferent, $P^{24}$-symmetric Helmholtz free energy $\psi(A, \theta)$ so that $\min_{A \in M^{3\times 3}_+} \psi(A, \theta) = 0$.

Define the zero-energy gradient set $K(\theta) = \{A \in M^{3\times 3}_+ : \psi(A, \theta) = 0\}$ by (4.1) in Ball (2002):
$$
K(\theta) = \begin{cases}
\alpha(\theta)\,\mathrm{SO}(3), & \theta > \theta_c,\\
\mathrm{SO}(3) \cup \bigcup_{i=1}^N \mathrm{SO}(3) U_i(\theta_c), & \theta = \theta_c,\\
\bigcup_{i=1}^N \mathrm{SO}(3) U_i(\theta), & \theta < \theta_c,
\end{cases}
$$
where $U_i(\theta) = Q^T U(\theta) Q$ ($Q \in P^{24}$) are the $N$ distinct martensitic variants (e.g., $N = 3$ for cubic-to-tetragonal, $N = 6$ for cubic-to-orthorhombic, $N = 12$ for cubic-to-monoclinic).

## Mathematical formulation

Assume $\psi(A, \theta) \ge c_0 |A|^p - c_1$ ($c_0 > 0, p > 1$). Zero-energy microstructures correspond to sequences $y^{(j)}$ with $\int_\Omega \psi(Dy^{(j)}, \theta)\,dx \to 0$. Their macroscopic (weak limit) gradients are characterized by $Dy(x) \in K(\theta)^{\mathrm{qc}}$ a.e., where the *quasiconvexification* of a compact set $K \subset M^{3\times 3}_+$ is
$$
K^{\mathrm{qc}} = \{A \in M^{3\times 3}_+ : \inf_{\mathcal{A}_A} I_\theta(y) = 0\} = \{\bar\nu : \nu \text{ is a homogeneous } W^{1,\infty} \text{ gradient Young measure with } \operatorname{supp}\nu \subset K\},
$$
with $\mathcal{A}_A = \{y \in W^{1,1}(\Omega; \mathbb{R}^3) : y|_{\partial\Omega} = Ax\}$. Comparing with the rank-one convex hull $K^{\mathrm{rc}}$ and polyconvex hull $K^{\mathrm{pc}}$ gives
$$
K^{\mathrm{rc}} \subset K^{\mathrm{qc}} \subset K^{\mathrm{pc}}.
$$

## Boundary conditions and admissible solutions

Affine boundary condition $y|_{\partial\Omega} = Ax$ on a bounded domain $\Omega \subset \mathbb{R}^3$ (the set $K^{\mathrm{qc}}$ is independent of $\Omega$).

## Target and scope

Compute $K(\theta)^{\mathrm{qc}}$ explicitly for $\theta \le \theta_c$—in particular, for the cubic-to-tetragonal transformation ($N = 3$, $U_1 = \operatorname{diag}(\eta_3, \eta_1, \eta_1)$ and its permutations), both for $\theta < \theta_c$ (three wells) and $\theta = \theta_c$ (austenite plus three martensite wells). Determine also whether $K(\theta)^{\mathrm{pc}} = K(\theta)^{\mathrm{qc}}$ in general.

## Relation to existing work and open status

For $\theta > \theta_c$, $K(\theta)^{\mathrm{qc}} = K(\theta)$ (Ball & James 1992). For two rank-one connected wells $K = \mathrm{SO}(3) U \cup \mathrm{SO}(3) V$ (e.g., orthorhombic-to-monoclinic), Ball & James (1992) computed $K^{\mathrm{qc}}$ explicitly by proving $K^{\mathrm{pc}} \subset K^{\mathrm{rc}}$. For cubic-to-tetragonal at $\theta < \theta_c$, Friesecke (cited as personal communication in Ball 2002) announced a computation of $K(\theta)^{\mathrm{pc}}$, while equality with $K(\theta)^{\mathrm{qc}}$ remained open. Ball & Carstensen (1999) showed that for $\theta < \theta_c$, $\mathbf{1}$ is rank-one connected to $K(\theta)^{\mathrm{qc}}$ iff it is rank-one connected to $K(\theta)^{\mathrm{pc}}$.

The historical account refers to Ball’s 2002 formulation. Later records are selected references; inclusion does not establish the current status of the full problem.
