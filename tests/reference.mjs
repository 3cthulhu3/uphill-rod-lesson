// Reference numbers of the default design, computed with each lesson page's own physics.
// Run from the repository root:  node tests/reference.mjs
// The physics block of each page (from "const TI=300" to the colours section) is executed as it is,
// so the test fails as soon as a change to a page alters any of these numbers.
import { readFileSync, existsSync } from 'node:fs';

const pages = ['index.html', 'v1.html'].filter(p => existsSync(new URL('../' + p, import.meta.url)));
const want = {
  'block energy C(T0 - Tinf) [kJ]': '15000.00',
  'exergy Xi0 [kJ]': '4602.79',
  'max-power benchmark [kJ]': '2573.59',
  'heights E1 / Xi0 / Wmp [m]': '3058 / 938 / 525',
  'R passes Wmp / Xi0 / E1 [s]': '1960 / 3460 / 10863',
  'ours, final work [kJ]': '921.74',
  'ours, final height [m]': '188',
  'ours, share of Xi0 [%]': '20.0',
  'forecast used by the page [kJ]': '921.74',
  'R steady state T* [K]': '621.43',
  'R at T*: heat pump / lift [kW]': '2.494 / 1.446',
};

function check(page) {
  const src = readFileSync(new URL('../' + page, import.meta.url), 'utf8');
  const a = src.indexOf('const TI=300'), b = src.indexOf('// ================= colours');
  if (a < 0 || b < a) { console.log(`FAIL  ${page}: physics block not found`); return 1; }
  const noStorage = { getItem: () => null, setItem: () => {} };
  const { D, lim, mk, stepTwin, rk4, Tstar, forecastOurs, rates, TI, GR } = new Function('localStorage', src.slice(a, b) +
    ';return {D,lim,mk,stepTwin,rk4,Tstar,forecastOurs,rates,TI,GR};')(noStorage);
  const L = lim(D), m = v => v / (D.m * GR) * 1000;          // kJ -> height in m
  const R = mk(true);
  for (let t = 0; t < 12000; t++) stepTwin(R, 1);
  let y = [D.T0, 0, 0, 0, 0, 0];
  for (let t = 0; t < 300000; t++) y = rk4(y, D, false, 1);
  const got = {
    'block energy C(T0 - Tinf) [kJ]': L.E1.toFixed(2),
    'exergy Xi0 [kJ]': L.X0.toFixed(2),
    'max-power benchmark [kJ]': L.Wmp.toFixed(2),
    'heights E1 / Xi0 / Wmp [m]': [L.E1, L.X0, L.Wmp].map(v => m(v).toFixed(0)).join(' / '),
    'R passes Wmp / Xi0 / E1 [s]': ['Wmp', 'X0', 'E1'].map(k => R.cross[k]).join(' / '),
    'ours, final work [kJ]': y[1].toFixed(2),
    'ours, final height [m]': m(y[1]).toFixed(0),
    'ours, share of Xi0 [%]': (100 * y[1] / L.X0).toFixed(1),
    'forecast used by the page [kJ]': forecastOurs(D).toFixed(2),
    'R steady state T* [K]': Tstar(D).toFixed(2),
    // price of lawfulness: least work of a reversible heat pump doing the rod's job, -T∞·Ṡgen,rod
    'R at T*: heat pump / lift [kW]': (r => `${(-TI * r.Sr).toFixed(3)} / ${r.P.toFixed(3)}`)(rates(Tstar(D), D, true)),
  };
  let fail = 0;
  console.log(`\n${page}`);
  for (const k of Object.keys(want)) {
    const ok = got[k] === want[k]; if (!ok) fail++;
    console.log(`${ok ? 'ok  ' : 'FAIL'}  ${k.padEnd(32)} ${got[k]}${ok ? '' : `   (expected ${want[k]})`}`);
  }
  return fail;
}

if (!pages.length) { console.error('No lesson page found.'); process.exit(1); }
const fail = pages.reduce((n, p) => n + check(p), 0);
console.log(fail ? `\n${fail} reference number(s) changed.` : `\nAll reference numbers unchanged (${pages.join(', ')}).`);
process.exit(fail ? 1 : 0);
