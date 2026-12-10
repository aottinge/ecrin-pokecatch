# Écrin PokéCatch

Tier list des gemmes pour le jeu web [PokéCatch Online](https://pokecatch-online.app/) : pour chaque rareté de gemme et chaque contenu (Boss, Souterrain, Tour), les quatre meilleurs Pokémon de chaque type, rangés de S à C.

- Tier list filtrable par contenu et rareté (le lien garde le filtre, ex. `#underground-rare`)
- Équipes conseillées pour les 6 zones du Souterrain
- Pokédex avec recherche, filtres et tri
- Fiche de chaque Pokémon : scores, rang, zones, statistiques
- Équipes du Souterrain filtrables : raretés, seulement mes Pokémon, évolutions finales, sans Méga, Pokémon masqués
- Onglet « À capturer » : les Pokémon sauvages qui manquent à ton Pokédex, leurs lieux avec les chances le matin, la journée et la nuit, l'effet de la météo, et les meilleurs spots de chasse (`#capture`)
- Onglet « Équipes anti-boss » : équipe conseillée contre chaque boss Pokébloc (10 Pokémon) ou n'importe quel boss de raid ou mondial (6), simulées avec les règles du combat Pokébloc du jeu (attaque choisie, dégâts, ripostes, paliers) et le goût du jour ; estimation par types pour les raids et le boss mondial (`#boss-143`)
- « Mes Pokémon » : import de sa collection depuis le jeu grâce à un favori, sans mot de passe

Site statique : tout tient dans `index.html`. Les sprites sont chargés depuis le serveur de PokéCatch.

Projet de fan, non officiel.

## Tous les boss (calcul du jeu)

L'onglet « Équipes anti-boss » couvre les boss Pokébloc (simulation du combat), les légendaires et errants (normal, Élite I à V, Élite ✦ chroma), les méga légendaires, Arceus et les raids. Pour ces combats, le site reproduit le calcul « équipe auto » du jeu (vérifié identique au code du jeu sur 160 cas). Filtre « Rang élite minimum » et prise en compte du niveau et du rang élite des Pokémon importés, aussi dans le Souterrain (calcul exact contre les gardiens, équipes de 3).

## Méga-Gemmes

Onglet `#mega` : les 42 Méga-Gemmes et toutes leurs sources (histoire de Kalos, Pokémon sauvages, raids Méga, lieux à visiter, objectifs), lues dans les tables du jeu. Le favori d'import exporte aussi les gemmes obtenues (normales et chromatiques) pour filtrer celles qui manquent.
