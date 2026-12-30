// Contrôle des règles de neutralité de la page, exécuté dans la page elle-même.
// Il se lance par le bouton de l'onglet Méthode, en ajoutant ?autotest à l'adresse, ou depuis la console :
//   await window.deuxMandats.autotest()
// Il lit ce que la page affiche, pas ce que le code prétend faire : listes, tableaux, fiches, mises en valeur.
// Les tests du moteur (même programme, même résultat, quel que soit le nom) sont dans scripts/audit.mjs.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(f, ms = 90000) { const t0 = performance.now(); while (!f()) { if (performance.now() - t0 > ms) return false; await wait(80); } return true; }
const ids = (sel) => [...document.querySelectorAll(sel)].map((e) => e.getAttribute('data-id'));
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const TECH = ['ref', 'vide'];

export async function run() {
  const dm = window.deuxMandats, rows = [];
  const ok = (test, pass, detail = '') => rows.push({ test, ok: !!pass, detail: String(detail) });
  if (!dm) return { ok: false, rows: [{ test: 'page prête', ok: false, detail: 'window.deuxMandats absent' }] };
  const order = dm.order(), hash0 = location.hash, w0 = { ...dm.state.weights };
  const inOrder = (label, sel) => { const got = ids(sel); ok(label, same(got, order), got.join(', ') || 'liste vide'); };

  // 1. le tirage
  ok('le tirage contient les cinq candidats, une fois chacun', order.length === 5 && new Set(order).size === 5, order.join(', '));
  if (dm.fresh) ok('le candidat affiché à l\'ouverture est le premier du tirage', dm.opened === order[0], `${dm.opened} ; premier du tirage : ${order[0]}`);
  const n = 20000, count = {}; for (const id of order) count[id] = [0, 0, 0, 0, 0];
  for (let i = 0; i < n; i++) dm.draw().forEach((id, pos) => { count[id][pos]++; });
  let chi2 = 0; for (const id of order) for (const c of count[id]) chi2 += (c - n / 5) ** 2 / (n / 5);
  // 25 cases, 16 degrés de liberté : seuil de 39,25 au risque de 0,1 %
  ok('chaque candidat occupe chaque rang une fois sur cinq (khi-deux sur 20 000 tirages)', chi2 < 39.25, `khi-deux ${chi2.toFixed(1)}, seuil 39,25`);
  const firsts = order.map((id) => (100 * count[id][0] / n).toFixed(1) + ' %').join(', ');
  ok('part des tirages où chacun est premier, entre 19 et 21 %', order.every((id) => Math.abs(count[id][0] / n - 0.2) < 0.01), firsts);

  // 2. accueil : même ordre, fiches de même structure, aucun résultat du modèle
  dm.go('accueil'); await wait(60);
  inOrder('accueil : les fiches suivent le tirage', '#cands article[data-id]');
  const cards = [...document.querySelectorAll('#cands article[data-id]')];
  const sig = (c) => [...c.querySelectorAll('*')].map((e) => e.tagName + '.' + e.className).join('|');
  ok('accueil : les cinq fiches ont la même structure', cards.length === 5 && cards.every((c) => sig(c) === sig(cards[0])));
  ok('accueil : aucun chiffre sur les fiches, ni sondage ni résultat ni élément de programme', cards.every((c) => c.querySelectorAll('dl, dd, p, .num, .first, .bar, .barw').length === 0 && !/\d/.test(c.textContent)));
  // les couleurs suivent le rang du tirage : aucune teinte n'appartient à un candidat
  const cols = cards.map((c) => c.style.getPropertyValue('--c').trim().toUpperCase());
  ok('accueil : les couleurs suivent le rang du tirage, sans vert ni rouge', cols.length === 5 && cols.every((c, i) => c === dm.palette[i]), cols.join(' '));

  // 3. un monde
  dm.go('monde');
  if (dm.state.world === null) document.getElementById('newworld')?.click();
  await until(() => ids('#bilan thead th[data-id]').length === 5, 8000);
  inOrder('un monde : les boutons de candidat suivent le tirage', '#chips-monde .chip');
  inOrder('un monde : les colonnes du tableau suivent le tirage', '#bilan thead th[data-id]');
  ok('un monde : aucune valeur mise en avant dans le tableau', document.querySelectorAll('#bilan .first, #bilan .best, #bilan b, #bilan strong').length === 0);

  // 4. l'éventail
  dm.go('eventail'); await wait(120);
  inOrder('éventail : les boutons de candidat suivent le tirage', '#chips-eventail .chip');
  inOrder('éventail : les lignes du graphique suivent le tirage, sans tri', '#strips text.rowlabel');
  inOrder('éventail : colonnes du tableau deux à deux', '#pairs thead th[data-id]');
  inOrder('éventail : lignes du tableau deux à deux', '#pairs tbody tr[data-id]');

  // 5. programmes
  dm.go('programmes'); await wait(60);
  inOrder('programmes : les boutons de candidat suivent le tirage', '#chips-prog .chip');

  // 6. barèmes : rien sans barème
  dm.go('bareme'); dm.setWeights({}); await wait(60);
  ok('barèmes : sans barème, aucun classement n\'est affiché', document.getElementById('podium').children.length === 0, document.getElementById('podium-cap').textContent.slice(0, 60));
  // les classements calculés par la page restent repliés tant que le lecteur ne les ouvre pas
  const folds = [...document.querySelectorAll('#v-bareme details.fold')];
  const touched = !!dm.state.foldsTouched, shut = touched || folds.every((d) => !d.open);
  ok('barèmes : les classements calculés par la page sont repliés à l\'ouverture', folds.length === 3 && shut && ['single', 'themes', 'best'].every((id) => document.getElementById(id).closest('details.fold')), touched ? 'vous en avez ouvert un : seul l\'emplacement est contrôlé' : '');
  ok('barèmes : aucun barème « tous critères » parmi ceux que la page construit', ![...document.querySelectorAll('#presets button, #themes tbody tr')].some((e) => /tous les crit/i.test(e.textContent)));
  inOrder('barèmes : colonnes du tableau à un critère', '#single thead th[data-id]');
  inOrder('barèmes : colonnes du tableau thématique', '#themes thead th[data-id]');
  inOrder('barèmes : les fiches par candidat suivent le tirage', '#best article[data-id]');
  const best = [...document.querySelectorAll('#best article[data-id]')];
  const labs = (c) => [...c.querySelectorAll('.lab')].map((e) => e.textContent).join('|');
  ok('barèmes : les cinq fiches ont les mêmes rubriques', best.length === 5 && best.every((c) => labs(c) === labs(best[0])), best[0] ? labs(best[0]) : '');
  const marks = [...document.querySelectorAll('.first')];
  ok('une valeur n\'est encadrée que dans un tableau replié dont chaque ligne est un barème', marks.every((e) => e.closest('#single, #themes') && e.closest('details.fold')), `${marks.length} cases encadrées`);
  const ready = await until(() => dm.ready());
  if (ready) {
    dm.setWeights({ debt: -1 }); await wait(60);
    const pod = ids('#podium [data-id]');
    ok('barèmes : avec un barème, les cinq candidats sont classés', pod.length === 5 && order.every((id) => pod.includes(id)), pod.join(', '));
    dm.setWeights({}); await wait(60);
    ok('barèmes : le barème effacé, le classement disparaît', document.getElementById('podium').children.length === 0);
  } else ok('barèmes : mondes calculés à temps pour le test du classement', false, 'calcul trop long');

  // 7. repères techniques : nulle part hors de l'onglet Méthode
  const all = ids('[data-id]');
  ok('aucun repère technique dans une liste de candidats', !all.some((id) => TECH.includes(id)), `${all.length} éléments contrôlés`);
  const leak = ['v-accueil', 'v-monde', 'v-eventail', 'v-bareme', 'v-programmes'].filter((v) => /tendanciel|inchang|législation constante/i.test(document.getElementById(v)?.textContent || ''));
  ok('le tendanciel n\'est cité que dans l\'onglet Méthode', leak.length === 0, leak.join(', '));
  const notes = [...document.querySelectorAll('.order-note')].map((e) => e.textContent);
  ok('l\'ordre tiré est écrit sur la page, partout le même', notes.length >= 3 && notes.every((t) => t === notes[0] && t.length > 20), notes[0] || '');

  dm.setWeights(w0);
  dm.go((hash0 || '#accueil').slice(1));
  return { ok: rows.every((r) => r.ok), passed: rows.filter((r) => r.ok).length, total: rows.length, order, rows };
}
