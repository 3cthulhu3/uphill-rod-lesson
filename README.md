# The Uphill Rod Lesson

**What a perpetual motion machine becomes under the second law.** An interactive lesson for a university course in engineering thermodynamics, written as a single web page that runs in any browser.

**Live page:** https://3cthulhu3.github.io/uphill-rod-lesson/

## The idea

One machine is built twice. A heat engine draws heat from a finite hot block, rejects heat to a room at T∞ = 300 K, and lifts a load. A metal rod joins the block to the room. The two copies differ in exactly one term:

| | Rod heat flow into the block | Status |
|---|---|---|
| Universe R | Q̇_rod = +K (T_h − T∞): heat runs from the cold room into the hotter block | the alien postulate |
| Our universe | Q̇_rod = −K (T_h − T∞): the same rod leaks heat from block to room | Fourier's law, λ > 0 |

Everything else, the engine model, the heat exchangers, the block and the load, is shared. Students design the machine under the alien law, run both copies side by side, and find out, balance by balance, what the single changed sign does: in universe R the machine settles into a steady state and lifts the load for ever, a Kelvin–Planck violation paid for entirely by a rod with negative entropy generation; in ours the same rod is a leak whose lost work the Gouy–Stodola theorem prices exactly.

The question the lesson trains is the one a designer must ask of any claimed machine: *which term of which balance would have to change sign for this to work?*

## Lesson path

1. **Set up.** One system boundary, used in every balance on the page; the energy, entropy and exergy balances tagged as balance law, model or derived result.
2. **Predict.** Two committed predictions (how high the load rises in our universe; what the block does in R), checked against the run once t ≥ 4000 s.
3. **Run.** Twin animated test stands on a shared height scale; lift against time with the three limits; block temperature with the predicted steady state of R.
4. **Explain.** Live energy balance, entropy generation term by term on one diverging scale (a bar left of zero is a term the second law classes as impossible), a T–Ṡ flow diagram whose rectangle area is the power, and an exergy budget.
5. **What it became.** A table of what each universe's machine turned into, and which law decided it.
6. **Design questions.** Three questions checked live against the current design, with worked analyses, including the trade-off curve that the rod draws between the two universes.
7. **Model and sources.** Equations, numerical method, verification, and a button that copies the run as CSV.

## Model

- **Engine:** endoreversible Carnot engine (Novikov 1958; Curzon and Ahlborn 1975). Heat enters at T₊ through conductance G_h and leaves at T₋ through G_c; the core is internally reversible, Q̇₊/T₊ = Q̇₋/T₋. With operating point η_i = 1 − T₋/T₊ and series conductance G = G_h G_c / (G_h + G_c), the power is Ẇ = η_i G [T_h − T∞/(1 − η_i)]. The engine stalls when η_i reaches the Carnot efficiency of the block. A second mode tracks maximum power, η_i = 1 − √(T∞/T_h).
- **Block:** lumped heat capacity, C dT_h/dt = −Q̇₊ + Q̇_rod. **Room:** ideal reservoir at 300 K.
- **Integration:** classical Runge–Kutta (RK4), 1 s step; the cumulative work and the three entropy-generation integrals are carried as extra states.
- **Limits on the work from the block** (our universe): C(T₀ − T∞) ≥ Ξ₀ = C[(T₀ − T∞) − T∞ ln(T₀/T∞)] ≥ C(√T₀ − √T∞)². The last bound is reached both by the best fixed operating point, η_i = 1 − √(T∞/T₀), and by tracking maximum power throughout.
- **Universe R, steady state** (fixed η_i, K < G): T* = [G T∞/(1 − η_i) − K T∞] / (G − K), Ẇ* = η_i² G K T∞ / [(1 − η_i)(G − K)], and Ṡ_gen = −Ẇ*/T∞ < 0. For K ≥ G there is no steady state and the block runs away to the material limit.

**Verification.** The page was checked against an independent Python reference: the energy and exergy balances close to better than 10⁻⁹ kJ, and stall time and total work match their closed forms. Reference values for the default design (C = 50 kJ/K, T₀ = 600 K, G_h = G_c = 0.05 kW/K, K = 0.015 kW/K, η_i = 0.30, load 500 kg):

| Quantity | Value |
|---|---|
| First-law limit C(T₀ − T∞) | 15 000 kJ (3058 m) |
| Second-law limit Ξ₀ | 4602.79 kJ (938 m) |
| Max-power limit C(√T₀ − √T∞)² | 2573.59 kJ (525 m) |
| Universe R crosses the max-power line | t = 1960 s |
| Universe R crosses the second-law line | t = 3460 s |
| Universe R crosses the first-law line | t = 10 863 s |
| Our universe, final lift | 921.74 kJ (188 m, 20.0 % of Ξ₀) |

## Using it

Open `index.html` in a browser, or the live page above. Nothing is installed and nothing is sent anywhere: the page has no dependencies, loads no external resources (the Literata typeface is bundled in `fonts/`), and works offline. The current design is remembered in the browser's local storage. It follows the system's light or dark setting and respects reduced-motion preferences.

## Sources

1. W. Polifke et al., *Engineering Thermodynamics*, lecture notes, Technical University of Munich, WS 2024/25: slides 5-6, 5-7, 5-12, 5-14 and 6-22. The page cites slide numbers only and reproduces no text or figures from the notes.
2. I. I. Novikov, "The efficiency of atomic power stations (a review)", *J. Nucl. Energy II* **7** (1958) 125–128.
3. F. L. Curzon and B. Ahlborn, "Efficiency of a Carnot engine at maximum power output", *Am. J. Phys.* **43** (1975) 22–24.

This is an independent teaching project by d3st. It is not an official publication of the Technical University of Munich.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole lesson: markup, styles and simulation in one file |
| `fonts/` | Literata variable font (latin, latin-ext, greek subsets) and its licence |
| `LICENSE` | MIT licence for the lesson |

## Licence

The lesson is released under the [MIT licence](LICENSE), © 2026 d3st. The bundled Literata typeface is © 2017 The Literata Project Authors and is used under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
