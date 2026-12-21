# Bento Sync — Contrat Suivi / Atlas (V0.4)

> Note historique. Pour la version actuelle, voir le [tableau de bord v0.11](focus-dashboard-v011.md) et les [cinq projets](five-projects-v010.md).

## Objectif

La conversation **Atlas — Suivi** est la référence pour l'état du projet.
Elle produit un fichier `atlas.json`. Bento Sync affiche cet état tel quel et ne
déduit pas la progression à partir des dates, commits ou informations anciennes.

Le dashboard n'interroge pas directement ChatGPT. Dans cette V0.4, le fichier peut
être transmis au serveur via une opération d'administration authentifiée.
**La lecture automatique de Google Drive n'est pas encore connectée.**

## Prompt à transmettre à Suivi

> Prépare un export Bento Sync de l'état réel d'Atlas au format JSON strict.
> Tiens compte des décisions et validations les plus récentes accessibles depuis
> cette conversation. Ne transforme pas une proposition, un développement non
> vérifié ou une tâche planifiée en jalon terminé. Si l'information n'est pas
> certaine, mentionne-la dans la note d'un jalon ou dans les blocages.
> Garde une seule prochaine action prioritaire, concrète et réalisable.
> Distingue les jalons terminés, en cours, à venir et bloqués.
> Remplis le contrat ci-dessous sans ajouter d'explications autour du JSON,
> puis enregistre le fichier `atlas.json` dans le dossier Google Drive
> « Bento Sync » si cette action est disponible dans la conversation.
> Sinon, fournis le fichier pour transfert.

## Contrat JSON 1.0

```json
{
  "schema_version": "1.0",
  "project_id": "atlas",
  "as_of": "2026-11-16T12:00:00+01:00",
  "source_label": "Atlas — Suivi (date et périmètre vérifiés)",
  "phase": "Phase actuelle confirmée",
  "summary": "En 1 à 3 phrases, état global exact du projet.",
  "next_action": "Une action prioritaire, formulée avec un verbe.",
  "milestones": [
    {
      "id": "jalon-stable-001",
      "title": "Nom du jalon",
      "status": "done",
      "note": "Validation explicite ou indication d'incertitude."
    },
    {
      "id": "jalon-stable-002",
      "title": "Prochain jalon",
      "status": "in_progress",
      "note": "État précis."
    }
  ],
  "changes": ["Évolution factuelle depuis la précédente synthèse."],
  "decisions": ["Décision explicitement validée."],
  "blockers": ["Dépendance ou incertitude en cours."]
}
```

Statuts autorisés : `done`, `in_progress`, `todo`, `blocked`.
Les listes `changes`, `decisions` et `blockers` doivent être des tableaux, même vides.
La date `as_of` indique le moment de la synthèse, pas la date du clic Actualiser.
Conserver les identifiants de jalons d'une version à l'autre.

## Critères de validation du premier test

1. Export JSON accepté sans modification du Site.
2. Affichage de la date réelle de la synthèse.
3. Affichage des jalons, décisions, changements et blocages.
4. Modification du JSON sur le serveur.
5. Clic Actualiser sur l'iPad : le nouvel état apparaît sans publication du Site.
