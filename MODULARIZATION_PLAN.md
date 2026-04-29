# Modularizing `index.html`

This project currently has one all-in-one HTML file. Use this incremental split so you can keep shipping while reducing risk.

## Target structure

```txt
/
├─ index.html
├─ css/
│  ├─ tokens.css
│  ├─ base.css
│  ├─ layout.css
│  ├─ components.css
│  └─ tools/
│     └─ packing-repair.css
└─ js/
   ├─ app.js
   ├─ state/
   │  └─ store.js
   ├─ core/
   │  ├─ router.js
   │  ├─ dom.js
   │  └─ events.js
   ├─ features/
   │  ├─ catalog/
   │  │  ├─ catalog-view.js
   │  │  └─ catalog-data.js
   │  └─ packing-repair/
   │     ├─ model.js
   │     ├─ calc.js
   │     ├─ view.js
   │     └─ controller.js
   └─ utils/
      ├─ format.js
      └─ validate.js
```

## Recommended migration sequence

1. **Extract CSS first**
   - Move `:root` variables into `css/tokens.css`.
   - Move reset/body/screen styles into `css/base.css`.
   - Move nav/grid/panel layout into `css/layout.css`.
   - Move reusable card/button/badge styles into `css/components.css`.
   - Keep feature-specific styles in `css/tools/packing-repair.css`.

2. **Extract JavaScript with zero behavior changes**
   - Create `js/app.js` and copy your existing script there.
   - In `index.html`, replace inline script with:
     ```html
     <script type="module" src="./js/app.js"></script>
     ```
   - Confirm the UI works exactly the same before any refactor.

3. **Split by responsibility**
   - Put DOM queries/helpers in `core/dom.js`.
   - Put navigation/screen switching in `core/router.js`.
   - Put shared mutable state in `state/store.js`.
   - Put packing-repair math into pure functions in `features/packing-repair/calc.js`.

4. **Add feature boundaries**
   - Each feature gets: `model` (data), `view` (render), `controller` (events).
   - `app.js` should only bootstrap features and router.

5. **Lock in with smoke checks**
   - Open app, click each category/tool, run a sample calculation.
   - Validate no console errors.

## Minimal code templates

### `js/state/store.js`
```js
export const state = {
  currentScreen: 'home',
  selectedCategory: null,
};
```

### `js/core/router.js`
```js
export function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');
}
```

### `js/features/packing-repair/calc.js`
```js
export function calculateRepair(input) {
  // keep pure: no DOM access
  // return only calculated values
  return {
    ok: true,
    ...input,
  };
}
```

## Practical rules to keep it maintainable

- Keep calculation functions pure and unit-testable.
- Keep selectors in one place (avoid repeated query strings everywhere).
- Avoid cross-feature imports; shared logic belongs in `core` or `utils`.
- Prefer many small files over one giant feature file.
- Refactor in small commits: CSS split, JS extraction, feature split.

## Optional next step

If you want, next pass can do the **first safe split** for you automatically:
1) extract CSS into files, 2) move script to `js/app.js`, 3) keep behavior unchanged.
