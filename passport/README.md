# Passeport CineMind V0.6 (R6) — outils de référence

Le [guide](../versions/0.6/GUIDE.md), l'[interface](../versions/0.6/INTERFACE.md) et le [contrat du passeport](../versions/0.6/PASSPORT.md) définissent l'expérience et la conservation des données. Le module et le CLI sont des références techniques locales, sans dépendance tierce ni appel réseau. L'utilisateur n'a pas à installer Node.js si son IA sait générer et valider le fichier elle-même.

## Utilisation locale facultative

Depuis ce dossier, avec Node.js récent (qualification sous Node.js 22.16.0, Linux) :

```sh
node passport.test.mjs
node passport-cli.mjs validate example.json
node passport-cli.mjs create Mon_Passeport_CineMind.json
node passport-cli.mjs update ancien.json changement.json nouveau.json
node passport-cli.mjs import nouveau.json ancien.json
node passport-cli.mjs migrate ancien.json nouveau.json
```

Le module courant crée et valide V0.6, schéma 1. Les blocs V0.4 publics et historiques exacts sont reconnus par `validateRecognized` ; `migrate` les convertit explicitement et conserve les données. Les outils V0.4 originaux sont archivés dans [v0.4/](v0.4/README.md). Pour une migration, un troisième argument facultatif indique la dernière copie connue : `node passport-cli.mjs migrate ancien.json nouveau.json dernier-connu.json`. L'opération est explicite et ne modifie jamais sa source. Fournir la dernière révision connue permet de refuser un fichier obsolète avant conversion. Le CLI utilise l'heure UTC de la machine ; vérifier l'horloge si une date antérieure est refusée.

Le fichier changement contient exactement expected_revision, observations, preferences, delete_ids. Voir example.json pour une structure fictive complète. Le module expose create, validate, validateRecognized, update, assertImport, migrate, filename et serialize. Les opérations sont locales ; aucune mémoire globale n'est maintenue par l'outil. L'agent doit respecter les choix de séance, les contraintes et la politique de nouveauté du guide.

Le CLI refuse d'écraser une destination existante. Il crée un fichier temporaire exclusif dans le même dossier, valide et relit, publie le fichier complet par lien physique exclusif puis relit la destination. Utiliser un dossier contrôlé par l'opérateur et un système de fichiers prenant en charge les liens physiques ; sinon l'export échoue explicitement. En utilisation normale, un nouveau dossier avec le même nom de fichier permet le remplacement manuel de l'ancien passeport. Une écriture réussie ne signifie pas que le fichier local de l'utilisateur a été remplacé.

## Vérifications

La commande de test publique exécute les assertions du cœur et les tests d'intégration sur des fichiers fictifs temporaires ; par défaut elle inclut une fixture V0.4 fictive. Une fixture historique privée peut être fournie explicitement en argument. Les cas POSIX sont conditionnels selon la plateforme. Le fichier example.json est fictif. L'annexe Python dans le guide est autonome et ne nécessite aucun accès réseau.

## Limites

La validation structurelle n'établit pas la vérité des goûts, ne remplace pas la revue des champs libres et ne garantit pas le respect des trois modes par une IA. Le compteur de révision ne détecte pas une ancienne copie sans référence connue. Les données supprimées peuvent encore exister dans les anciennes copies. Aucun test d'interruption brutale, de disque plein, de système de fichiers concurrent hostile ou de portabilité Windows/macOS n'est revendiqué ; un arrêt brutal peut laisser un temporaire privé. L'export doit être réalisé dans un emplacement contrôlé. Le validateur repose sur la représentation JSON après parsing, non sur une authentification cryptographique des données ni une détection de clés JSON répétées dans le texte source. L'agent doit signaler les capacités manquantes ; le guide ne constitue pas une preuve de satisfaction ni de compatibilité universelle.
