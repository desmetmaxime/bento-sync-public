import { createHash, randomBytes, randomInt } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';

// Local rendering of the public Worker with fictional records only.
// No network access, production bindings, or stored credentials.
const root = new URL('../docs/demo/', import.meta.url);
await mkdir(root, { recursive: true });
const code = String(randomInt(100000, 1000000));
const saved = new Map();
const env = {
  BENTO_SYNC_PASSWORD_SHA256: createHash('sha256').update(code).digest('hex'),
  BENTO_SYNC_SESSION_KEY: randomBytes(32).toString('hex'),
  BUCKET: {
    async get(key) {
      return saved.has(key) ? { text: async () => saved.get(key) } : null;
    },
    async put(key, value) { saved.set(key, String(value)); },
    async delete(key) { saved.delete(key); }
  }
};
const login = await worker.fetch(new Request('https://demo.invalid/login', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: 'code=' + code
}), env);
assert.equal(login.status, 303);
const cookie = login.headers.get('set-cookie').split(';')[0];
const list = [
  ['atlas', 'Prototype', 'Le carnet de randonnée fonctionne. Les cartes hors ligne restent à tester.', 'Tester la carte en mode avion.', ['Choisir le parcours', 'Créer le carnet', 'Préparer les cartes', 'Tester en mode avion', 'Vérifier la licence de la carte', 'Inviter les randonneurs'], 3, ['Licence de la carte à vérifier.'], ['Un itinéraire pilote et dix randonneurs.']],
  ['canopee', 'Préparation', 'Le numéro zéro du journal du jardin partagé est en préparation.', 'Rédiger la rubrique des semis.', ['Définir les rubriques', 'Collecter les dates', 'Rédiger le numéro zéro', 'Relire et envoyer'], 2, [], ['Format mensuel.']],
  ['escale', 'Sélection', 'La salle est réservée. Les tirages restent à sélectionner.', 'Choisir les douze photos de l’exposition.', ['Réserver une salle', 'Sélectionner les photos', 'Faire les tirages', 'Accrocher les cadres'], 1, ['Longueur disponible du mur à confirmer.'], ['Douze tirages.']],
  ['boussole', 'Organisation', 'Deux parcours de marche sont prêts à être comparés.', 'Comparer les deux parcours.', ['Lister les sentiers', 'Comparer les parcours', 'Vérifier la météo', 'Confirmer la sortie'], 1, [], ['Une sortie accessible aux débutants.']],
  ['lanterne', 'Écriture', 'Le court métrage sur les nuits au phare a son synopsis.', 'Repérer les lieux de tournage.', ['Écrire le scénario', 'Repérer les lieux', 'Tourner les scènes', 'Monter le film'], 1, ['Autorisation de tournage à obtenir.'], ['Court métrage de cinq minutes.']]
];
const ids = list.map(x => x[0]);
function seed(updated) {
  saved.clear();
  for (const [id, phase, summary, action, titles, count, blockers, decisions] of list) {
    const changed = updated && id === 'atlas';
    const done = changed ? count + 1 : count;
    const record = {
      schema_version: '1.0', project_id: id,
      as_of: changed ? '2026-01-16T10:00:00Z' : '2026-01-15T10:00:00Z',
      source_label: 'Démonstration — données fictives',
      phase, summary: changed ? 'La carte reste visible en mode avion. Le test terrain est validé.' : summary,
      next_action: changed ? 'Vérifier la licence de la carte avant le test collectif.' : action,
      milestones: titles.map((title, i) => ({ id: id + '-' + i, title, status: i < done ? 'done' : i === done ? 'in_progress' : 'todo' })),
      blockers, decisions, changes: [changed ? 'Test hors ligne réussi.' : 'Première synthèse de démonstration.']
    };
    saved.set('project-states/' + id + '.json', JSON.stringify(record));
  }
}
let sharedStyle;
for (const updated of [false, true]) {
  seed(updated);
  for (const id of ['home', ...ids]) {
    const path = id === 'home' ? '/' : '/p/' + id;
    const response = await worker.fetch(new Request('https://demo.invalid' + path, { headers: { cookie } }), env);
    assert.equal(response.status, 200);
    let html = await response.text();
    assert.match(html, /Bento Sync/);
    assert.match(html, /Démonstration — données fictives|Mes projets/);
    const css = html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
    assert.ok(css);
    if (!sharedStyle) sharedStyle = css;
    assert.equal(css, sharedStyle);
    html = html.replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="style.css">')
      .replace(/<meta name="robots"[^>]+>/, '<meta name="robots" content="index,follow">')
      .replace(/<link rel="apple-touch-icon"[^>]+>/, '')
      .replace('href="/brand/bento-sync-mark.svg"', 'href="mark.svg"')
      .replace(/<form action="\/logout"[^>]*>[\s\S]*?<\/form>/, '<a href="index.html">Réinitialiser</a>')
      .replace(/href="\/(?:p\/([a-z]+))?(\?refresh=1)?"/g, (_, project, refresh) => {
        const name = project || 'index';
        return 'href="' + name + (refresh || updated ? '-updated' : '') + '.html"';
      })
      .replace('<main id="content">', '<main id="content"><aside class="demo-banner"><strong>PUBLIC DEMO · Données fictives</strong><span> ' +
        (updated ? 'Mise à jour simulée : le test hors ligne d’Atlas est terminé.' : 'Explorez les cinq projets puis cliquez sur Actualiser pour simuler une mise à jour d’Atlas.') +
        ' Aucun compte ni service IA connecté. <a href="https://github.com/desmetmaxime/bento-sync-public">GitHub ↗</a></span></aside>');
    assert.doesNotMatch(html, /<script|<form|href="\/|action="\/|https:\/\/demo.invalid/i);
    const filename = (id === 'home' ? 'index' : id) + (updated ? '-updated' : '') + '.html';
    await writeFile(new URL(filename, root), html + '\n');
  }
}
await writeFile(new URL('style.css', root), sharedStyle + '\n.demo-banner{background:#242527;border:1px solid #555;color:#f5f5f5;border-radius:12px;padding:12px 16px;margin:14px 0;font-size:15px;line-height:1.55}.demo-banner strong{color:#ffd728}.demo-banner a,.topright a{color:#fff;text-decoration:underline}.topright a{display:inline-block;padding:10px 12px}\n');
const icon = await worker.fetch(new Request('https://demo.invalid/brand/bento-sync-mark.svg'), env);
assert.equal(icon.status, 200);
await writeFile(new URL('mark.svg', root), await icon.text());
console.log('Generated 12 static demo pages from the public Worker.');
