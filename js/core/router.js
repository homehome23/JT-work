export function goTo(id, onPackingRepair) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
  if (id === 's-pr' && typeof onPackingRepair === 'function') onPackingRepair();
}
