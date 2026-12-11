# CineMind

CineMind est un protocole expérimental de recommandation cinématographique à utiliser avec une IA conversationnelle. Il cherche un film adapté à ton envie du moment en s'appuyant sur tes réponses et sur des comparaisons ciblées.

## Commencer

Envoie cette adresse à ton IA et demande-lui de lancer CineMind :

https://github.com/Hypoo-debug/CineMind-Public/blob/main/GUIDE.md

Si ton IA ne peut pas ouvrir le lien, copie le texte du [guide autonome V1.0](versions/1.0/GUIDE.md) dans une nouvelle conversation et demande « Lance CineMind. ». Aucun compte CineMind, logiciel supplémentaire ou historique IMDb n'est requis.

## Ton expérience

- Choisis ton envie du moment et, si utile, une période et ton niveau de connaissance du genre.
- Donne ton avis sur quelques films ou compare des expériences. Une précision libre facultative permet de nuancer les réponses de la liste.
- CineMind privilégie une confrontation utile et propose directement un film dès que les informations suffisent, dans la limite de six sollicitations d'acquisition et trois nouvelles recommandations. Ces nombres sont des plafonds, pas des objectifs.
- L'envie actuelle prime sur les goûts passés. Tu peux corriger, passer ou arrêter.

## Versions et confidentialité

La V1.0 expérimentale utilise le guide R6-SL (séance linéaire), dont le texte est conservé à l'identique. Elle ne demande ni passeport, ni import, ni sauvegarde de profil, ni reprise automatique d'une conversation. Les informations données pendant la séance servent à la recherche de cette séance.

Les anciennes versions et les outils de passeport restent accessibles séparément. Si tu souhaites reprendre un passeport V0.6, utilise explicitement l'[ancien guide V0.6](versions/0.6/GUIDE.md) ; pour V0.4, consulte son [guide historique](versions/0.4/GUIDE.md) ou les instructions de migration V0.6. La V1.0 n'importe pas et ne migre pas les passeports.

Ne publie pas tes données personnelles ou ton passeport dans ce dépôt, une issue ou une pull request. Il n'existe pas de serveur CineMind chargé de stocker ou de synchroniser les profils. L'hôte IA applique ses propres règles de conservation ; le guide ne peut pas garantir l'effacement des données de cet hôte.

## Documentation

- [Guide V1.0 expérimental](versions/1.0/GUIDE.md) : parcours actuel.
- [Guide V0.6 (R6)](versions/0.6/GUIDE.md), [interface historique](versions/0.6/INTERFACE.md), [passeport historique](versions/0.6/PASSPORT.md) et [outils locaux facultatifs](passport/README.md).
- [Guide V0.4 historique](versions/0.4/GUIDE.md).
- [Version](VERSION).

## Statut

V1.0 expérimentale, issue du candidat R6-SL corrigé. Des essais exploratoires ont montré une première recommandation sans confirmation intermédiaire, une confrontation orientée vers l'envie actuelle et la présence du champ de précision facultatif. Un autre parcours orienté vers un public moins familier du genre a été rapporté comme concluant. Ces observations ne constituent pas une qualification générale : le traitement de toutes les corrections, la reproductibilité entre hôtes, l'endurance du parcours complet, le coût de raisonnement et la satisfaction après visionnage restent à établir.

L'accès au guide, les contrôles interactifs, les affiches et les recherches dépendent des capacités de l'IA utilisée ; un équivalent textuel est prévu. CineMind ne garantit ni la satisfaction après visionnage ni une amélioration mesurée par rapport aux recommandations ordinaires.

Aucun profil réel n'est fourni dans ce dépôt. Les exemples de passeport historiques sont fictifs.

## Droits de réutilisation

CineMind est destiné à être consulté et essayé à titre personnel. Les droits sur les contenus et le code de ce dépôt sont réservés à leurs titulaires respectifs ; aucune licence open source n'est accordée à ce stade. La mise à disposition publique ne constitue pas une autorisation générale de redistribution, de modification en vue de redistribution ou d'exploitation commerciale. Pour de tels usages, demander une autorisation préalable, sous réserve des droits prévus par la loi et des conditions de GitHub. Cette mention ne revendique aucun droit sur les œuvres cinématographiques, les données des utilisateurs ou les technologies de tiers.
