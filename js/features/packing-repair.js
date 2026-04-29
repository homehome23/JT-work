import { state, TIERS } from '../state/store.js';
import { goTo as routeTo } from '../core/router.js';

/* ── Navigation ── */
  function goToScreen(id) {
    routeTo(id, calc);
  }

  /* ── Diameter tier ── */
  function onDia() {
    var k = document.getElementById('dia').value;
    if (k !== 'c') document.getElementById('ppc').value = TIERS[k].ppc.toFixed(2);
    calc();
  }
  function onPpcEdit() { document.getElementById('dia').value = 'c'; calc(); }

  /* ── Toggles ── */
  function togInt() {
    state.intOn = !state.intOn;
    document.getElementById('pip-int').className = 'dot' + (state.intOn ? ' on' : '');
    document.getElementById('btn-int').className  = 'tog' + (state.intOn ? ' on' : '');
    calc();
  }
  function togWip() {
    state.wipOn = !state.wipOn;
    document.getElementById('pip-wip').className = 'dot' + (state.wipOn ? ' on' : '');
    document.getElementById('btn-wip').className  = 'tog' + (state.wipOn ? ' on' : '');
    calc();
  }

  /* ── Stage management ── */
  function addStage() {
    var n = state.stages.length + 1;
    state.stages.push({ label: 'Stage ' + n, cyl: n, cups: 1, rp: 3000, repOvr: null, rngOvr: null, muOvr: null });
    calc();
  }
  function remStage() { if (state.stages.length > 1) { state.stages.pop(); calc(); } }

  /* ── Formatting ── */
  function fmt(n) { return Math.round(n).toLocaleString('de-DE') + '\u00a0\u20ac'; }

  /* ── Markup style ── */
  function checkMuStyle() {
    var any = state.stages.some(function(s) { return s.muOvr !== null; });
    if (!any && state.intOn) any = state.intMuOvr !== null;
    if (!any && state.wipOn) any = state.wipMuOvr !== null;
    var el = document.getElementById('markup');
    if (any) el.classList.add('wi'); else el.classList.remove('wi');
  }

  /* ── Main calc ── */
  function calc() {
    var ppc = parseFloat(document.getElementById('ppc').value)    || 0;
    var gmu = parseFloat(document.getElementById('markup').value) || 1;
    var bR  = document.getElementById('b-repair');
    var bRn = document.getElementById('b-rings');
    var bC  = document.getElementById('b-combined');
    if (!bR) return;
    bR.innerHTML = ''; bRn.innerHTML = ''; bC.innerHTML = '';
    var rT = 0, rnT = 0, cT = 0;

    function row(lbl, cyl, cups, rp, repOvr, rngOvr, muOvr, idx, isSpc) {
      var mu      = muOvr  !== null ? muOvr  : gmu;
      var calcPea = ppc * mu * cups;
      var repPea  = repOvr !== null ? repOvr : calcPea;
      var rngPea  = rngOvr !== null ? rngOvr : rp;
      var rt = repPea * cyl, rnt = rngPea * cyl, cpea = repPea + rngPea, ct = cpea * cyl;
      rT += rt; rnT += rnt; cT += ct;

      var ci   = isSpc ? 'data-id="' + idx + '"' : 'data-i="' + idx + '"';
      var fn   = isSpc ? 'uS' : 'uStg';
      var repA = repOvr !== null, rngA = rngOvr !== null, muA = muOvr !== null, bothA = repA || rngA || muA;
      var safe = lbl.replace(/"/g, '&quot;');

      /* Repair row */
      var rTr = document.createElement('tr');
      rTr.innerHTML =
        '<td><input class="ni nm" type="text" value="' + safe + '" ' + ci + ' data-f="label" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni" type="number" value="' + cyl + '" min="1" step="1" ' + ci + ' data-f="cyl" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni" type="number" value="' + cups + '" min="0.5" step="0.5" ' + ci + ' data-f="cups" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni' + (muA ? ' ia' : '') + '" type="number" value="' + mu.toFixed(2) + '" min="0.01" step="0.01" ' + ci + ' data-f="muOvr" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni' + (repA ? ' wa' : '') + '" type="number" value="' + Math.round(repPea) + '" step="1" ' + ci + ' data-f="repOvr" data-handler="' + fn + '"></td>' +
        '<td class="tv">' + fmt(rt) + '</td>' +
        '<td style="text-align:right;padding-right:.9rem"><button class="rb' + (repA || muA ? ' on' : '') + '" data-reset="' + (isSpc ? 'rSRep' : 'rStgRep') + '" ' + ci + '>reset</button></td>';
      bR.appendChild(rTr);

      /* Ring sets row */
      var rnTr = document.createElement('tr');
      rnTr.innerHTML =
        '<td><input class="ni nm" type="text" value="' + safe + '" ' + ci + ' data-f="label" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni" type="number" value="' + cyl + '" min="1" step="1" ' + ci + ' data-f="cyl" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center"><input class="ni' + (rngA ? ' wa' : '') + '" type="number" value="' + Math.round(rngPea) + '" step="50" ' + ci + ' data-f="rngOvr" data-handler="' + fn + '"></td>' +
        '<td class="tv">' + fmt(rnt) + '</td>' +
        '<td style="text-align:right;padding-right:.9rem"><button class="rb' + (rngA ? ' on' : '') + '" data-reset="' + (isSpc ? 'rSRng' : 'rStgRng') + '" ' + ci + '>reset</button></td>';
      bRn.appendChild(rnTr);

      /* Combined row */
      var cTr = document.createElement('tr');
      cTr.innerHTML =
        '<td><input class="ni nm" type="text" value="' + safe + '" ' + ci + ' data-f="label" data-handler="' + fn + '"></td>' +
        '<td style="text-align:center;font-weight:600;color:#F3F4F6;font-family:monospace">' + cyl + '</td>' +
        '<td style="text-align:center;font-family:monospace;color:#94A3B8">' + fmt(cpea) + '</td>' +
        '<td class="tv">' + fmt(ct) + '</td>' +
        '<td style="text-align:right;padding-right:.9rem"><button class="rb' + (bothA ? ' on' : '') + '" data-reset="' + (isSpc ? 'rSBoth' : 'rStgBoth') + '" ' + ci + '>reset</button></td>';
      bC.appendChild(cTr);
    }

    state.stages.forEach(function(s, i) { row(s.label, s.cyl, s.cups, s.rp, s.repOvr, s.rngOvr, s.muOvr, i, false); });
    if (state.intOn) row('Interm.',    state.intCyl, state.intCups, state.intRp, state.intRepOvr, state.intRngOvr, state.intMuOvr, 'int', true);
    if (state.wipOn) row('Oil wiper',  state.wipCyl, state.wipCups, state.wipRp, state.wipRepOvr, state.wipRngOvr, state.wipMuOvr, 'wip', true);

    document.getElementById('f-repair').textContent   = fmt(rT);
    document.getElementById('f-rings').textContent    = fmt(rnT);
    document.getElementById('f-combined').textContent = fmt(cT);
    document.getElementById('m-r').textContent        = fmt(rT);
    document.getElementById('m-rn').textContent       = fmt(rnT);
    document.getElementById('m-t').textContent        = fmt(rT + rnT);
    checkMuStyle();
  }

  /* ── Input handlers ── */
  function uStg(el) {
    var i = parseInt(el.dataset.i), f = el.dataset.f, v = el.value;
    var g = parseFloat(document.getElementById('markup').value) || 1;
    if (f === 'label') state.stages[i].label = v;
    else if (f === 'repOvr') { var n = parseFloat(v); state.stages[i].repOvr = isNaN(n) ? null : n; calc(); }
    else if (f === 'rngOvr') { var n = parseFloat(v); state.stages[i].rngOvr = isNaN(n) ? null : n; calc(); }
    else if (f === 'muOvr')  { var n = parseFloat(v); state.stages[i].muOvr  = (isNaN(n) || Math.abs(n - g) < 0.0001) ? null : n; calc(); }
    else { state.stages[i][f] = parseFloat(v) || 0; calc(); }
  }
  function uS(el) {
    var id = el.dataset.id, f = el.dataset.f, v = el.value;
    var g  = parseFloat(document.getElementById('markup').value) || 1;
    function ap(n, fn) { var p = parseFloat(n); fn(isNaN(p) ? null : p); }
    if (id === 'int') {
      if      (f === 'cyl')    state.intCyl    = parseFloat(v) || 0;
      else if (f === 'cups')   state.intCups   = parseFloat(v) || 0;
      else if (f === 'repOvr') ap(v, function(x) { state.intRepOvr = x; });
      else if (f === 'rngOvr') ap(v, function(x) { state.intRngOvr = x; });
      else if (f === 'muOvr')  { var n = parseFloat(v); state.intMuOvr = (isNaN(n) || Math.abs(n - g) < 0.0001) ? null : n; }
    } else {
      if      (f === 'cyl')    state.wipCyl    = parseFloat(v) || 0;
      else if (f === 'cups')   state.wipCups   = parseFloat(v) || 0;
      else if (f === 'repOvr') ap(v, function(x) { state.wipRepOvr = x; });
      else if (f === 'rngOvr') ap(v, function(x) { state.wipRngOvr = x; });
      else if (f === 'muOvr')  { var n = parseFloat(v); state.wipMuOvr = (isNaN(n) || Math.abs(n - g) < 0.0001) ? null : n; }
    }
    calc();
  }

  /* ── Reset handlers ── */
  function rStgRep(b)  { var i = parseInt(b.dataset.i); state.stages[i].repOvr = null; state.stages[i].muOvr = null; calc(); }
  function rStgRng(b)  { state.stages[parseInt(b.dataset.i)].rngOvr = null; calc(); }
  function rStgBoth(b) { var i = parseInt(b.dataset.i); state.stages[i].repOvr = null; state.stages[i].rngOvr = null; state.stages[i].muOvr = null; calc(); }
  function rSRep(b)    { if (b.dataset.id === 'int') { state.intRepOvr = null; state.intMuOvr = null; } else { state.wipRepOvr = null; state.wipMuOvr = null; } calc(); }
  function rSRng(b)    { if (b.dataset.id === 'int') state.intRngOvr = null; else state.wipRngOvr = null; calc(); }
  function rSBoth(b)   { if (b.dataset.id === 'int') { state.intRepOvr = null; state.intRngOvr = null; state.intMuOvr = null; } else { state.wipRepOvr = null; state.wipRngOvr = null; state.wipMuOvr = null; } calc(); }

  /* ── Export ── */
  function doExport(mode) {
    var ppc = parseFloat(document.getElementById('ppc').value)    || 0;
    var gmu = parseFloat(document.getElementById('markup').value) || 1;
    var isExt = (mode === 'ext'), T = '\t', N = '\n', L = [];
    var dk = document.getElementById('dia').value;
    var tl = TIERS[dk] ? TIERS[dk].label : 'Custom';

    if (isExt) { L.push('Packing repair \u2014 customer offer'); L.push(''); }
    else { L.push('Packing repair \u2014 internal'); L.push('Diameter tier\t' + tl); L.push('Price per cup (\u20ac)\t' + ppc.toFixed(2)); L.push('Global markup\t' + gmu); L.push(''); }

    var rT = 0, rnT = 0, cT = 0;
    function rl(lbl, cyl, cups, repOvr, muOvr) {
      var mu = muOvr !== null ? muOvr : gmu;
      var pea = repOvr !== null ? repOvr : ppc * mu * cups;
      var tot = pea * cyl; rT += tot;
      if (isExt) L.push(lbl + T + cyl + T + Math.round(pea) + T + Math.round(tot));
      else L.push(lbl + T + cyl + T + cups + T + mu.toFixed(2) + T + Math.round(pea) + T + Math.round(tot) + (repOvr !== null ? T + '[custom price]' : muOvr !== null ? T + '[custom markup]' : ''));
    }
    function rln(lbl, cyl, rp, rngOvr) {
      var pea = rngOvr !== null ? rngOvr : rp;
      var tot = pea * cyl; rnT += tot;
      L.push(lbl + T + cyl + T + Math.round(pea) + T + Math.round(tot) + (rngOvr !== null && !isExt ? T + '[custom]' : ''));
    }
    function cl(lbl, cyl, cups, rp, repOvr, rngOvr, muOvr) {
      var mu  = muOvr !== null ? muOvr : gmu;
      var pea = (repOvr !== null ? repOvr : ppc * mu * cups) + (rngOvr !== null ? rngOvr : rp);
      var tot = pea * cyl; cT += tot;
      L.push(lbl + T + cyl + T + Math.round(pea) + T + Math.round(tot));
    }

    L.push('REPAIR');
    if (isExt) L.push('Stage\tCyl.\tPrice/ea(\u20ac)\tTotal(\u20ac)');
    else       L.push('Stage\tCyl.\tCups\tMarkup\tPrice/ea(\u20ac)\tTotal(\u20ac)');
    state.stages.forEach(function(s) { rl(s.label, s.cyl, s.cups, s.repOvr, s.muOvr); });
    if (state.intOn) rl('Interm.',   state.intCyl, state.intCups, state.intRepOvr, state.intMuOvr);
    if (state.wipOn) rl('Oil wiper', state.wipCyl, state.wipCups, state.wipRepOvr, state.wipMuOvr);
    L.push('Total' + (isExt ? T + T : T + T + T + T) + T + Math.round(rT)); L.push('');

    L.push('RING SETS'); L.push('Stage\tCyl.\tPrice/ea(\u20ac)\tTotal(\u20ac)');
    state.stages.forEach(function(s) { rln(s.label, s.cyl, s.rp, s.rngOvr); });
    if (state.intOn) rln('Interm.',   state.intCyl, state.intRp, state.intRngOvr);
    if (state.wipOn) rln('Oil wiper', state.wipCyl, state.wipRp, state.wipRngOvr);
    L.push('Total\t\t\t' + Math.round(rnT)); L.push('');

    L.push('REPAIR & PARTS'); L.push('Stage\tCyl.\tPrice/ea(\u20ac)\tTotal(\u20ac)');
    state.stages.forEach(function(s) { cl(s.label, s.cyl, s.cups, s.rp, s.repOvr, s.rngOvr, s.muOvr); });
    if (state.intOn) cl('Interm.',   state.intCyl, state.intCups, state.intRp, state.intRepOvr, state.intRngOvr, state.intMuOvr);
    if (state.wipOn) cl('Oil wiper', state.wipCyl, state.wipCups, state.wipRp, state.wipRepOvr, state.wipRngOvr, state.wipMuOvr);
    L.push('Total\t\t\t' + Math.round(cT));

    navigator.clipboard.writeText(L.join(N)).then(function() {
      var t = document.getElementById('toast');
      t.style.display = 'inline-block';
      setTimeout(function() { t.style.display = 'none'; }, 1800);
    });
  }

export { goToScreen as goTo, onDia, onPpcEdit, togInt, togWip, addStage, remStage, uStg, uS, rStgRep, rStgRng, rStgBoth, rSRep, rSRng, rSBoth, doExport, calc };
