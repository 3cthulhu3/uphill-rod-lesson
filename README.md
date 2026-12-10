# The Uphill Rod Lesson

[![Reference numbers](https://github.com/3cthulhu3/uphill-rod-lesson/actions/workflows/reference.yml/badge.svg)](https://github.com/3cthulhu3/uphill-rod-lesson/actions/workflows/reference.yml)

**What a perpetual motion machine becomes under the second law.** An interactive lesson for a university course in engineering thermodynamics, written as a single web page that runs in any browser.

**Live page:** https://3cthulhu3.github.io/uphill-rod-lesson/

## The idea

Design challenge 1 on slide 5-6 of the course notes asks for a perpetuum mobile of the second kind (PM2) built from an alien material that conducts heat from cold to hot. The lesson builds that machine twice. A heat engine draws heat from a finite hot block, rejects heat to a room at T∞ = 300 K, and lifts a load. A rod joins the block to the room. The two copies differ in exactly one term:

| | Rod heat flow into the block | Equation |
|---|---|---|
| Universe R | Q̇_rod = +K (T_h − T∞): heat runs from the cold room into the hotter block | (A1), the alien postulate |
| Our universe | Q̇_rod = −K (T_h − T∞): the same rod leaks heat from block to room | (C1), Fourier's law, λ > 0 |

Everything else, the engine model, the heat exchangers, the block and the load, is shared. On its own the rod breaks the Clausius statement; driving the engine, it becomes a PM2 and breaks the Kelvin–Planck statement. In universe R the machine settles into a steady state and lifts the load for ever, paid for entirely by the rod's negative entropy generation. In ours the same rod is a leak whose lost work the Gouy–Stodola theorem prices exactly.

The question the lesson trains is the one a designer must ask of any claimed machine: *which term of which balance would have to change sign for this to work, and what would it cost to make it lawful?* In universe R the price is the rod's exergy creation, −T∞ Ṡ_gen,rod: the least work a heat pump doing the rod's job would need. In the default design that is 2.49 kW at the steady state, against 1.45 kW of lift; made lawful, the machine consumes the difference, the lost work in its heat exchangers.

Universe R is our universe with one alien material: only the rod conducts heat uphill, while the heat exchangers obey Fourier. That is exactly the device of the design challenge; a universe in which every conductor ran uphill would need a lesson of its own.

## Lesson path

The page follows Predict–Observe–Explain (White and Gunstone 1992). The simulation waits at t = 0 until the student presses Play.

0. **Before you start** (optional). Four concept questions, asked again in section 7.
1. **Set-up.** One system boundary, drawn just inside the room so that all heat crosses it at T∞; the energy and entropy balances on that boundary, numbered by kind (B balance law, C constitutive law, M model, D derived, A alien postulate). The derived results (D1)–(D4) are folded until needed.
2. **Prediction.** Three committed predictions: how high the load rises in our universe, what the block does in R, and where most of the block's exergy ends up. They are checked once the run has reached t ≥ 4000 s.
3. **Simulation.** Twin animated test stands on a shared height scale; lift against time with two limits and a benchmark; block temperature with the predicted steady state of R.
4. **Balances.** A question on which statement the rod and the machine break, then, row by row with both universes side by side: the energy and entropy balances, entropy generation term by term on one diverging scale (a bar left of zero is a term the second law classes as impossible), a T–Ṡ flow diagram whose rectangle area is the power, and the exergy budget as a Sankey diagram.
5. **Outcome.** What each universe's machine turned into, which equation decided it, and the price of making R's machine lawful.
6. **Design questions.** Three questions checked live against the current design, with worked analyses, including the trade-off curve that the rod draws between the two universes.
7. **Check your understanding.** Design challenges 2 and 3 of slide 5-6 as transfer questions, and the four concept questions again, compared with the answers from the start.
8. **Model and sources.** Equations, numerical method, verification, and a button that copies the run as CSV.

## Model

- **Engine (M1):** endoreversible Carnot engine (Chambadal 1957; Novikov 1958; Curzon and Ahlborn 1975). Heat enters at T₊ through conductance G_h and leaves at T₋ through G_c; the core is internally reversible, Q̇₊/T₊ = Q̇₋/T₋. With operating point η_i = 1 − T₋/T₊ and series conductance G = G_h G_c / (G_h + G_c), the power is Ẇ = η_i G [T_h − T∞/(1 − η_i)]. The engine stalls when η_i reaches the Carnot efficiency of the block. A second mode tracks maximum power, η_i = 1 − √(T∞/T_h).
- **Balances on the system boundary:** energy (B1), C dT_h/dt = Q̇_rod − Q̇₋ − Ẇ; entropy (B2), (C/T_h) dT_h/dt = (Q̇_rod − Q̇₋)/T∞ + Ṡ_gen. Together they give the exergy balance (D2), dΞ/dt = −Ẇ − T∞ Ṡ_gen, and, at steady state, (D3) Ẇ = −T∞ Ṡ_gen: work from heat exchanged at T∞ alone needs Ṡ_gen < 0, which is the Kelvin–Planck statement.
- **Integration:** classical Runge–Kutta (RK4), 1 s step; the cumulative work, the three entropy-generation integrals and the cycle count are carried as extra states.
- **Two limits and a benchmark** for the work from the block in our universe (D4): W ≤ Ξ₀ = C[(T₀ − T∞) − T∞ ln(T₀/T∞)] < C(T₀ − T∞). The energy the block gives up, C(T₀ − T∞), bounds the work only while the room is no net heat source, which is again Kelvin–Planck, not the first law; universe R passes it while conserving energy. The work at maximum power, C(√T₀ − √T∞)², is a benchmark from finite-time thermodynamics and not a bound: it is reached both by tracking maximum power and by the best fixed operating point, η_i = 1 − √(T∞/T₀) (compare Leff 1987), while a slower engine approaches Ξ₀. A true bound for finite operation depends on the time allowed (Andresen, Salamon and Berry 1984).
- **Universe R, steady state** (fixed η_i, K < G): T* = [G T∞/(1 − η_i) − K T∞] / (G − K), Ẇ* = η_i² G K T∞ / [(1 − η_i)(G − K)], and Ṡ_gen = −Ẇ*/T∞ < 0. For K ≥ G there is no steady state and the block runs away to the material limit.

## Verification

`tests/reference.mjs` runs the physics block of each lesson page exactly as the page does and checks the reference numbers of the default design (C = 50 kJ/K, T₀ = 600 K, G_h = G_c = 0.05 kW/K, K = 0.015 kW/K, η_i = 0.30, load 500 kg). A GitHub Actions workflow runs it on every push; locally: `node tests/reference.mjs`. The page was also checked against an independent Python reference: the energy and exergy balances close to better than 10⁻⁹ kJ, and stall time and total work match their closed forms.

| Quantity | Value |
|---|---|
| Energy the block gives up, C(T₀ − T∞) | 15 000 kJ (3058 m) |
| Exergy limit Ξ₀ | 4602.79 kJ (938 m) |
| Max-power benchmark C(√T₀ − √T∞)² | 2573.59 kJ (525 m) |
| Universe R passes the benchmark / Ξ₀ / the block's energy | t = 1960 s / 3460 s / 10 863 s |
| Universe R, steady state T* | 621.43 K |
| Universe R at T*: heat pump in place of the rod / lift | 2.49 kW / 1.45 kW |
| Our universe, final lift | 921.74 kJ (188 m, 20.0 % of Ξ₀) |

## Using it

Open `index.html` in a browser, or the live page above. Nothing is installed and nothing is sent anywhere: the page has no dependencies and loads no external resources (the Literata typeface is bundled in `fonts/`, and a small subset for the mathematical symbols is embedded in the page). It works offline and follows the system's light or dark setting.

The browser's local storage keeps the current design (key `uphillrod1`) and the answers to the concept check (key `uphillrod1-check`). "Copy anonymous result" in section 7 gives one line that students may paste into a course survey.

**Links for teaching.** A link can open the page on a given design:

| Link | Design |
|---|---|
| `?preset=default` | the reference design |
| `?preset=no-rod` | rod removed, K = 0 |
| `?preset=best-fixed` | rod removed, best fixed operating point |
| `?preset=max-power` | the engine tracks maximum power |
| `?preset=runaway` | K > G: no steady state in R |
| `?design=eta:0.4,K:0.02` | any design; "Copy link to this design" in section 3 writes it |

## Sources

1. W. Polifke et al., *Engineering Thermodynamics*, lecture notes, Technical University of Munich, WS 2024/25: formula collection (2), (4), (5); slides 5-3, 5-4, 5-6, 5-7, 5-9, 5-11, 5-12, 5-13, 5-14, 6-15, 6-16 and 6-22. The page cites slide numbers only and reproduces no text or figures from the notes.
2. P. Chambadal, *Les centrales nucléaires*, Armand Colin, Paris, 1957.
3. I. I. Novikov, "The efficiency of atomic power stations (a review)", *J. Nucl. Energy II* **7** (1958) 125–128.
4. F. L. Curzon and B. Ahlborn, "Efficiency of a Carnot engine at maximum power output", *Am. J. Phys.* **43** (1975) 22–24.
5. H. S. Leff, "Thermal efficiency at maximum work output: new results for old heat engines", *Am. J. Phys.* **55** (1987) 602–610.
6. B. Andresen, P. Salamon and R. S. Berry, "Thermodynamics in finite time", *Physics Today* **37**(9) (1984) 62–70.
7. R. White and R. Gunstone, *Probing Understanding*, Falmer Press, London, 1992.

This is an independent teaching project by d3st. It is not an official publication of the Technical University of Munich.

## Files

| Path | What it is |
|---|---|
| `index.html` | The lesson: markup, styles and simulation in one file |
| `v1.html` | An earlier version of the lesson in its earlier layout, same physics, kept for reference |
| `fonts/` | Literata variable font (latin, latin-ext, greek subsets) and its licence |
| `tests/reference.mjs` | Checks the reference numbers against the physics of both pages |
| `.github/workflows/reference.yml` | Runs that check on every push |
| `LICENSE` | MIT licence for the lesson |

## Licence

The lesson is released under the [MIT licence](LICENSE), © 2026 d3st. The bundled Literata typeface, including the subset embedded in the pages, is © 2017 The Literata Project Authors and is used under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
