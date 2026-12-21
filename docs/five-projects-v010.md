# Project OS V0.10 — cinq fiches indépendantes

Cette itération ajoute **Lanterne** à la liste fermée des projets. Les quatre fiches précédentes (Atlas, Canopée, Escale, Boussole) et leurs clés R2 ne changent pas.

| Identifiant R2/MCP | Carte | Sujet |
| --- | --- | --- |
| `atlas` | Bleu | Application créative |
| `canopee` | Orange | Newsletter |
| `escale` | Jaune | Exposition photo |
| `boussole` | Rouge | Club de marche |
| `lanterne` | Violet | Court métrage |

Pour chaque projet, la conversation dédiée peut envoyer `update_project_status({project_id, snapshot})`. L'iPad 2 relit les données au prochain **Refresh**, sans nouvelle publication du site. Un projet jamais synchronisé conserve la mention **EXEMPLE**. Un `get_project_status` sans argument conserve la valeur par défaut historique `atlas`.

## Contraintes préservées

- Interface HTML générée côté serveur, sans JavaScript navigateur, compatible Safari iOS 9.
- Deux piles de cartes indépendantes : les hauteurs inégales ne créent pas de trou entre les cartes d'une même colonne.
- Code PIN existant pour la consultation et contrôle de propriétaire indépendant pour les outils MCP.
- Chaque mise à jour est validée (identifiant exact, schéma 1.0, taille des champs) puis écrite uniquement sous `project-states/<id>.json`.
- Les synthèses distinguent décisions confirmées, travaux en cours et éléments non vérifiés. Les informations de Boussole requièrent une prudence particulière : les témoignages informels ne constituent pas des décisions officielles.

## Vérification

`node tests/smoke.mjs` teste cinq projets, l'isolation des clés R2, le refus d'un utilisateur MCP non autorisé et la conservation de l'endpoint Atlas d'origine.
