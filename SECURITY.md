# Politique de sécurité / Security Policy

## Signaler une vulnérabilité / Reporting a Vulnerability

Si vous découvrez une faille de sécurité sur ce portfolio ou son endpoint de contact, **n’ouvrez pas d’issue publique**.

Utilisez en priorité le signalement privé GitHub :
- **Security Advisories** : `https://github.com/ilian21012005-bit/ilian-portfolio/security/advisories/new`

Merci d’inclure une description minimale reproductible, l’impact estimé et l’URL ou le commit concerné. N’incluez aucune donnée personnelle ni clé API réelle.

## Invariants de sécurité & confidentialité

- **Zéro secret & zéro PII** : aucun fichier `.env`, token, numéro de téléphone mobile personnel ou lien vers des dépôts privés dans le dépôt (contrôlé par `tests/invariants-and-regressions.test.ts` et `gitleaks` en CI).
- **API de contact durcie** : validation stricte de `Origin`, `Content-Length`, taille maximale JSON, limitation de débit à fenêtre glissante bornée et validation anti-injection des entrées (testée par `tests/contact-guard.test.ts`).
- **En-têtes HTTP & CSP** : CSP stricte et `X-Content-Type-Options` / politiques de sécurité configurées dans `next.config.js` et vérifiées sur le build.
- **Chaîne logistique CI** : actions GitHub épinglées par SHA complet (40 hex), permissions minimales (`contents: read`), `persist-credentials: false`, `npm audit --audit-level=high` et mises à jour Dependabot hebdomadaires.
