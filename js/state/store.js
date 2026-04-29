export const TIERS = {
  s: { label: 'OD < 80 mm', ppc: 105.9 },
  m: { label: '80 mm ≤ OD < 150 mm', ppc: 166.72 },
  l: { label: 'OD ≥ 150 mm', ppc: 214.06 },
  n: { label: 'New chamber', ppc: 557.46 },
  c: { label: 'Custom', ppc: null }
};

export const state = {
  stages: [
    { label: 'Stage 1', cyl: 1, cups: 1, rp: 3000, repOvr: null, rngOvr: null, muOvr: null },
    { label: 'Stage 2', cyl: 2, cups: 1, rp: 3000, repOvr: null, rngOvr: null, muOvr: null },
    { label: 'Stage 3', cyl: 3, cups: 2, rp: 3350, repOvr: null, rngOvr: null, muOvr: null }
  ],
  intOn: true,
  wipOn: false,
  intCyl: 6,
  intCups: 0.5,
  intRp: 1400,
  intRepOvr: null,
  intRngOvr: null,
  intMuOvr: null,
  wipCyl: 6,
  wipCups: 0.5,
  wipRp: 1200,
  wipRepOvr: null,
  wipRngOvr: null,
  wipMuOvr: null
};
