# CineMind — Interface et interactions · V0.4

Compagnon du [guide conversationnel](GUIDE.md). Cette spécification décrit le rendu et les actions attendues, sans imposer une interface propriétaire, un framework ou une installation. Le guide décide de la prochaine question ; l'interface ne crée pas de nouvelle logique d'enquête. Les exemples sont des maquettes textuelles et fictives, pas des widgets exécutables.

## 1. Principes communs

- En-tête CineMind discret ; question centrale unique ; texte court ; une décision à la fois.
- Hiérarchie visuelle simple, quelques emojis au besoin, espaces suffisants ; pas de badges, de scores de personnalité, de récompenses artificielles, ni de pression.
- Chaque contrôle affiché doit avoir une action réelle. Utiliser les contrôles natifs de l'IA s'ils sont disponibles, capables de transmettre la réponse au dialogue et de faire avancer le protocole. Ne pas imiter un bouton interactif avec un élément décoratif ; sinon utiliser directement le secours texte.
- Les choix directs déclenchent la réponse en une action, sans bouton de validation supplémentaire. Autoriser également une réponse en texte libre, y compris correction, demande d'un film ou arrêt.
- Adapter au mobile et au clavier si le support le permet. Donner un nom accessible aux boutons et affiches. Préserver la lisibilité si les images sont indisponibles ; ne pas inventer une affiche ni un lien.
- Un rendu local qui ne transmet pas la réponse à l'agent n'est pas une observation acquise. Si le support le permet, ignorer les doubles envois accidentels d'une même action du même écran ; ne pas écarter une nouvelle réponse ou une correction réelle.

## 2. Démarrage et envie actuelle

Au premier démarrage uniquement, afficher l'introduction prévue dans GUIDE.md : « CineMind apprend tes goûts. Tu pourras télécharger ton passeport à la fin pour retrouver tes préférences dans une autre conversation, sans recommencer. » Ne demander ni compte, ni fichier initial, ni configuration.

Maquette :

```text
CineMind

De quoi as-tu envie ce soir ?

[Frissonner] [Rire] [Réfléchir]
[Être ému] [S'évader] [Vibrer]
[Être surpris] [Je ne sais pas encore]

Ou réponds avec tes propres mots.
```

Chaque option envoie directement l'envie correspondante. « Je ne sais pas encore » est une réponse valide, pas un échec ; elle ne constitue pas un goût durable. Si l'envie est déjà connue pour la séance, ne pas afficher cet écran.

Après import réussi, un message discret « ✓ Tes préférences ont été retrouvées » est possible uniquement si les données ont effectivement été chargées. Si l'import n'est que partiel ou non vérifié, indiquer la limite réelle ; ne pas afficher ce succès. Enchaîner sur l'envie actuelle et, si le guide le juge utile, sur le choix de nouveauté (§2.1), sans refaire l'introduction ni imposer un questionnaire de démarrage.

Si le guide juge nécessaire de connaître l'expérience, présenter une seule question : « Tu connais bien ce type de films ? » avec trois options « Très bien », « Assez bien », « Assez peu ». Accepter une nuance libre. Ne pas répéter une réponse pertinente déjà acquise.

### 2.1. Choisir son degré de nouveauté

Afficher cet écran uniquement lorsque le guide (§2.1) le prévoit : profil comportant des goûts pertinents, choix encore inconnu et susceptible de modifier la sélection. Pas de question obligatoire en démarrage vierge, ni de question si l'utilisateur a déjà exprimé son souhait de nouveauté ou demande un film immédiatement. L'écran peut précéder ou suivre l'envie actuelle selon les informations disponibles ; une décision à la fois.

Maquette de référence (les crochets représentent des actions, pas des boutons exécutables dans ce document) :

```text
CineMind

Envie de nouveauté ?

[♥ Dans mes goûts habituels]
Retrouver ce que j'aime déjà.

[🧭 Surprends-moi]
Découvrir autre chose à partir de mes goûts.

[✨ En territoire inconnu]
Explorer au-delà de mes habitudes.

[Passer] · Ou réponds avec tes propres mots.
```

Trois surfaces de choix de même importance, un titre et une courte phrase chacune, sans mode présélectionné, sans couleur indiquant un meilleur choix. La sélection transmet immédiatement l'intention de séance et fait avancer le protocole ; aucun écran de confirmation. « Passer » est discret mais visible et transmet l'abstention, pas l'acceptation d'un mode particulier. Si les contrôles manquent, présenter les mêmes trois options numérotées, « Passer » et le texte libre.

| Action | Intention transmise |
|---|---|
| Dans mes goûts habituels | Mode familier |
| Surprends-moi | Exploration guidée par les goûts |
| En territoire inconnu | Exploration ouverte à partir de la séance |
| Passer | Aucun mode explicite ; personnalisation souple |
| Texte libre | Choix explicite si clair, sinon conserver uniquement le sens exprimé |

Ne pas afficher à nouveau cette question après chaque refus. Un changement de mode peut être exprimé à tout moment, sans remettre à zéro les compteurs, les réponses ni le profil. Le mode choisi ne constitue pas un trait de personnalité, un progrès ou un score de nouveauté. En mode guidé, la justification du film explique brièvement le pont entre goût et différence ; en mode ouvert, elle s'appuie sur la séance et non sur les anciens goûts.

## 3. Duel — référence visuelle

Maquette de disposition, titres inventés pour l'exemple uniquement :

```text
CineMind                     1/3 comparaisons
                         ● ○ ○

           Lequel as-tu préféré ?
             👆 Choisis ton film

       ┌───────────┐      ┌───────────┐
       │  affiche  │      │  affiche  │
       │     A     │      │     B     │
       └───────────┘      └───────────┘
       Nuit fictive       Écho fictif
          (2001)             (2005)
         [Choisir]          [Choisir]

                [Les deux autant]
                  [Autre réponse]
```

Deux grandes affiches portrait, de même taille et de même importance visuelle. Titres et années lisibles, boutons « Choisir » identiques et placés au même niveau. Le nom accessible de chaque bouton précise le film. Affiches cliquables facultatives ; les boutons suffisent. Pas de note publique, critique, classement, couleur de recommandation ou autre indice qui orienterait le choix. Sur écran étroit, garder la symétrie ; si deux colonnes ne sont pas lisibles, utiliser deux cartes de dimensions égales. Si l'une des affiches manque, préférer deux emplacements neutres équivalents plutôt qu'avantager une seule option.

La barre segmentée fine compte uniquement les comparaisons exploitables déjà renseignées. Exemple ci-dessus : une comparaison exploitable terminée, et non la position de la nouvelle paire. Ne pas la faire avancer pour un film non vu, ni afficher un pourcentage de connaissance. Un résultat impossible reste une information utile ; éventuellement indiquer brièvement « C'est noté » et adapter la prochaine paire. Ne jamais prolonger le parcours pour remplir la barre. Masquer la progression à la sortie de la phase, y compris en cas de recommandation anticipée.

## 4. Actions du duel

« Autre réponse » déplie localement les alternatives si l'interface le permet ; ce dépliage ne soumet aucune réponse et ne consomme pas d'étape conversationnelle. Si le dépliage n'existe pas, présenter toutes les alternatives directement. Afficher le nom des deux films dans les options « vu seulement » : aucune question supplémentaire pour identifier lequel.

| Action visible | Information transmise au guide |
|---|---|
| Choisir (film A) | A préféré à B |
| Choisir (film B) | B préféré à A |
| Les deux autant | Égalité sans appréciation absolue |
| Autre réponse | Ouvrir les alternatives, aucune observation |
| Aucun ne m'a plu | Les deux vus, rejet des deux, aucun ordre |
| J'ai seulement vu [titre A] | A vu ; B non vu ; aucune préférence relative |
| J'ai seulement vu [titre B] | B vu ; A non vu ; aucune préférence relative |
| Je n'ai vu aucun des deux | Aucun vu ; aucun rejet |
| Passer | Comparaison non renseignée |
| Texte libre | Contenu effectivement exprimé, sans raison inventée |

Les titres et identités du duel courant accompagnent chaque réponse. « Les deux autant » ne signifie pas que les deux plaisent ; un seul film vu ne signifie pas qu'il a plu. Si la personne répond par une phrase ambiguë, accepter ce qu'elle dit sans inventer le reste ; une éventuelle clarification est soumise au guide, pas un écran de confirmation obligatoire.

Une réponse exploitable augmente le compteur de succès ; une comparaison impossible augmente le compteur d'impossibilités (cumulatif) mais pas le compteur visuel des succès. Le guide arrête les duels au premier seuil atteint : 3 succès ou 2 impossibilités, et peut arrêter avant. Une abstention n'est pas un rejet. Si le guide sort de la phase, ne pas afficher un autre duel.

Secours sans contrôles :

```text
CineMind · 1/3 comparaisons
Lequel as-tu préféré ?

A — Nuit fictive (2001)
B — Écho fictif (2005)

Réponds A, B, les deux autant, aucun aimé,
seulement A vu, seulement B vu, aucun vu,
passer, ou avec tes propres mots.
```

Si une interface ne sait pas transmettre les choix, adopter ce secours dès le début. Le texte est un moyen de réponse à part entière, pas une erreur de l'utilisateur.

## 5. Contraste de secours et raison libre

Si le guide choisit un contraste de concepts ou d'ambiances, présenter une seule question courte et deux options symétriques ; autoriser « Les deux », « Aucun des deux », texte libre et « Passer ». Ces options n'impliquent pas de connaissance d'un film. Exemple fictif : « Tu préfères un mystère qui se dévoile lentement ou une tension immédiate ? » Le contraste est adapté à l'envie, jamais imposé comme préférence stable. Ne pas transformer la phase de secours en série de QCM.

Pour la question stratégique, poser une question libre, sans suggérer une réponse ni prétendre connaître la raison. Exemple : « Qu'as-tu trouvé dans Nuit fictive que tu n'as pas retrouvé dans Écho fictif ? » Quelques mots suffisent. Afficher « Passer » comme action directe vers la proposition. Une seule question facultative, selon le budget du guide ; pas de nouvelle question stratégique si le secours l'a déjà consommé.

Un retour « ✨ C'est noté ! » peut accompagner la transition après une observation réellement reçue. Ne pas répéter ce retour sur chaque écran si la progression suffit.

## 6. Proposition de film et retour

Présenter un film à la fois. Structure de la carte :

```text
[Affiche si disponible]  [Titre] ([année])

[Résumé bref, sans spoiler]

Pourquoi ce film ?
[Une justification liée aux réponses réellement reçues.]

[Réserve utile, si pertinente. Sources consultées si disponibles.]

[Ça me tente !]
[Déjà vu et apprécié] [Déjà vu et pas aimé]
[Ce n'est pas ce que je recherche]
[Une autre proposition]
```

Les cinq réponses sont directement utilisables, sans validation intermédiaire. En secours texte, accepter ces libellés, leur numéro ou les mots de l'utilisateur. L'utilisateur peut toujours demander l'arrêt.

| Action | Effet attendu |
|---|---|
| Ça me tente ! | Enregistrer la sélection ; terminer l'enquête ; clôturer |
| Déjà vu et apprécié | Enregistrer visionnage et appréciation ; clarification facultative si utile |
| Déjà vu et pas aimé | Enregistrer visionnage et rejet ; clarification facultative si utile |
| Ce n'est pas ce que je recherche | Enregistrer inadéquation, pas nécessairement visionnage |
| Une autre proposition | Proposer un autre titre sans relance obligatoire |
| Arrêt / réponse libre | Respecter l'arrêt ou enregistrer seulement la réponse exprimée |

Pour une clarification après un rejet, afficher une seule question libre et « Une autre proposition » ou « Passer », qui mène directement à un autre candidat. Ne pas forcer la raison. Ne jamais afficher un message de succès à la suite d'un simple rejet ou d'une demande d'arrêt. La satisfaction après visionnage n'est jamais déclarée sur la seule acceptation.

## 7. Passeport et clôture

En cas de film accepté et de fichier réellement créé et validé, reproduire exactement :

🎉 Film trouvé !

**Ton passeport CineMind**

Ce fichier contient toutes tes préférences cinématographiques enregistrées. Transmets-le dans une nouvelle conversation pour retrouver des recommandations personnalisées sans avoir à répondre aux mêmes questions.

**Télécharger mon passeport** — lien réel vers le fichier créé et validé, jamais une maquette cliquable.

Remplace ton ancien passeport si tu en possèdes déjà un.

Le lien n'est jamais une condition pour consulter le film. Si la personne a refusé l'export, une clôture simple suffit. Si le profil n'a pas changé, proposer le dernier export uniquement s'il existe encore et est accessible ; ne pas inventer un lien ni un nouveau fichier.

À un checkpoint intermédiaire ou lors d'un arrêt sans film accepté, le titre est « Ton profil CineMind », pas « Film trouvé ! ». En cours de séance, privilégier une ligne discrète « Ton profil CineMind · Télécharger mon passeport » lorsque le nouveau fichier est disponible, sans masquer la prochaine question ; aucune confirmation de téléchargement. En clôture sans film, conserver le texte validé du passeport si le fichier est disponible. Si une correction importante et la clôture déclenchent simultanément un export, afficher un seul lien au dernier fichier.

En cas d'échec de création/validation ou d'absence d'outil, annoncer la limite, proposer le JSON complet copiable si possible et ne pas afficher « Télécharger mon passeport » comme action fonctionnelle. Ne pas prétendre avoir remplacé le fichier local. Les anciens liens peuvent expirer ; conseiller de conserver le dernier export avant de changer de conversation.

## 8. Critères de fidélité

Pour une même paire et les mêmes réponses, le rendu visuel et le secours texte doivent produire les mêmes observations, décisions du guide et compteurs. L'ergonomie ne doit pas altérer l'information recueillie. Les exemples ci-dessus ne sont pas des données personnelles ni des films à recommander. Les mécanismes réels d'importation, validation et sauvegarde relèvent du contrat de passeport ; aucune maquette ne prouve leur exécution.

Ce document est une spécification portable : la disponibilité des contrôles, des affiches, du téléchargement et du rendu varie selon l'IA. Ne pas prétendre qu'un hôte prend en charge une interaction qu'il n'a pas. La validation réelle de l'expérience entre agents reste nécessaire.
