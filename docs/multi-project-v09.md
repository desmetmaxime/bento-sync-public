# Project OS V0.9 — Synchronisation multi-projets

Le même site et le même stockage R2 gèrent désormais les quatre fiches déjà visibles :

- `atlas`
- `canopee`
- `escale`
- `boussole`

## Parcours

1. Depuis une conversation ChatGPT connectée au plugin **Project OS — iPad 2**, lire la fiche par `get_project_status` avec `project_id`.
2. Construire un `snapshot` structuré **1.0** avec le bon `project_id`, un horodatage ISO et les champs existants.
3. Écrire par `update_project_status({project_id, snapshot})`.
4. Relire la même fiche pour vérifier l'enregistrement.
5. Sur l'iPad 2, toucher **Refresh** puis ouvrir le projet. Aucun redéploiement n'est nécessaire pour les données.

`get_project_status` sans argument continue de lire Atlas. L'ancien endpoint `POST /internal/update/atlas` continue d'accepter **uniquement** le JSON Atlas. Les données Atlas existantes restent à leur clé `project-states/atlas.json`.

## Sécurité et isolation

- Le site reste public, mais l'interface exige son code PIN.
- Le PIN n'accorde jamais l'accès en écriture MCP.
- Seul le compte propriétaire vérifié par les en-têtes d'identité de Sites peut lire ou modifier via MCP ; les secrets serveur existants sont conservés.
- Les identifiants sont limités à la liste des quatre projets. Chaque JSON est isolé dans `project-states/<id>.json`.
- Un identifiant inconnu, un JSON portant le mauvais identifiant ou un utilisateur non autorisé est rejeté avant écriture.
- Les fiches jamais actualisées conservent leurs données **EXEMPLE** clairement signalées ; elles ne sont pas présentées comme réelles.

## Compatibilité iPad 2

Aucun JavaScript navigateur. Le HTML serveur et les flottants CSS de la V0.8 restent inchangés. L'ensemble peut être consulté sous Safari iOS 9.

## Prochaine itération

Tester Canopée depuis ChatGPT avec une fiche sourcée, puis valider l'affichage depuis le bouton Refresh de l'iPad. Lanterne pourra être ajouté ensuite comme projet distinct, sans réutiliser une fiche existante.
