# CineMind

CineMind est un protocole expérimental de recommandation cinématographique à utiliser avec une IA conversationnelle. Il apprend progressivement ce que tu apprécies, sans enfermer tes découvertes dans tes habitudes.

## Commencer

Envoie cette adresse à ton IA et demande-lui de lancer CineMind :

https://github.com/Hypoo-debug/CineMind-Public/blob/main/GUIDE.md

Aucun compte CineMind, historique IMDb ou logiciel supplémentaire n'est requis. L'IA doit pouvoir lire le guide ; si elle ne peut pas ouvrir le lien, transmets-lui le texte du [guide versionné](versions/0.4/GUIDE.md).

## Ton expérience

- Décris ton envie du moment, compare éventuellement quelques films et découvre une proposition.
- Si CineMind connaît déjà tes goûts, choisis si tu veux rester dans tes habitudes, être surpris à partir de tes goûts ou explorer un territoire inconnu.
- Garde ton passeport JSON si tu souhaites retrouver tes acquis : transmets-le à une nouvelle conversation pour reprendre, lorsque l'IA dispose des capacités nécessaires. Le téléchargement reste facultatif.

Ne publie jamais ton passeport dans ce dépôt, une issue ou une pull request. Il peut contenir des informations personnelles sur tes goûts. Il n'existe pas de serveur CineMind chargé de stocker ou de synchroniser les profils ; l'hôte IA peut appliquer ses propres règles de conservation. Tu peux demander la consultation, la correction et la suppression d'informations du passeport, sans que cela efface automatiquement tes anciennes copies ou les données conservées par l'hôte.

## Documentation

- [Guide V0.4](versions/0.4/GUIDE.md) : parcours conversationnel.
- [Interface](versions/0.4/INTERFACE.md) : présentation et secours textuel.
- [Passeport](versions/0.4/PASSPORT.md) : conservation et compatibilité.
- [Outils locaux facultatifs](passport/README.md) : module et CLI de référence, tests fictifs.
- [Version](VERSION).

## Statut

V0.4 candidate expérimentale. Les outils locaux ont réussi leurs tests de référence sous Node.js 22.16.0/Linux ; cela ne prouve pas que chaque IA respecte le protocole. Les reprises réelles entre agents, la fidélité des trois modes et la qualité des recommandations restent à évaluer. Les boutons, images, accès au guide et fichiers dépendent des capacités de l'hôte ; le texte libre est prévu comme secours. CineMind ne garantit ni une satisfaction après visionnage ni une amélioration mesurée par rapport aux recommandations ordinaires.

Aucun profil réel n'est fourni dans ce dépôt. Le fichier example.json est fictif.

## Droits de réutilisation

CineMind est destiné à être consulté et essayé à titre personnel. Les droits sur les contenus et le code de ce dépôt sont réservés à leurs titulaires respectifs ; aucune licence open source n'est accordée à ce stade. La mise à disposition publique ne constitue pas une autorisation générale de redistribution, de modification en vue de redistribution ou d'exploitation commerciale. Pour de tels usages, demander une autorisation préalable, sous réserve des droits prévus par la loi et des conditions de GitHub. Cette mention ne revendique aucun droit sur les œuvres cinématographiques, les données des utilisateurs ou les technologies de tiers.
