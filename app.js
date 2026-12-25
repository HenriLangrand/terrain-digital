{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, etroit = matchMedia('(max-width:860px)');
const fr = n => Math.round(n).toLocaleString('fr-FR'), borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), doux = v => v * v * (3 - 2 * v);
const HOT = '#ff4f1f', ENCRE = '#0e1012';

/* ========== CONTENU À PERSONNALISER ========== */
const RESULTATS = [
  { n: 'Plus de trafic', r: 'Être trouvé par les bonnes personnes, puis publier régulièrement sans y passer ses journées.',
    p: [['RRACKS', 'Refonte du site, référencement naturel, contenus et campagnes en ligne. Trafic et ventes en hausse.', ['Site web', 'SEO', 'Contenus', 'Publicité en ligne']],
        ['Agents SEO', 'Système qui analyse les pages concurrentes, améliore les articles et les envoie vers WordPress.', ['SEO', 'Agents IA', 'WordPress']],
        ['Contenus', 'Agents qui déclinent un même sujet en article, post LinkedIn et post X.', ['Agents IA', 'Blog', 'LinkedIn', 'X']]] },
  { n: 'Plus de clients', r: 'Transformer les contacts en rendez-vous, sans en perdre en route.',
    p: [['Palm.ai', 'Tunnel de vente construit de bout en bout, séquences automatisées dans HubSpot, prospection et salons.', ['CRM', 'HubSpot', 'Automatisation', 'Prospection']],
        ['AlloBrain', 'CRM et pipeline remis à plat, processus de vente automatisé, suivi des opportunités centralisé.', ['CRM', 'Automatisation', 'Suivi commercial']]] },
  { n: 'Plus de ventes', r: 'Une offre plus claire, des supports convaincants et un achat plus simple.',
    p: [['LVH', 'Offre d’une PME repensée pour la différencier sur un marché saturé, avec prototype et plan d’action.', ['Stratégie', 'Offre', 'Prototype']],
        ['Palm.ai', 'Démonstrations, propositions, argumentaires et modèles de retour sur investissement.', ['Démonstrations', 'Supports de vente', 'Calcul du ROI']],
        ['E-commerce', 'Boutiques Shopify lancées et optimisées, de l’acquisition au service client.', ['Site e-commerce', 'Shopify', 'Acquisition']]] },
  { n: 'Plus de temps', r: 'Retirer des journées ce qui se répète.',
    p: [['Toyota', '40 minutes gagnées par jour et par chef d’équipe grâce aux routines digitalisées.', ['Logiciel', 'Digitalisation', 'Formation']],
        ['Bon Lundi', 'Podcast produit et mis en ligne automatiquement, 35 épisodes en ligne en décembre 2026.', ['Podcast', 'Automatisation', 'IA']],
        ['Assistant vocal', 'Agent qui lit et rédige les e-mails, gère l’agenda et les tâches depuis un message audio.', ['Agent IA', 'E-mails', 'Agenda']]] },
  { n: 'Plus de fiabilité', r: 'Moins d’oublis, moins de ressaisies, une seule façon de faire.',
    p: [['Gestion locative', 'Virements rapprochés des loyers attendus, impayés signalés, relances préparées.', ['Application', 'Automatisation', 'Documents PDF']],
        ['Toyota', 'Un standard commun à la place d’une méthode différente par atelier.', ['Logiciel', 'Processus', 'Guide d’utilisation']],
        ['Maraudes', 'Rappels automatiques et contrôle de ce qui manque avant chaque sortie.', ['Application', 'Automatisation']]] },
  { n: 'Plus d’autonomie', r: 'Des équipes qui utilisent l’outil, et qui savent le faire évoluer.',
    p: [['Toyota', 'Plus de 250 utilisateurs accompagnés dans 26 services, avec des administrateurs formés sur place.', ['Formation', 'Conduite du changement', 'Support']],
        ['Palm.ai', 'Formation des utilisateurs, documentation et intégration d’un commercial.', ['Formation', 'Documentation']]] },
  { n: 'Plus de clarté', r: 'Des chiffres à jour pour décider, sans avoir à les réclamer.',
    p: [['Palm.ai', 'Tableaux de bord de pilotage commercial et objectifs trimestriels.', ['Tableaux de bord', 'HubSpot', 'Objectifs']],
        ['AlloBrain', 'Suivi client centralisé et préparation du comité d’investissement.', ['CRM', 'Reporting']]] },
  { n: 'Un outil sur mesure', r: 'Quand rien sur le marché ne correspond à votre façon de travailler.',
    p: [['Maraudes', 'Plateforme web et mobile pour associations, conçue et développée de A à Z.', ['Site web', 'Application mobile', 'Base de données']],
        ['RockLean', 'Agent IA d’équipe dans Slack et WhatsApp, avec une mémoire partagée.', ['Agent IA', 'Slack', 'WhatsApp']],
        ['Tournois°', 'Logiciels de tournois et générateur de feuilles de match en PDF.', ['Logiciel', 'Génération de PDF']]] }
];
const FONCTIONS = [
  { n: 'Commercial', i: ['Formulaire', 'E-mail', 'Appel'], c: 'Qualifie la demande et prépare la proposition', h: 'Vous validez le prix', o: ['Contact enregistré', 'Offre envoyée', 'Relance prévue'] },
  { n: 'Relation client', i: ['Messages', 'Avis', 'Réseaux'], c: 'Identifie le sujet et rédige une réponse à votre ton', h: 'Vous relisez les cas sensibles', o: ['Réponse envoyée', 'Historique à jour', 'Synthèse du mois'] },
  { n: 'Finance', i: ['Factures', 'Relevé bancaire', 'Reçus'], c: 'Lit, classe et rapproche chaque document', h: 'Vous tranchez les écarts', o: ['Paiements pointés', 'Relances prêtes', 'Dossier comptable'] },
  { n: 'Équipe', i: ['Absences', 'Horaires', 'Demandes'], c: 'Met le planning à jour et propose une solution', h: 'Vous choisissez l’option', o: ['Planning à jour', 'Équipe prévenue', 'Suivi archivé'] },
  { n: 'Opérations', i: ['Terrain', 'Stocks', 'Commandes'], c: 'Contrôle les données et signale les écarts', h: 'Vous fixez les priorités', o: ['Actions confiées', 'Stock anticipé', 'Rapport généré'] },
  { n: 'Marketing', i: ['Idées', 'Photos', 'Actualités'], c: 'Décline un sujet en contenus adaptés à chaque canal', h: 'Vous approuvez la publication', o: ['Site', 'Newsletter', 'Réseaux'] }
];

/* ========== TOILE : taille, densité, pause hors écran ========== */
function toile(boite, dessine) {
  const cv = boite.querySelector('canvas'), cx = cv.getContext('2d'); let W = 0, H = 0, vu = false, id = 0;
  const image = t => { cx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); cx.clearRect(0, 0, W, H); dessine(cx, W, H, t); };
  const tour = t => { id = 0; if (!vu || !W || !H) return; image(t); if (!calm) id = requestAnimationFrame(tour); };
  const lance = () => { if (!id) id = requestAnimationFrame(tour); };
  new ResizeObserver(() => {
    W = boite.clientWidth; H = boite.clientHeight; if (!W || !H) return;
    const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; image(performance.now()); lance();
  }).observe(boite);
  new IntersectionObserver(e => { vu = e[e.length - 1].isIntersecting; if (vu) lance(); }).observe(boite);
  return lance;
}

/* ========== OUVERTURE : du désordre à l'ordre ========== */
{
  const N = 46, alea = k => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const fils = Array.from({ length: N }, (_, i) => ({ d: alea(i), a: alea(i + 90) * 6.28, b: alea(i + 180) * 6.28, f: 1.4 + alea(i + 270) * 2.6, v: .05 + alea(i + 360) * .05, q: alea(i + 450), hot: i % 9 === 4 }));
  let seuil = calm ? .5 : 1.15, souris = null; const boite = $('#threads');
  const y = (f, i, u, t, H) => {
    const fin = H * (.1 + .8 * i / (N - 1)), o = doux(borne((u - seuil + .17) / .34));
    const brut = H * (.5 + (f.d - .5) * .72 + .2 * Math.sin(u * f.f * 3.4 + f.a + t * .00022) + .12 * Math.sin(u * f.f * 8 + f.b - t * .00031));
    return brut + (fin - brut) * o;
  };
  boite.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const z = boite.getBoundingClientRect(); souris = borne((e.clientX - z.left) / z.width, .16, .84); } });
  boite.addEventListener('pointerleave', () => souris = null);
  toile(boite, (c, W, H, t) => {
    const cible = souris ?? .5 + Math.sin(t * .00025) * .05 - borne(scrollY / (innerHeight * .9)) * .62;
    if (!calm) seuil += (cible - seuil) * .035;
    const pas = Math.max(6, W / 160);
    fils.forEach((f, i) => {
      c.beginPath(); for (let x = 0; x <= W + pas; x += pas) c.lineTo(x, y(f, i, x / W, t, H));
      c.strokeStyle = f.hot ? HOT : ENCRE; c.globalAlpha = f.hot ? .95 : .3; c.lineWidth = f.hot ? 1.5 : 1; c.stroke();
    });
    c.globalAlpha = 1;
    fils.forEach((f, i) => {
      if (i % 3 && !f.hot) return;
      const u = (f.q + t * .001 * f.v) % 1; c.beginPath(); c.arc(u * W, y(f, i, u, t, H), f.hot ? 4 : 2.6, 0, 7); c.fillStyle = f.hot ? HOT : ENCRE; c.fill();
    });
  });
}

/* ========== RÉSULTATS : une même matière, huit formes ========== */
const M = 480; let ratio = 2, choix = 0;
const cadre = (u, x, y, w, h) => {
  const a = w * ratio, p = u * 2 * (a + h);
  return p < a ? [x + p / ratio, y] : p < a + h ? [x + w, y + p - a] : p < 2 * a + h ? [x + w - (p - a - h) / ratio, y + h] : [x, y + h - (p - 2 * a - h)];
};
const FORMES = [
  /* trafic : courbe qui monte */ i => { const u = (i % 40) / 39, r = Math.floor(i / 40) / 11, h = .1 + .64 * u ** 2.1; return [.1 + .8 * u, .88 - h * r, r === 1]; },
  /* clients : entonnoir */ i => { const u = (i * .618034) % 1, w = .38 * (1 - doux(borne(u * 1.35))) + .025; return [.08 + .84 * u, .5 + ((i * .7548) % 1 - .5) * 2 * w, u > .76]; },
  /* ventes : barres */ i => { const b = i % 8, n = Math.floor(i / 8), h = .16 + b * .085; return [.12 + b * .1 + (n % 5) * .0125, .88 - Math.floor(n / 5) / 11 * h, b === 7]; },
  /* temps : horloge */ i => {
    if (i < 300) { const a = (i % 100) / 100 * 6.283, r = [.4, .37, .34][Math.floor(i / 100)]; return [.5 + r * Math.cos(a) / ratio, .5 + r * Math.sin(a), false]; }
    if (i < 360) { const a = (i % 12) / 12 * 6.283, r = .3 - Math.floor((i - 300) / 12) * .01; return [.5 + r * Math.cos(a) / ratio, .5 + r * Math.sin(a), false]; }
    const g = i < 420, a = g ? -1.57 : .35, r = (i % 60) / 60 * (g ? .27 : .19); return [.5 + r * Math.cos(a) / ratio, .5 + r * Math.sin(a), true];
  },
  /* fiabilité : grille */ i => { const l = Math.floor(i / 30); return [.1 + (i % 30) / 29 * .8, .14 + l / 15 * .72, l === 7]; },
  /* autonomie : réseau de groupes */ i => { const g = i % 26, b = g * 2.39996, R = .38 * Math.sqrt((g + .5) / 26), k = Math.floor(i / 26), a = k * .349, r = k ? .035 + (k % 2) * .012 : 0; return [.5 + (R * Math.cos(b) * 1.7 + r * Math.cos(a)) / ratio, .5 + R * Math.sin(b) + r * Math.sin(a), k === 0]; },
  /* visibilité : trois courbes lisibles */ i => { const s = i % 3, u = Math.floor(i / 3) / 159; return [.08 + .84 * u, .5 + (s - 1) * .2 - .13 * Math.sin(u * 7 + s * 1.7) - .12 * (u - .5), s === 1]; },
  /* sur mesure : interface */ i => i < 200 ? [...cadre(i / 200, .16, .12, .68, .76), false] : i < 260 ? [.16 + (i - 200) / 60 * .68, .25, false] : i < 330 ? [...cadre((i - 260) / 70, .2, .33, .16, .47), false] : i < 410 ? [...cadre((i - 330) / 80, .41, .33, .39, .22), true] : [...cadre((i - 410) / 70, .41, .61, .39, .19), false]
];
const pts = Array.from({ length: M }, () => ({ x: .5, y: .5, c: 0, r: .045 + Math.random() * .06 })), ecran = $('#rcanvas');
const relance = toile(ecran, (c, W, H, t) => {
  ratio = W / H; const f = FORMES[choix];
  pts.forEach((p, i) => {
    const [x, y, h] = f(i), k = calm ? 1 : p.r; p.x += (x - p.x) * k; p.y += (y - p.y) * k; p.c += ((h ? 1 : 0) - p.c) * k;
    c.beginPath(); c.arc(p.x * W, p.y * H + (calm ? 0 : Math.sin(t * .0012 + i * .7) * .45), 1.5 + p.c * .9, 0, 7);
    c.fillStyle = p.c > .5 ? HOT : '#fff'; c.globalAlpha = .62 + p.c * .38; c.fill();
  });
  c.globalAlpha = 1;
});
const fiche = d => `<div class="proj"><p style="--i:0">${d.r}</p><ul>${d.p.map(([a, b, tags], i) => `<li style="--i:${i + 1}"><b>${a}</b><div>${b}<ul class="tags" aria-label="Concrètement">${tags.map(x => `<li>${x}</li>`).join('')}</ul></div></li>`).join('')}</ul></div>`;
$('#rlist').innerHTML = RESULTATS.map((d, i) => `<li class="r"><button type="button" aria-controls="b-${i}">${d.n}</button><div class="body" id="b-${i}"><div>${fiche(d)}</div></div></li>`).join('');
const lis = $$('#rlist .r');
function placer() {
  if (etroit.matches) { const p = lis[choix].querySelector('.proj'); if (ecran.parentNode !== p) p.prepend(ecran); }
  else if (ecran.parentNode !== $('#rpanel')) $('#rpanel').prepend(ecran);
}
function choisir(i, basculer) {
  const ouvert = lis[i].classList.contains('on'), ferme = basculer && etroit.matches && ouvert;
  if (ouvert && !ferme) return;
  choix = i; lis.forEach((l, k) => { const on = k === i && !ferme; l.classList.toggle('on', on); l.firstChild.setAttribute('aria-expanded', on); });
  $('#rtext').innerHTML = fiche(RESULTATS[i]); $('#rtext .proj').classList.add('new'); placer(); relance();
}
let delai; lis.forEach((l, i) => {
  const b = l.firstChild;
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !etroit.matches) { clearTimeout(delai); delai = setTimeout(() => choisir(i), 70); } });
  b.addEventListener('pointerleave', () => clearTimeout(delai));
  b.addEventListener('focus', () => { if (!etroit.matches) choisir(i); });
  b.addEventListener('click', () => {
    choisir(i, true);
    if (etroit.matches && l.classList.contains('on')) setTimeout(() => { const h = b.getBoundingClientRect().top; if (h < 60) scrollTo({ top: scrollY + h - 70, behavior: calm ? 'auto' : 'smooth' }); }, 520);
  });
});
etroit.addEventListener('change', () => { if (!etroit.matches) { lis[choix].classList.add('on'); lis[choix].firstChild.setAttribute('aria-expanded', true); } placer(); });
choisir(0);

/* ========== PHRASE ========== */
$('#phrase').innerHTML = $('#phrase').textContent.split(' ').map((m, i) => `<span style="--i:${i}">${m}</span>`).join(' ');

/* ========== SYSTÈME PAR FONCTION ========== */
let fonction = 0; const sys = $('#system'), liens = $('#liens');
$('#tabs').innerHTML = FONCTIONS.map((f, i) => `<button type="button" role="tab" id="t-${i}" aria-controls="system">${f.n}</button>`).join('');
/* position sans tenir compte des animations d'entrée */
const pos = e => { let x = 0, y = 0, n = e; while (n && n !== sys) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y, w: e.offsetWidth, h: e.offsetHeight }; };
function tracer() {
  const v = etroit.matches, bord = (e, fin) => { const r = pos(e); return v ? [r.x + r.w / 2, r.y + (fin ? r.h : 0)] : [r.x + (fin ? r.w : 0), r.y + r.h / 2]; };
  const courbe = ([a, b], [c, d]) => v ? `M${a} ${b}C${a} ${(b + d) / 2} ${c} ${(b + d) / 2} ${c} ${d}` : `M${a} ${b}C${(a + c) / 2} ${b} ${(a + c) / 2} ${d} ${c} ${d}`;
  const coeur = $('.core'), hum = $('.human'), L = [];
  [...$('#s-in').children].forEach((e, i) => L.push([courbe(bord(e, 1), bord(coeur)), i * .25]));
  L.push([courbe(bord(coeur, 1), bord(hum)), 1.35]);
  [...$('#s-out').children].forEach((e, i) => L.push([courbe(bord(hum, 1), bord(e)), 2.3 + i * .15]));
  liens.innerHTML = L.map(([d, t]) => `<path d="${d}"/><path class="p" pathLength="100" d="${d}" style="--d:${t}"/>`).join('');
}
function afficher(i, focus) {
  fonction = (i + FONCTIONS.length) % FONCTIONS.length; const f = FONCTIONS[fonction], puces = (a, k) => a.map((x, n) => `<div class="chip swap" style="--i:${n + k}">${x}</div>`).join('');
  $$('#tabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === fonction); b.tabIndex = k === fonction ? 0 : -1; });
  sys.setAttribute('aria-labelledby', 't-' + fonction);
  $('#s-in').innerHTML = puces(f.i, 0); $('#s-out').innerHTML = puces(f.o, 5);
  $('#s-core').innerHTML = `<span class="swap" style="--i:3">${f.c}</span>`; $('#s-human').innerHTML = `<span class="swap" style="--i:4">${f.h}</span>`;
  if (focus) $('#t-' + fonction).focus(); tracer();
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) afficher($$('#tabs button').indexOf(b)); });
$('#tabs').addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); afficher(fonction + s, true); } });
afficher(0); new ResizeObserver(tracer).observe(sys); document.fonts?.ready.then(tracer);

/* ========== TOYOTA ========== */
const pt = $('#dots'); pt.innerHTML = Array.from({ length: 250 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
if (!calm) pt.addEventListener('pointermove', e => {
  const z = pt.getBoundingClientRect(), x = (e.clientX - z.left) / z.width * 25, y = (e.clientY - z.top) / z.height * 10;
  [...pt.children].forEach((d, i) => d.classList.toggle('h', Math.hypot(i % 25 + .5 - x, Math.floor(i / 25) + .5 - y) < 2.1));
});
pt.addEventListener('pointerleave', () => $$('#dots .h').forEach(d => d.classList.remove('h')));

/* ========== LOYERS (noms fictifs) ========== */
$('#match').innerHTML = '<p class="note">Exemple avec des noms et montants fictifs</p>' + [['VIR M DURAND LOYER', 'Durand, 640 €', 'Payé'], ['VIR INST BERNARD C', 'Bernard, 590 €', 'Payé'], ['VIR CAF ALLOC LOGT', 'Martin, 304 € sur 480 €', 'Partiel'], ['VIR COLOC LEROY PETIT', 'Leroy et Petit, 820 €', 'Payé'], ['Aucun virement', 'Moreau, 510 €', 'À relancer']]
  .map(([a, b, s], i) => `<div class="row ${s === 'À relancer' ? 'ko' : ''}" style="--i:${i}"><span>${a}</span><u></u><b>${b}</b><em>${s}</em></div>`).join('');

/* ========== COMPTEURS ET ENTRÉES ========== */
const suivi = new Map();
function compter(el, vers, ms = 600) {
  if (calm) { el.textContent = fr(vers); return; }
  const de = suivi.get(el)?.v ?? 0, t0 = performance.now(), s = { v: de }; suivi.set(el, s);
  const pas = t => { if (suivi.get(el) !== s) return; const k = borne((t - t0) / ms); s.v = de + (vers - de) * (1 - (1 - k) ** 4); el.textContent = fr(s.v); if (k < 1) requestAnimationFrame(pas); };
  requestAnimationFrame(pas);
}
const vue = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; vue.unobserve(e.target); e.target.id === 'forty' ? compter(e.target, 40, 1600) : e.target.classList.add('play'); }), { threshold: .35 });
['#dots', '#forty', '.case.flip'].forEach(s => vue.observe($(s)));

/* ========== CALCUL ========== */
function calcule() {
  const [h, p, c] = ['h', 'p', 'c'].map(k => { const i = $('#c-' + k); i.style.setProperty('--v', (i.value - i.min) / (i.max - i.min) * 100 + '%'); return +i.value; }), g = h * p * 47;
  $('#o-h').textContent = h + ' h'; $('#o-p').textContent = p; $('#o-c').textContent = c + ' €';
  compter($('#r-h'), g, 450); compter($('#r-e'), g * c, 450);
}

/* ========== AGENDA : relié à Google Agenda par le script du dossier agenda-google ========== */
const AGENDA_URL = 'https://script.google.com/macros/s/AKfycby64D_O7gCkYr3oLbrw8f-s0eFdCTEzEMxmiWjY4bqtqcTLq-S9k-RCNdj1gUUlOLo/exec'; /* adresse du script, se termine par /exec. Vide : créneaux d'exemple */
{
  const TZ = 'Europe/Paris', format = o => new Intl.DateTimeFormat('fr-FR', { timeZone: TZ, ...o });
  const cleF = new Intl.DateTimeFormat('sv-SE', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }), cle = d => cleF.format(d);
  const heure = d => format({ hour: 'numeric', minute: '2-digit' }).format(d).replace(':', ' h ').replace(/ h 00$/, ' h');
  const long = d => format({ weekday: 'long', day: 'numeric', month: 'long' }).format(d), midi = k => new Date(k + 'T12:00:00Z');
  const rv = $('#rv'), jours = new Map(); let mois = '', jour = '', choisi = null, pret = false;
  const erreur = t => { $('#rv-erreur').innerHTML = t ? t + ' <a href="mailto:contact@terraindigital.fr">contact@terraindigital.fr</a> ou <a href="tel:+33652921276">06&nbsp;52&nbsp;92&nbsp;12&nbsp;76</a>.' : ''; };
  const exemples = () => {
    const r = [], d0 = new Date(); d0.setUTCHours(0, 0, 0, 0);
    for (let i = 1; i < 36; i++) for (let m = 480; m < 1020; m += 30) {
      const d = new Date(d0.getTime() + i * 864e5 + m * 6e4); if (d.getUTCDay() % 6 && (m < 660 || m >= 720) && (i * 7 + m / 30) % 5 > 1) r.push(d.toISOString());
    }
    return r;
  };
  async function appel(corps) {
    if (!AGENDA_URL) { await new Promise(r => setTimeout(r, 500)); return corps ? { ok: true, demo: true } : { creneaux: exemples() }; }
    const r = await fetch(AGENDA_URL, { credentials: 'omit', signal: AbortSignal.timeout(25000), ...(corps && { method: 'POST', body: JSON.stringify(corps) }) });
    return r.json();
  }
  function etape(n, titre, focus) {
    rv.dataset.etape = n; $('#rv-choix').hidden = n !== 1; $('#rv-form').hidden = n !== 2; $('#rv-fin').hidden = n !== 3; $('#rv-titre').textContent = titre;
    if (focus) { $('#rv-titre').focus({ preventScroll: true }); setTimeout(() => { const h = rv.getBoundingClientRect().top; if (h < 60 || h > innerHeight * .6) scrollTo({ top: scrollY + h - 84, behavior: calm ? 'auto' : 'smooth' }); }, 60); }
  }
  function dessineMois(sens = 0) {
    const [a, m] = mois.split('-').map(Number), vide = ((new Date(Date.UTC(a, m - 1, 1)).getUTCDay() || 7) - 1), nb = new Date(Date.UTC(a, m, 0)).getUTCDate(), toutes = [...jours.keys()];
    const nom = format({ month: 'long', year: 'numeric' }).format(midi(mois + '-15')); $('#rv-mois').textContent = nom[0].toUpperCase() + nom.slice(1);
    $('#rv-jours').innerHTML = '<span></span>'.repeat(vide) + Array.from({ length: nb }, (_, i) => {
      const k = `${mois}-${String(i + 1).padStart(2, '0')}`;
      return jours.has(k) ? `<button type="button" data-jour="${k}" aria-label="${long(midi(k))}" aria-pressed="${k === jour}">${i + 1}</button>` : `<span>${i + 1}</span>`;
    }).join('');
    $('#rv-prec').disabled = mois <= toutes[0].slice(0, 7); $('#rv-suiv').disabled = mois >= toutes[toutes.length - 1].slice(0, 7);
    if (sens && !calm) $('#rv-jours').animate([{ opacity: 0, transform: `translateX(${sens * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function dessineHeures() {
    const l = jours.get(jour), bloc = (t, a) => a.length ? `<p>${t}</p><div>${a.map((d, i) => `<button type="button" class="swap" style="--i:${i}" data-iso="${d.toISOString()}">${heure(d)}</button>`).join('')}</div>` : '';
    h = d => +format({ hour: 'numeric', hourCycle: 'h23' }).formatToParts(d).find(p => p.type === 'hour').value, j = long(midi(jour));
    $('#rv-heures').innerHTML = `<b>${j[0].toUpperCase() + j.slice(1)}</b>` + [['Matin', 0, 12], ['Midi', 12, 13], ['Après-midi', 13, 17], ['Fin de journée', 17, 24]].map(([t, a, b]) => bloc(t, l.filter(d => h(d) >= a && h(d) < b))).join('');
  }
  async function charger() {
    rv.classList.add('attente'); erreur('');
    try {
      const d = await appel(); if (!Array.isArray(d.creneaux)) throw 0;
      jours.clear(); d.creneaux.map(x => new Date(x)).sort((a, b) => a - b).forEach(x => { const k = cle(x); jours.has(k) ? jours.get(k).push(x) : jours.set(k, [x]); });
      if (!jours.size) { rv.classList.add('ferme'); erreur('Aucun créneau libre en ce moment. Écrivez-moi à'); return; }
      rv.classList.remove('ferme'); if (!jours.has(jour)) jour = jours.keys().next().value; mois = jour.slice(0, 7); dessineMois(); dessineHeures(); pret = true;
    } catch { rv.classList.add('ferme'); erreur('L’agenda ne répond pas. Écrivez-moi à'); }
    finally { rv.classList.remove('attente'); }
  }
  const bouge = n => { const [a, m] = mois.split('-').map(Number); mois = new Date(Date.UTC(a, m - 1 + n, 15)).toISOString().slice(0, 7); dessineMois(n); };
  $('#rv-prec').addEventListener('click', () => bouge(-1)); $('#rv-suiv').addEventListener('click', () => bouge(1));
  $('#rv-jours').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; jour = b.dataset.jour;
    $$('#rv-jours button').forEach(x => x.setAttribute('aria-pressed', x === b)); dessineHeures();
    if (etroit.matches) { const h = $('#rv-heures').getBoundingClientRect(); if (h.top > innerHeight - 220) scrollBy({ top: h.top - innerHeight * .45, behavior: calm ? 'auto' : 'smooth' }); }
  });
  $('#rv-heures').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; choisi = new Date(b.dataset.iso); erreur('');
    const t = `${long(choisi)} à ${heure(choisi)}`; $('#rv-recap').textContent = t[0].toUpperCase() + t.slice(1); etape(2, 'Vos coordonnées', true);
  });
  $('#rv-modif').addEventListener('click', () => { erreur(''); etape(1, 'Choisissez votre créneau', true); });
  $('#rv-form').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('#rv-envoi'); if (b.disabled) return; b.disabled = true; b.textContent = 'Réservation en cours'; erreur('');
    const v = i => $(i).value.trim(), mail = v('#f-mail');
    try {
      const r = await appel({ debut: choisi.toISOString(), nom: v('#f-nom'), entreprise: v('#f-ent'), email: mail, sujet: v('#f-sujet'), site: v('#rv-site') });
      if (r.ok) {
        $('#rv-date').textContent = $('#rv-recap').textContent;
        $('#rv-suite').textContent = r.demo ? 'Ceci est un aperçu : aucun rendez-vous n’a été enregistré.' : `L’invitation et le lien de visio arrivent à ${mail}. Si vous ne les voyez pas, regardez dans vos indésirables.`;
        $('#rv-form').reset(); try { ['f-nom', 'f-ent', 'f-mail', 'f-sujet'].forEach(i => sessionStorage.removeItem('v2-' + i)); } catch {}
        etape(3, r.demo ? 'Aperçu de la confirmation' : 'C’est réservé', true);
      } else if (r.erreur === 'pris') { etape(1, 'Ce créneau vient d’être pris', true); await charger(); }
      else if (r.erreur === 'champs') erreur('Vérifiez votre nom et votre e-mail. Si le problème continue, écrivez-moi à');
      else erreur('La réservation n’a pas abouti. Écrivez-moi à');
    } catch { erreur('Je n’ai pas reçu de confirmation. Vérifiez vos e-mails avant de réessayer, ou écrivez-moi à'); }
    b.disabled = false; b.textContent = 'Réserver cet échange';
  });
  $('#rv-demo').hidden = !!AGENDA_URL;
  const approche = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { approche.disconnect(); if (!pret) charger(); } }, { rootMargin: '900px' }); approche.observe(rv);
}
$$('input:not(#rv-site),textarea').forEach(i => { try { const v = sessionStorage.getItem('v2-' + i.id); if (v) i.value = v; i.addEventListener('input', () => sessionStorage.setItem('v2-' + i.id, i.value)); } catch {} });
$('#form-calc').addEventListener('input', calcule); calcule();

/* ========== NAVIGATION ========== */
const menu = $('#menu'), nav = $('#nav'), dock = $('#dock');
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
addEventListener('keydown', e => { if (e.key === 'Escape') menu.open = false; });
addEventListener('pointerdown', e => { if (!menu.contains(e.target)) menu.open = false; });
const defile = () => { nav.classList.toggle('solid', scrollY > 10); dock.classList.toggle('on', $('.hero').getBoundingClientRect().bottom < 0 && $('#contact').getBoundingClientRect().top > innerHeight * .8); };
addEventListener('scroll', defile, { passive: true }); addEventListener('resize', defile); defile();
}
