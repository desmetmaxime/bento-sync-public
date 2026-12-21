# Project OS V0.5 — Synchronisation ChatGPT → R2

Le site existant reste une application HTML rendue côté serveur, sans JavaScript dans Safari iOS 9. La V0.5 ajoute uniquement un point d'entrée MCP côté serveur : `POST /mcp`.

## Parcours

1. On demande dans ChatGPT : « Actualise Atlas dans Project OS ».
2. ChatGPT synthétise les faits disponibles au format Project OS 1.0, en distinguant les réalisations vérifiées et les étapes encore ouvertes.
3. L'outil MCP `update_project_status` valide ce JSON et le place dans `BUCKET`, à la clé `project-states/atlas.json`.
4. L'iPad 2 ouvre la vue Atlas et appuie sur Refresh : le Worker relit R2 et génère une nouvelle page HTML. Aucun changement de code, aucune republication.

## Sécurité

- L'hébergement Sites authentifie les invocations MCP et fournit les en-têtes d'identité vérifiée `oai-authenticated-user-email` et `oai-authenticated-user-id`.
- Les outils `update_project_status` et `get_project_status` refusent toute invocation dont l'e-mail vérifié ne correspond pas à `PROJECT_OS_MCP_OWNER_EMAIL`, ou dont l'identifiant utilisateur est absent.
- En option, `PROJECT_OS_MCP_OWNER_USER_ID` verrouille également l'identifiant utilisateur propre au Site après appairage.
- Le code PIN à six chiffres donne uniquement accès à l'interface de lecture et n'autorise jamais les écritures MCP.
- La clé de session, l'empreinte du PIN, le jeton historique de mise à jour et la nouvelle adresse autorisée restent dans les variables d'environnement Sites, pas dans le dépôt.
- L'ancienne route `POST /internal/update/atlas` conserve son authentification Bearer ; la V0.5 ne la désactive ni ne réutilise son secret dans ChatGPT.

## Outils exposés

- `get_project_status({})` : renvoie l'état R2 actuel ou `null` si le dossier n'a pas encore de synthèse.
- `update_project_status({project_id:"atlas",snapshot:{...}})` : remplace l'état R2 par une synthèse complète validée.

`snapshot` comprend `schema_version: "1.0"`, `project_id: "atlas"`, `as_of`, `source_label`, `phase`, `summary`, `next_action`, puis les listes `milestones` (id, title, status, note), `changes`, `decisions`, `blockers`. Les statuts de jalon possibles sont `done`, `in_progress`, `todo` et `blocked`. Le schéma et les limites de longueur sont identiques à ceux de la V0.4.

## Test de non-régression

`node tests/smoke.mjs` vérifie l'accès PIN, la limitation des tentatives, le flux R2, l'API historique, le protocole MCP, les refus des identités non autorisées, l'écriture/lecture MCP et la remontée du nouveau texte lors d'un Refresh.

## Connexion ChatGPT

Après publication avec la capacité `mcp` activée, Sites crée une application personnelle liée au site. Installer ou connecter cette application dans ChatGPT (Plugins → Personnel → Créés par vous) puis demander « Actualise Atlas dans Project OS ». La synthèse doit être soumise à `update_project_status`; le site n'est pas republié.
