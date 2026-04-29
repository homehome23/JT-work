import {
  goTo,
  onDia,
  onPpcEdit,
  togInt,
  togWip,
  addStage,
  remStage,
  uStg,
  uS,
  rStgRep,
  rStgRng,
  rStgBoth,
  rSRep,
  rSRng,
  rSBoth,
  doExport,
  calc
} from './features/packing-repair.js';

const clickHandlers = { addStage, remStage, togInt, togWip };
const inputHandlers = { onPpcEdit, calc };
const changeHandlers = { onDia };
const dynamicInputHandlers = { uStg, uS };
const resetHandlers = { rStgRep, rStgRng, rStgBoth, rSRep, rSRng, rSBoth };

document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-nav]');
  if (nav) return void goTo(nav.dataset.nav);

  const action = event.target.closest('[data-click]');
  if (action && clickHandlers[action.dataset.click]) return void clickHandlers[action.dataset.click]();

  const exp = event.target.closest('[data-export]');
  if (exp) return void doExport(exp.dataset.export);

  const reset = event.target.closest('[data-reset]');
  if (reset && resetHandlers[reset.dataset.reset]) return void resetHandlers[reset.dataset.reset](reset);
});

document.addEventListener('input', (event) => {
  const inputAction = event.target.closest('[data-input]');
  if (inputAction && inputHandlers[inputAction.dataset.input]) return void inputHandlers[inputAction.dataset.input]();

  if (event.target.matches('[data-handler]')) {
    const fn = dynamicInputHandlers[event.target.dataset.handler];
    if (fn) fn(event.target);
  }
});

document.addEventListener('change', (event) => {
  const changeAction = event.target.closest('[data-change]');
  if (changeAction && changeHandlers[changeAction.dataset.change]) changeHandlers[changeAction.dataset.change]();
});

calc();
