// Textes relus pour tous les états d'achat. Aucun effet sur les scores.
type Review = {
  summary: string;
  sections: { label: string; text: string }[];
  advice: string;
  sources: { name: string; url: string }[];
};

const reviews = new Map<string, Review>([
  [
    "apple-iphone-12-mini",
    {
      "summary": "Le 12 mini filme bien en journée et se glisse facilement dans une poche. Si tu restes souvent loin d’une prise jusqu’au soir, privilégie un modèle plus endurant.",
      "sections": [
        {
          "label": "Photo",
          "text": "En portrait, le sujet se détache mieux du fond que sur l’iPhone 11 Pro. En revanche, sans téléobjectif, le zoom numérique perd vite en netteté."
        },
        {
          "label": "Capture vidéo",
          "text": "En plein jour, les vidéos sont stables et les couleurs fidèles. La nuit, le HDR éclaircit la scène, mais les détails se perdent."
        },
        {
          "label": "Autonomie",
          "text": "En 2020, le 12 mini tenait une journée en usage mixte, avec peu de marge le soir. Si la batterie a perdu de sa capacité, tu risques de devoir le recharger avant la fin de la journée."
        }
      ],
      "advice": "Une batterie usée peut nécessiter une recharge plus tôt. Pour un achat d’occasion ou reconditionné, vérifie sa capacité maximale et demande si elle a été remplacée.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/802031_test-apple-iphone-12-mini"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Apple-iPhone-12-mini-Review-Small-smartphone-with-small-display.512224.0.html"
        },
        {
          "name": "Android Authority",
          "url": "https://www.androidauthority.com/apple-iphone-12-mini-review-1179260/"
        },
        {
          "name": "Assistance Apple",
          "url": "https://support.apple.com/fr-fr/101575"
        }
      ]
    }
  ],
  [
    "apple-iphone-12-pro",
    {
      "summary": "Le 12 Pro est un bon choix si tu filmes souvent en mouvement. Pour les portraits, surveille les écarts de lumière entre le visage et le fond.",
      "sections": [
        {
          "label": "Photo",
          "text": "En mode portrait, le détourage progresse par rapport à l’iPhone 11 Pro. Quand le sujet et le fond sont éclairés très différemment, l’appareil peine parfois à bien exposer les deux."
        },
        {
          "label": "Capture vidéo",
          "text": "Les vidéos restent stables et la mise au point suit bien le sujet. Le son est correct."
        },
        {
          "label": "Autonomie",
          "text": "En octobre 2020, Frandroid a obtenu environ une journée et demie en usage classique. Pour un achat aujourd’hui, vérifie l’état de la batterie avant de compter sur cette durée."
        }
      ],
      "advice": "Une batterie usée peut nécessiter une recharge plus tôt. Pour un achat d’occasion ou reconditionné, vérifie sa capacité maximale et demande si elle a été remplacée.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/789479_test-iphone-12-pro"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Apple-iPhone-12-Pro-Review-Powerful-Smartphone-with-Retro-Styling.504562.0.html"
        },
        {
          "name": "Assistance Apple",
          "url": "https://support.apple.com/fr-fr/101575"
        }
      ]
    }
  ],
  [
    "apple-iphone-12",
    {
      "summary": "Un iPhone équilibré pour les photos du quotidien et les vidéos de famille, si tu n’as pas besoin d’un zoom puissant. Pour un modèle ancien, l’état de la batterie pèsera surtout dans le choix.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle restitue bien les couleurs et les contrastes en journée. Le mode nuit éclaircit les scènes sombres, mais les lumières artificielles peuvent provoquer des halos et les bords de l’image perdre en netteté. Sans téléobjectif, mieux vaut rester proche du sujet."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 images/s permet de filmer de façon fluide ; le Dolby Vision HDR est limité à 30 images/s. La stabilisation atténue les secousses lorsque tu filmes en marchant."
        },
        {
          "label": "Autonomie",
          "text": "Lors du test de 2020, Frandroid a atteint environ un jour et demi en usage courant ; Les Numériques ont jugé l’autonomie plus modeste. La recharge complète prenait autour de 1 h 45 chez Frandroid. Ce résultat ne garantit pas la même endurance sur un exemplaire ancien."
        }
      ],
      "advice": "En occasion, contrôle l’état de la batterie. Si tu filmes souvent, évite si possible la version 64 Go.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/791012_test-iphone-12-smartphone-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-12-p59901/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-12-pro-max",
    {
      "summary": "Un modèle à privilégier pour les grandes mains, la vidéo et les photos du soir. Il est encombrant, mais sa batterie et son équipement photo le distinguent de l’iPhone 12 standard.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal plus grand capte davantage de lumière et le LiDAR facilite la mise au point dans l’obscurité. Le téléobjectif est pratique pour les portraits à distance, mais le zoom nocturne reste moins convaincant et les lumières isolées peuvent être surexposées."
        },
        {
          "label": "Capture vidéo",
          "text": "Il enregistre en 4K avec Dolby Vision HDR et profite de la stabilisation du capteur principal. Un bon choix pour les scènes en mouvement et les voyages."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté environ un jour et demi d’utilisation classique en 2020, avec une bonne résistance aux usages plus soutenus. La recharge est en revanche assez longue."
        }
      ],
      "advice": "Vérifie l’état de la batterie et assure-toi que son format de 6,7 pouces te convient avant l’achat.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/804613_test-apple-iphone-12-pro-max"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-12-pro-max-p57525/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-13",
    {
      "summary": "Le compromis de la gamme pour qui veut photographier, filmer et passer une journée loin du chargeur sans avoir besoin d’un écran 120 Hz ni d’un téléobjectif.",
      "sections": [
        {
          "label": "Photo",
          "text": "Par rapport à l’iPhone 12, les progrès sont surtout perceptibles à la tombée de la nuit : le capteur principal préserve mieux les détails et les ombres. L’ultra grand-angle reste le point faible en faible lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "La stabilisation du capteur principal améliore les plans en mouvement. Le mode Cinématique crée un flou autour du sujet, avec quelques erreurs de détourage et de transition de mise au point."
        },
        {
          "label": "Autonomie",
          "text": "En 2021, l’appareil a traversé une journée de tests soutenue de 9 h à minuit, puis attendu la matinée suivante avant une recharge chez Frandroid. Les Numériques confirment le progrès par rapport au 12."
        }
      ],
      "advice": "À prix et état de batterie proches, c’est un choix plus rassurant que l’iPhone 12 pour un usage quotidien sans recharge intermédiaire.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1080747_test-iphone-13-smartphone-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-13-p63483/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-13-mini",
    {
      "summary": "Un téléphone particulièrement intéressant si tu veux vraiment utiliser ton smartphone à une main. Il offre une expérience photo proche de l’iPhone 13, au prix d’une autonomie plus dépendante de tes usages.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal stabilisé améliore la prise de vue nocturne par rapport au 12 mini. Comme l’iPhone 13, il ne dispose pas de téléobjectif et n’est pas destiné aux gros zooms."
        },
        {
          "label": "Capture vidéo",
          "text": "Le mode Cinématique et la stabilisation mécanique du capteur principal permettent de soigner les vidéos courantes. Le petit écran rend cependant le cadrage moins confortable qu’avec un grand modèle."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a pu finir une journée de travail avec 37 % de batterie en 2021 après 4 h 25 d’écran allumé. Les sessions prolongées de jeu ou de streaming peuvent toutefois nécessiter une recharge plus tôt."
        }
      ],
      "advice": "C’est un bon candidat si le format compact prime. Si tu utilises intensivement la navigation GPS, les jeux ou la vidéo, préfère un modèle plus grand et vérifie la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1081923_test-de-liphone-13-mini-un-bonheur-de-prise-en-main-et-une-autonomie-renforcee"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-13-mini-p63119/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-13-pro",
    {
      "summary": "Un choix pour ceux qui veulent une photo polyvalente, des vidéos soignées et un écran fluide, sans passer au gabarit du Pro Max.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le zoom optique 3x est utile pour les portraits et l’ultra grand-angle permet de photographier de très près en mode macro. Le téléobjectif perd en efficacité lorsque la luminosité baisse ; les couleurs peuvent aussi varier entre les objectifs."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K HDR, le rendu des détails et des couleurs est solide. Dès que la lumière devient insuffisante, Frandroid a relevé quelques défauts liés à la stabilisation électronique et des détourages approximatifs en mode Cinématique."
        },
        {
          "label": "Autonomie",
          "text": "Dans son essai de 2021, Frandroid a dépassé un jour et demi d’usage soutenu, avec plus de huit heures d’écran, avant d’atteindre 20 % de batterie. Filmer en 4K consomme davantage."
        }
      ],
      "advice": "Choisis-le plutôt que le 13 si tu exploites réellement le zoom, la macro ou l’écran 120 Hz. Vérifie la batterie et privilégie assez de stockage pour tes vidéos.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1071931_test-iphone-13-pro-smartphone-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-13-pro-p61451/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-13-pro-max",
    {
      "summary": "Un choix particulièrement adapté aux longues journées de déplacements et de tournage, si le poids et le grand format ne te gênent pas. Son avantage sur le 13 Pro se trouve surtout dans l’écran et la batterie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le triple module offre la macro et un zoom optique 3x. Frandroid a observé une amélioration des scènes nocturnes et des hautes lumières, mais le téléobjectif reste limité pour les sujets très éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "Les trois focales offrent de la souplesse pour alterner paysage, portrait et plan rapproché. Le mode Cinématique permet de modifier le point de netteté après l’enregistrement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a vidé la batterie de son exemplaire neuf en 28 heures d’utilisation particulièrement intense en 2021. Avec un rythme plus modéré, plus de deux jours étaient possibles. La recharge reste lente."
        }
      ],
      "advice": "Évite de choisir le Pro Max uniquement pour sa photo : le 13 Pro offre les mêmes capacités photographiques dans un format plus compact. En reconditionné, la batterie doit être en bon état pour profiter de son principal intérêt.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1084271_test-iphone-13-pro-max-smartphone-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-13-pro-max-p61453/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s23",
    {
      "summary": "Un compact performant qui corrige une partie des problèmes d’endurance du S22. Il convient à des usages variés, mais son appareil photo n’est pas toujours constant d’une scène à l’autre.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3x permet de se rapprocher sans utiliser uniquement le zoom numérique. Frandroid a relevé un autofocus parfois hésitant à cette focale, et des portraits plus bruités dans la pénombre."
        },
        {
          "label": "Capture vidéo",
          "text": "DXOMARK a apprécié le suivi du sujet et la stabilisation du S23 Snapdragon. Dans les scènes nocturnes difficiles, les vidéos peuvent manquer de lumière."
        },
        {
          "label": "Autonomie",
          "text": "Dans l’essai de 2023, Frandroid a obtenu environ un jour et demi d’usage classique. Les jeux 3D peuvent écourter cette durée et la recharge limitée à 25 W n’est pas idéale pour un dépannage rapide."
        }
      ],
      "advice": "Si tu cherches un petit Android pour des journées classiques, c’est un candidat cohérent. Pour le jeu prolongé, vérifie aussi le confort thermique et l’autonomie réelle.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1608773_test-samsung-galaxy-s23-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s23-p71213/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/samsung-galaxy-s23-camera-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s24",
    {
      "summary": "Un petit haut de gamme agréable à manipuler grâce à son écran lumineux. Sur la version européenne évaluée avec l’Exynos 2400, la batterie et la régularité des photos méritent toutefois d’être bien pesées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle, l’ultra grand-angle et le téléobjectif permettent de varier les cadrages. Frandroid a observé un manque de netteté sur certaines images, malgré une exposition généralement équilibrée relevée par DXOMARK."
        },
        {
          "label": "Capture vidéo",
          "text": "Le laboratoire DXOMARK a constaté des variations de luminosité et de couleurs, ainsi que des erreurs ponctuelles de mise au point. Le bruit devient plus visible en faible lumière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé 13 h 41 sur son protocole automatisé en 2024, mais seulement 4 h à 4 h 30 d’écran lors d’un usage quotidien au Wi-Fi. Le jeu soutenu accentuait la chauffe et la décharge. La charge filaire reste à 25 W."
        }
      ],
      "advice": "Ne le choisis pas uniquement parce qu’il est plus récent que le S23. Pour des jeux longs ou des vidéos nocturnes, compare les résultats de la version européenne exacte.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1921311_test-du-samsung-galaxy-s24"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s24-p74160/test.html"
        },
        {
          "name": "DXOMARK (Exynos)",
          "url": "https://www.dxomark.com/samsung-galaxy-s24-camera-test/"
        }
      ]
    }
  ],
  [
    "google-pixel-8",
    {
      "summary": "Un candidat intéressant si la photo de famille, les paysages et la simplicité de prise de vue comptent davantage que le jeu intensif ou le zoom à longue distance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal gère bien les écarts entre zones claires et ombragées, et reproduit des couleurs convaincantes. En revanche, l’ultra grand-angle perd des détails dans les scènes sombres et le zoom est limité par l’absence de téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "Lors du test DXOMARK, le mode HDR a bien préservé les couleurs et l’exposition, avec une stabilisation efficace. Des variations de bruit peuvent néanmoins se produire en contre-jour ou de nuit."
        },
        {
          "label": "Autonomie",
          "text": "En 2023, Frandroid a relevé 12 h 51 sur son protocole d’usage mixte et environ une journée à une journée et demie selon l’utilisation. Les jeux prolongés et le streaming rapprochent la recharge, qui reste assez lente."
        }
      ],
      "advice": "Un choix pertinent si tu veux surtout obtenir de belles photos sans réglages complexes. Si tu passes de longues heures loin d’une prise, regarde attentivement l’autonomie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1822343_test-google-pixel-8-smartphones"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-8-p71903/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/google-pixel-8-camera-test/"
        }
      ]
    }
  ],
  [
    "google-pixel-8a",
    {
      "summary": "Une bonne option pour privilégier la photo à budget contenu. Il convient surtout aux personnes qui peuvent recharger chaque soir et n’attendent pas une endurance de deux jours.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid a apprécié les détails et la fidélité des couleurs, ainsi que son zoom numérique dans sa catégorie. Les scènes très sombres et le détourage en portrait montrent davantage de limites."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 images/s dispose d’une stabilisation classique déjà utile en marchant. Pour les mouvements plus brusques, Frandroid a constaté une stabilisation renforcée en Full HD à 30 images/s. DXOMARK relève moins de détails vidéo que sur le Pixel 8."
        },
        {
          "label": "Autonomie",
          "text": "Le test de Frandroid en 2024 a mesuré 12 h 24 pour passer de 100 à 10 % sur son protocole avec l’écran à 120 Hz. Une journée ordinaire est réaliste sur l’exemplaire testé, mais la charge 18 W est lente."
        }
      ],
      "advice": "Si le prix du Pixel 8 est proche, compare les deux plutôt que de présumer que le 8a est forcément le meilleur choix économique.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2024316_test-google-pixel-8a"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-8a-p74575/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/google-pixel-8a-camera-test/"
        }
      ]
    }
  ],
  [
    "apple-iphone-14",
    {
      "summary": "Un iPhone de 2022 encore adapté aux usages quotidiens et à la vidéo, mais assez proche du 13. Il convient mieux aux utilisateurs qui privilégient la simplicité et l’endurance qu’aux amateurs de zoom.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les beaux jours lui réussissent et le mode nuit est utile. Frandroid est moins convaincu par les portraits, les selfies nocturnes et les contre-jours ; il ne possède pas de téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s en Dolby Vision et le mode Cinématique 4K à 30 i/s sont pratiques pour les souvenirs ; le mode Action ajoute une stabilisation renforcée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a pu tenir presque deux jours avec un usage léger. Les Numériques relève également une endurance solide, mais une recharge complète d’environ 1 h 30. Les résultats d’un appareil usé seront différents."
        }
      ],
      "advice": "Si tu as déjà un iPhone 13, le gain est souvent modeste. Vérifie la batterie et accepte l’écran 60 Hz.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1476460_test-de-liphone-14"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-14-p65125/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-14-plus",
    {
      "summary": "Le choix de 2022 pour profiter d’un grand iPhone et d’une batterie généreuse sans les fonctions photo de la gamme Pro. Il faut apprécier son grand gabarit et accepter l’écran 60 Hz.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le duo grand-angle et ultra grand-angle est celui du 14 : pratique pour les scènes de famille, moins adapté à la photo à distance sans téléobjectif. La photo n’est pas sa première raison d’achat."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s en Dolby Vision HDR est un bon argument pour filmer des souvenirs ; l’écran généreux facilite le visionnage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a dépassé deux journées en usage modéré. Les Numériques confirme sa très bonne endurance et mesure une recharge d’environ 1 h 40. Une belle marge à condition que l’accumulateur soit sain."
        }
      ],
      "advice": "Idéal si tu recherches surtout un grand écran et de l’endurance, pas le zoom des modèles Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1510746_test-de-liphone-14-plus-un-iphone-avec-un-petit-truc-en-plus"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-14-plus-p70949/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-14-pro",
    {
      "summary": "Un ancien haut de gamme compact qui reste polyvalent pour les images, la vidéo et les applications exigeantes. Il se distingue du 14 par sa photo et sa fluidité à 120 Hz.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 48 Mpx permet un cadrage 2x par recadrage du capteur ; le vrai téléobjectif 3x sert aux portraits. Le LiDAR aide en faible lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "Le mode Action stabilise les mouvements en 2,7K, tandis que la vidéo classique peut être enregistrée en 4K à 60 i/s avec Dolby Vision."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid retrouve une endurance proche du 13 Pro, sans progrès notable ; Les Numériques a mesuré environ 1 h 30 pour la charge complète. Le bénéfice dépend de la santé de la batterie."
        }
      ],
      "advice": "Pour filmer et photographier plus librement que sur le 14 standard, sans le poids du Pro Max.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1474746_test-iphone-14-pro-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-14-pro-p68763/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-14-pro-max",
    {
      "summary": "Un grand modèle premium de 2022, particulièrement convaincant pour voir ses images et filmer longtemps. Il offre une autonomie remarquable sur un exemplaire en bon état, au prix d’un format lourd.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo 48 Mpx, ultra grand-angle et téléobjectif 3x donne plusieurs cadrages. Frandroid note que le traitement peut manquer de finesse par moments malgré l’équipement."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo est l’un de ses principaux points forts : 4K à 60 i/s en Dolby Vision et stabilisation performante, avec un grand écran pour revoir les prises."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a parfois passé deux jours complets sans recharge, et Les Numériques a relevé 27 h 23 lors de son protocole iOS. Le plein prend près d’une heure et demie."
        }
      ],
      "advice": "Privilégie-le si le poids et la taille ne te gênent pas. En occasion, vérifie la capacité de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1477430_test-smartphone-apple-iphone-14-pro-max"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-14-pro-max-p68765/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-15",
    {
      "summary": "Un modèle de 2023 particulièrement intéressant pour passer à l’USB-C et photographier plus librement que sur le 14. L’écran reste à 60 Hz et la batterie n’est pas inépuisable.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur 48 Mpx offre un cadrage 2x par recadrage avec un résultat utile pour les portraits ; il n’y a pas de téléobjectif dédié. Le traitement peut accentuer les détails du visage."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s et le HDR Dolby Vision conviennent bien aux souvenirs de voyage et aux vidéos de famille."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a apprécié l’endurance en usage léger, mais les jeux et benchmarks ont fait chuter la jauge plus rapidement. Les Numériques a mesuré 18 h de lecture vidéo, moins que sur le 14."
        }
      ],
      "advice": "Si la photo et l’USB-C sont tes priorités, c’est un bon compromis. Pour davantage d’autonomie, regarde le 15 Plus.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1811513_test-apple-iphone-15"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-15-p72085/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-15-plus",
    {
      "summary": "Le grand iPhone de 2023 orienté endurance et confort de lecture, sans le coût ni le poids d’un Pro Max. Il conserve toutefois un écran 60 Hz.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 48 Mpx est identique à celui du 15, avec un recadrage 2x pratique. Les sujets vraiment éloignés restent moins bien servis que sur un modèle doté d’un téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s en Dolby Vision HDR et la stabilisation ont particulièrement convaincu PhoneArena. Le grand écran permet de revoir facilement ses séquences."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques apprécie l’endurance de ce grand format, mais mesure environ 1 h 30 pour le plein. Il est intéressant pour ceux qui privilégient la durée d’utilisation plutôt que la recharge éclair."
        }
      ],
      "advice": "Pour des journées longues et le multimédia, c’est une alternative au Pro Max si tu n’as pas besoin de zoom optique.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-15-plus-p73960/test.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/apple-iphone-15-plus-review_id5847"
        }
      ]
    }
  ],
  [
    "apple-iphone-15-pro",
    {
      "summary": "Un format premium de 2023, plus léger grâce au titane et particulièrement adapté à la photo et la vidéo exigeantes. Il ne faut toutefois pas attendre l’endurance du grand modèle.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle et l’ultra grand-angle sont très convaincants, surtout de jour. Le zoom optique 3x convient aux portraits, mais ne va pas aussi loin que le 5x du Pro Max."
        },
        {
          "label": "Capture vidéo",
          "text": "Le port USB-C rapide et les fonctions vidéo professionnelles, dont le ProRes, en font un choix intéressant pour les créateurs. Il reste pertinent pour filmer simplement en 4K."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid conseille de prévoir une recharge quotidienne ; Les Numériques mesure approximativement 1 h 30 pour un plein. Usage intensif et batterie vieillissante réduisent la marge."
        }
      ],
      "advice": "Pour les prises de vue créatives sans le format Max. Si tu filmes en haute définition, prévois assez de stockage.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1821899_test-apple-iphone-15-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-15-pro-p72087/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-15-pro-max",
    {
      "summary": "Ce grand iPhone de 2023 se démarque surtout par son zoom 5x et son châssis allégé en titane. Un bon candidat pour voyager et filmer, sans être un champion de la recharge.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le 5x optique permet de cadrer des monuments ou des animaux éloignés plus finement que le 3x du 15 Pro ; pour les portraits proches, le cadrage intermédiaire est souvent préférable."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K Dolby Vision et les possibilités ProRes via USB-C sont adaptées aux vidéos ambitieuses, avec plusieurs focales disponibles."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu environ une journée et demie en usage courant. La recharge est relativement lente : si tu filmes beaucoup, une batterie saine est particulièrement importante."
        }
      ],
      "advice": "Si ton usage est surtout lecture et autonomie plutôt que zoom ou vidéo avancée, le 15 Plus mérite d’être comparé.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1811397_test-iphone-15-pro-max"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-15-pro-max-p73959/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-16",
    {
      "summary": "Un iPhone de 2024 simple et puissant, avec de bons résultats photo et vidéo. L’écran à 60 Hz et l’absence de vrai téléobjectif le différencient toujours du Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les photos sont détaillées avec une bonne cohérence de couleur entre les deux focales. Le mode nuit éclaircit parfois trop l’ambiance ; le recadrage 2x est moins précis qu’un téléobjectif dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s est bien maîtrisée. Le Mix audio permet de privilégier certaines voix et d’améliorer des vidéos familiales après capture."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid considère qu’une journée est réaliste à condition de modérer les usages gourmands. Il ne faut pas attendre un modèle spécialisé dans les records d’endurance."
        }
      ],
      "advice": "À privilégier si tu veux la simplicité et la puissance iOS sans prendre le Pro. Si batterie et écran plus grand comptent, regarde le 16 Plus.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2362376_test-de-liphone-16-un-bon-smartphone-mais-pas-pour-tout-le-monde"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-16-p74130/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-16-plus",
    {
      "summary": "Le grand iPhone de 2024 pour profiter des mêmes fonctions photo et vidéo que le 16 avec un écran plus vaste et une réserve de batterie supérieure. L’affichage reste limité à 60 Hz.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 48 Mpx et le recadrage 2x sont convaincants en bonne lumière ; l’ultra grand-angle est moins à l’aise dans les scènes difficiles. Aucun zoom optique longue distance."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques apprécie la capture 4K à 60 i/s et le Mix audio, particulièrement utile lorsque tu filmes des personnes dans un environnement bruyant."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 11 h 42 d’utilisation continue dans son test, de quoi traverser une grosse journée, mais moins que certains concurrents. La charge filaire reste modeste."
        }
      ],
      "advice": "Privilégie-le au 16 compact pour le confort multimédia et la durée d’utilisation, ou le Pro Max si tu souhaites davantage de zoom et un écran 120 Hz.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2361492_test-de-liphone-16-plus-il-a-tout-dun-pro-ou-presque"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-16-plus-p75566/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-16-pro",
    {
      "summary": "Un iPhone premium de 2024 particulièrement adapté à ceux qui veulent photographier et filmer sans choisir le grand Pro Max. Le téléobjectif 5x et l’endurance améliorée sont de vrais progrès sur le 15 Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les trois focales couvrent de nombreuses situations, dont le zoom optique 5x et l’ultra grand-angle 48 Mpx. Frandroid apprécie le progrès de nuit, malgré un HDR parfois trop prononcé."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 120 i/s permet des ralentis très détaillés ; le traitement audio est aussi intéressant pour isoler les voix. La commande photo physique demande un temps d’adaptation."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques a mesuré 26 h 45 en streaming vidéo dans son protocole, presque trois heures de plus que le 15 Pro. La charge reste plus lente que sur de nombreux Android."
        }
      ],
      "advice": "À choisir pour la photo et la vidéo dans un format moins imposant. Le 15 Pro reste pertinent si le zoom 5x ne t’est pas utile.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2345252_test-iphone-16-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-16-pro-p74131/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-16-pro-max",
    {
      "summary": "Le grand haut de gamme Apple de 2024 pour les amateurs de vidéos, de jeux et de grands écrans. Il progresse surtout en autonomie par rapport au 15 Pro Max, sans révolutionner l’expérience quotidienne.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 5x et les deux capteurs 48 Mpx permettent de passer d’une photo panoramique à un sujet éloigné. Les styles photographiques offrent davantage de contrôle du rendu."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 120 i/s et la possibilité d’enregistrer en ProRes sur un stockage externe adapté intéressent particulièrement les créateurs. L’amélioration audio est utile pour les prises de voix."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté une meilleure endurance que sur le 15 Pro Max, pouvant approcher deux jours selon l’usage ; le jeu et la photo consomment davantage. Les Numériques a mesuré 27 h 06 en laboratoire."
        }
      ],
      "advice": "Pour du multimédia fréquent loin d’une prise, son grand format est un bon choix si le poids et l’encombrement ne te gênent pas.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2354720_test-iphone-16-pro-max-il-est-urgent-dattendre"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-16-pro-max-p75569/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-16e",
    {
      "summary": "L’iPhone plus accessible de 2025 mise sur la puissance et une bonne autonomie dans un format 6,1 pouces. En échange, il n’a qu’une seule caméra arrière et ne dispose pas de MagSafe.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le 48 Mpx réalise de bonnes images en lumière favorable et offre un recadrage 2x. De nuit, le bruit et les sujets en mouvement restent plus délicats ; il manque l’ultra grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K du capteur principal est utile pour les souvenirs courants ; l’absence d’ultra grand-angle réduit la souplesse pour filmer des groupes ou des paysages."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a passé facilement une journée même avec des usages gourmands. Clubic rapporte un jour et demi sur son usage, et environ 1 h 30 pour la recharge."
        }
      ],
      "advice": "Pour entrer dans l’univers iPhone et privilégier l’endurance, il est intéressant. Pour davantage de cadrages photo, compare au 16.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2536883_test-de-liphone-16e-jaurais-adore-ladorer"
        },
        {
          "name": "Clubic",
          "url": "https://www.clubic.com/test-iphone-16-e-apple-low-cost.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-17",
    {
      "summary": "Le modèle standard d’Apple de 2025 est particulièrement équilibré : écran fluide, caméra avant renouvelée et puissance ample pour le quotidien. Le zoom optique reste réservé aux Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux modules 48 Mpx capturent des images détaillées de jour ; le 2x est un recadrage plutôt qu’une vraie focale dédiée. Le capteur avant carré 18 Mpx facilite les selfies à plusieurs."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s à l’avant et à l’arrière. Le Mix audio permet de retravailler le son après l’enregistrement, pratique pour faire ressortir une conversation."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques estime qu’une journée et demie est possible en usage équilibré. Frandroid confirme une bonne endurance générale, mais les jeux 3D font fondre la batterie plus rapidement."
        }
      ],
      "advice": "À privilégier si tu veux l’expérience iPhone complète sans fonctions professionnelles de zoom ou de vidéo. Le 17 Pro est plus intéressant pour de longues sessions exigeantes.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2811765_test-de-liphone-17-le-meilleur-moment-pour-passer-chez-apple"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-17-p77040/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-17-air",
    {
      "summary": "Le pari de 2025 : un iPhone très fin et confortable à transporter, mais dont la conception impose des sacrifices bien réels sur la batterie et la photo. Il convient avant tout à ceux qui aiment son format.",
      "sections": [
        {
          "label": "Photo",
          "text": "Son unique capteur arrière ne peut remplacer les différents objectifs d’un 17 Pro. La caméra frontale adapte néanmoins son cadrage aux photos de groupe, un point apprécié par Les Numériques."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s en Dolby Vision est possible à l’avant et au dos. La double capture permet d’enregistrer deux vues simultanément, mais l’absence d’ultra grand-angle limite les plans larges."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a peiné à finir une journée sans recharge en usage varié et les tâches gourmandes épuisent vite la batterie. Les Numériques a obtenu un résultat plus favorable en usage simulé, mais inférieur à celui du 17. Une journée raisonnable reste possible."
        }
      ],
      "advice": "Ne le privilégie pas pour les longues sorties ou les jeux. Le 17 standard est un choix plus polyvalent si la finesse n’est pas ta priorité.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2806875_test-de-liphone-air-liphone-que-je-ne-veux-pas-quitter-mais-que-je-ne-vous-recommanderai-jamais"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-17-air-p76292/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-17-pro",
    {
      "summary": "Un haut de gamme de 2025 pensé pour les usages exigeants et la création de contenu, dans un format plus compact que le Pro Max. Ses progrès se ressentent surtout dans les sessions prolongées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le nouveau téléobjectif 48 Mpx offre un vrai zoom 4x ; le 8x utilise le centre du capteur et n’est pas une seconde optique. La caméra frontale carrée permet de choisir le cadrage sans tourner le téléphone."
        },
        {
          "label": "Capture vidéo",
          "text": "Le format ProRes RAW intéresse les créateurs qui retouchent leurs séquences ; pour les vidéos familiales, la 4K fluide et stabilisée suffit amplement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé 7 h 24 d’écran en usage mixte intensif et une journée complète confortable. Avec un adaptateur compatible, environ 50 % peuvent être récupérés en 20 minutes."
        }
      ],
      "advice": "Si tu filmes régulièrement et veux un téléobjectif polyvalent sans grand format, c’est un choix cohérent.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2798809_test-iphone-17-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-17-pro-p77042/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-17-pro-max",
    {
      "summary": "Le grand haut de gamme Apple de 2025, adapté aux longues journées de travail, à la vidéo et aux jeux. Son autonomie et son écran sont ses principaux arguments face au Pro, au prix d’un appareil lourd.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo comprend trois capteurs 48 Mpx et le zoom 4x avec recadrage 8x, efficace surtout en journée. Frandroid note que l’ultra grand-angle reste moins convaincant la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K jusqu’à 120 i/s selon le mode et les fonctions vidéo professionnelles sont utiles pour les créateurs. Le très grand écran facilite la lecture et le montage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid rapporte parfois plus de 50 % en fin de journée modérée et encore 26 % après plus de sept heures d’écran. L’usage exact et la variante influent sur les résultats."
        }
      ],
      "advice": "Si tu veux la meilleure marge de batterie dans cette famille et apprécies les grands écrans, préfère le Max ; le 17 Pro conserve les atouts photo dans un format plus maniable.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/2820811_test-iphone-17-pro-max"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-17-pro-max-p77041/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-17e",
    {
      "summary": "L’iPhone plus accessible de 2026 mise sur la simplicité et une endurance appréciable. Il reste limité en photographie si tu recherches de nombreux cadrages ou des images nocturnes très fines.",
      "sections": [
        {
          "label": "Photo",
          "text": "L’unique caméra arrière 48 Mpx offre de bons clichés de jour, mais les textures complexes et le zoom numérique mettent ses limites en évidence. Le portrait logiciel est agréable, parfois un peu abrupt."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est disponible sur les caméras avant et arrière ; le module arrière prend en charge le Dolby Vision. Pas d’ultra grand-angle pour cadrer un groupe dans une pièce étroite."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid termine une journée modérée avec environ 30 % de réserve. Les Numériques confirme une journée confortable ; le jeu et les prises de vue nombreuses réduisent naturellement l’autonomie."
        }
      ],
      "advice": "Intéressant si la batterie et l’iOS accessible priment sur les possibilités photo. Si tu photographies beaucoup, compare avec le 17.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/3033221_jai-teste-liphone-17e-il-est-mieux-mais-ce-nest-pas-le-meilleur-a-acheter"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-17e-p77316/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-se-2022",
    {
      "summary": "Un petit iPhone avec bouton Touch ID et une puce toujours véloce, surtout pertinent pour les appels, messages et applications du quotidien. Il fait davantage de concessions sur l’écran, la photo et la batterie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Son unique capteur 12 Mpx profite du traitement de l’A15 pour les photos courantes, mais l’absence d’ultra grand-angle et de téléobjectif limite les cadrages. Il ne dispose pas du mode nuit des iPhone plus récents."
        },
        {
          "label": "Capture vidéo",
          "text": "La stabilisation optique et la 4K à 60 i/s sont appréciables malgré le bloc photo très simple ; les selfies vidéo restent limités à la Full HD."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a atteint juste une journée lors d’un usage soutenu. Les Numériques constate une progression sur le SE 2020, sans en faire un modèle endurant."
        }
      ],
      "advice": "À choisir pour le format et Touch ID, pas pour regarder longtemps des séries ou jouer loin d’une prise.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-se-2022-p67051/test.html"
        },
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/1271599_test-apple-iphone-se-5g-2022-smartphone-compact"
        }
      ]
    }
  ],
  [
    "google-pixel-6a",
    {
      "summary": "Un compact de milieu de gamme de 2022 qui sait encore prendre de belles photos sans réglage. Attention en revanche à son endurance et au programme de batterie touchant certains exemplaires.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le traitement Google tire beaucoup du capteur 12,2 Mpx. Les photos en journée sont précises et celles de nuit restent convaincantes, même si les Pixel 6 et 6 Pro récupèrent davantage de détails."
        },
        {
          "label": "Capture vidéo",
          "text": "La caméra arrière filme en 4K à 60 i/s avec stabilisation optique, intéressante pour de courtes séquences en déplacement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid constate une journée en usage modéré, avec une recharge lente. Google a limité la capacité et la recharge de certains appareils après 400 cycles par mise à jour de sécurité en 2025."
        }
      ],
      "advice": "En occasion, vérifie la batterie et que la mise à jour de sécurité est installée. Le programme d’assistance de Google a pris fin le 8 juillet 2026.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1405341_test-google-pixel-6a"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-6a-p68543/test.html"
        },
        {
          "name": "Google",
          "url": "https://support.google.com/pixelphone/answer/16340779?hl=fr"
        }
      ]
    }
  ],
  [
    "google-pixel-7",
    {
      "summary": "Un modèle de 2022 à privilégier pour des photos spontanées de personnes ou de paysages, sans investir dans un grand Pro. Son autonomie convient à une utilisation classique plutôt qu’à une journée très intensive.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle 50 Mpx donne des images bien détaillées et le recadrage 2x est convaincant. L’absence de téléobjectif limite surtout les sujets loin de toi ; les portraits en mouvement peuvent laisser des défauts de détourage."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s est convaincante selon Les Numériques, notamment pour le rendu des couleurs. Le grand-angle stabilisé optiquement est pratique pour filmer en marchant."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relevait encore 23 à 28 % en fin de journée avec quatre à cinq heures d’écran, mais le partage de connexion a épuisé rapidement la batterie. Les Numériques a mesuré 1 h 44 pour la recharge."
        }
      ],
      "advice": "Pour une utilisation photo quotidienne, il reste séduisant si la batterie est en bon état. Pour des zooms, préfère le Pixel 7 Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1499606_test-google-pixel-7"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-7-p67603/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-7-pro",
    {
      "summary": "Cet ancien haut de gamme reste intéressant pour la photo de voyage, les animaux et le grand écran. Sa grande polyvalence ne signifie pas qu’il soit le meilleur choix pour l’endurance ou le jeu prolongé.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 5x et le traitement Super Res Zoom aident à cadrer les sujets éloignés ; l’ultra grand-angle avec autofocus permet aussi la macro. Le rendu peut accentuer les contrastes."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est utilisable avec les différents modules et la stabilisation électronique est soignée. Le HDR 10 bits enrichit les scènes contrastées selon le mode choisi."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a généralement obtenu une journée et demie en usage varié, mais les jeux ou la vidéo sollicitent fortement la batterie. Les Numériques confirme une journée confortable sans record."
        }
      ],
      "advice": "Si tu l’achètes reconditionné, privilégie un exemplaire dont l’autonomie est vérifiée plutôt que son seul équipement photo.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1497532_test-google-pixel-7-pro-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-7-pro-p67605/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-7a",
    {
      "summary": "Un compact de 2023 très réussi en photo, avec un écran 90 Hz plus agréable que celui du 6a. Son endurance reste l’un des compromis du milieu de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le traitement Google réussit particulièrement les portraits et le zoom numérique 2x est exploitable. Il n’y a pas de vrai téléobjectif pour conserver les détails à grande distance."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K jusqu’à 60 i/s ; la stabilisation optique du module principal limite les secousses lorsque tu filmes à main levée. L’absence de téléobjectif limite les sujets éloignés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime qu’il traverse une journée en usage raisonnable, guère davantage ; Les Numériques est plus sévère. Certains exemplaires peuvent être concernés par un gonflement de batterie reconnu par Google."
        }
      ],
      "advice": "Contrôle l’éligibilité au programme de réparation de Google et l’état de la batterie ; n’utilise pas un appareil présentant un gonflement.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1682707_test-google-pixel-7a-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-7a-p71639/test.html"
        },
        {
          "name": "Google",
          "url": "https://support.google.com/pixelphone/answer/16043453?hl=fr"
        }
      ]
    }
  ],
  [
    "google-pixel-8-pro",
    {
      "summary": "Un haut de gamme de 2023 qui reste séduisant pour la photo et le confort d’un grand écran, avec un suivi logiciel long. Les applications très gourmandes ne sont toutefois pas sa spécialité.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal réussit même les contre-jours, avec un rendu parfois flatteur. Le téléobjectif 5x et l’ultra grand-angle amélioré donnent une vraie variété de cadrages."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s à l’avant comme à l’arrière. Video Boost peut améliorer le rendu dans des conditions difficiles ; ce traitement n’est pas identique à la vidéo enregistrée directement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid atteint une journée d’utilisation, mais les jeux et usages lourds font rapidement baisser la jauge. Les Numériques regrette également une endurance un peu légère."
        }
      ],
      "advice": "C’est la polyvalence photo plutôt que le jeu intensif ou la vitesse de recharge qui justifie son choix.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/1823617_test-google-pixel-8-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-8-pro-p71905/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-9",
    {
      "summary": "Un smartphone premium de 2024 facile à prendre en main, avec une photo très accessible sans passer à la version Pro. Sa principale concession est l’absence de téléobjectif et sa recharge reste lente.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle et l’ultra grand-angle se comportent bien de jour comme de nuit, ce dernier étant même étonnamment exploitable en basse lumière. Les portraits peuvent paraître artificiellement accentués."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture vidéo 4K convient aux souvenirs courants ; le zoom numérique 2x est utile, mais n’offre pas la flexibilité du téléobjectif du Pro."
        },
        {
          "label": "Autonomie",
          "text": "Les tests convergent sur une journée possible, sans autonomie exceptionnelle dans les usages gourmands. Les Numériques a mesuré environ 1 h 39 de recharge complète."
        }
      ],
      "advice": "Si tu prends surtout des photos au quotidien, c’est un bon compromis. Pour photographier des sujets éloignés, regarde les Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2314040_test-du-google-pixel-9-un-7-10-qui-ne-demande-qua-devenir-un-8-10"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-9-p74530/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-9-pro",
    {
      "summary": "Un haut de gamme de 2024 pour ceux qui veulent les capacités photo du Pro XL sans transporter un très grand smartphone. Le format plus ramassé se paie surtout en autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Il reprend la photo du XL : zoom optique 5x de qualité et recadrages convaincants de jour jusqu’au 10x. Le traitement peut ajouter artificiellement des détails à très longue distance."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est adaptée aux souvenirs soignés ; comme sur le XL, le mode Video Boost propose une 8K traitée. Le téléobjectif aide à filmer un sujet éloigné."
        },
        {
          "label": "Autonomie",
          "text": "Le test Frandroid souligne une journée et un peu plus avec un usage raisonnable, moins en jeu. Les Numériques mesure une recharge complète d’environ 1 h 27."
        }
      ],
      "advice": "Si le zoom est important et que tu veux un téléphone maniable, le 9 Pro est intéressant ; si l’autonomie passe avant, regarde le XL.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2331166_test-google-pixel-9-pro-cette-version-compacte-a-un-defaut-genant"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-9-pro-p74531/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-9-pro-fold",
    {
      "summary": "Un pliable de 2024 qui combine le confort d’un smartphone classique fermé avec un écran intérieur très large pour lire ou organiser plusieurs applications. L’endurance dépend beaucoup de l’écran utilisé.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le traitement Google produit des images détaillées aux couleurs naturelles et un zoom 5x pratique. Les portraits et l’ultra grand-angle sont moins réguliers que sur un excellent monobloc."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s et la stabilisation offrent de belles séquences sans trépied. Le format ouvert peut être pratique pour le cadrage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid évoque une journée en usage mixte. Les Numériques a mesuré près de 14 h sur l’écran intérieur seul, près de 16 h sur l’extérieur, et environ 1 h 35 de recharge."
        }
      ],
      "advice": "À choisir pour la lecture et la productivité mobile, plutôt que pour obtenir absolument la meilleure photo ou la charge la plus rapide.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2325188_test-google-pixel-9-pro-fold"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-9-pro-fold-p75400/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-9-pro-xl",
    {
      "summary": "Le grand Google premium de 2024 combine un écran confortable, une photo très polyvalente et une endurance en progrès. La charge et les performances de jeu prolongé ne sont pas ses arguments principaux.",
      "sections": [
        {
          "label": "Photo",
          "text": "Son téléobjectif 5x est excellent de jour et Frandroid apprécie le résultat jusque 10x. Au-delà, surtout de nuit, l’image perd en détails ; les retouches IA peuvent modifier la texture réelle."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est intéressante pour des séquences fluides ; la 8K est proposée via le traitement Video Boost. Les différentes focales permettent de varier les plans en voyage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé environ 13 h 50 d’usage continu simulé, mieux que ses prédécesseurs. Les Numériques confirme une journée confortable sans en faire le plus endurant du haut de gamme."
        }
      ],
      "advice": "À privilégier si tu aimes les grands écrans et le zoom. Le 9 Pro reprend la photo dans un format plus compact, mais avec moins de marge de batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2321798_test-du-google-pixel-9-pro-xl-il-a-tout-dun-grand-sauf-la-puissance"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-9-pro-xl-p75399/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-9a",
    {
      "summary": "Un milieu de gamme de 2025 dont l’autonomie progresse nettement sur les générations Pixel a précédentes, tout en conservant la photo simple et efficace de Google.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal produit de belles images de jour et de nuit malgré sa définition inférieure au 8a. L’ultra grand-angle est plus ordinaire et le mode nuit montre ses limites."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s convient aux souvenirs. Les Numériques rappelle que la stabilisation Active impose de descendre à la Full HD à 30 i/s : à choisir selon que tu filmes en marchant ou non."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid dépasse une journée en usage mixte. Les Numériques mesure 17 h 27 selon son protocole, contre 14 h 57 sur le 8a, sans en faire un champion absolu."
        }
      ],
      "advice": "Pour les photos de famille et une meilleure autonomie que sur les anciens Pixel a, c’est un choix cohérent.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2570305_test-du-google-pixel-9a-un-solide-smartphone-milieu-de-gamme-qui-vaut-son-prix"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-9a-p75805/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-10",
    {
      "summary": "Le Pixel standard de 2025 franchit une étape avec l’arrivée d’un véritable zoom optique, ce qui le rend plus intéressant pour les voyages que ses aînés. Google a compensé ce choix par un capteur principal plus petit.",
      "sections": [
        {
          "label": "Photo",
          "text": "Son téléobjectif 5x rapproche les sujets distants, une amélioration majeure sur le Pixel 9. Le principal 48 Mpx reste efficace mais fait un compromis matériel, notamment quand la lumière manque."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s est disponible en façade et au dos ; le 5x donne plus de liberté à distance. La 8K via traitement reste réservée aux Pro."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a apprécié le progrès de consommation notamment en streaming. Les Numériques est plus réservé sur l’endurance et a mesuré 1 h 46 pour une recharge complète ; une journée chargée peut nécessiter un appoint."
        }
      ],
      "advice": "Idéal si le zoom manquait sur ton ancien Pixel. Pour la photo nocturne exigeante ou les usages créatifs, compare avec le Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2767939_test-du-google-pixel-10-plus-polyvalent-que-jamais-mais-pas-sans-concessions"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-10-p76839/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-10-pro",
    {
      "summary": "Un haut de gamme photo de 2025 qui rassemble les fonctions du XL dans un format plus maniable. Il est particulièrement convaincant de nuit, mais la batterie ne vise pas les records.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le traitement du mode nuit et le zoom 5x donnent de beaux résultats ; le zoom 100x reconstruit parfois des éléments inexistants et peut transformer une inscription ou un détail. À utiliser comme effet créatif plutôt que comme preuve fidèle."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s et les options de traitement Video Boost donnent davantage de liberté pour filmer en voyage. Le zoom numérique très poussé peut altérer la fidélité des détails."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid tient une journée normale, mais invite à surveiller la batterie en cas de GPS ou de photo intensive. La charge magnétique simplifie les appoints, sans accélérer fortement la charge filaire."
        }
      ],
      "advice": "Si tu souhaites une photo haut de gamme sans très grand téléphone, c’est une bonne option. Pour plus de confort de lecture et de marge de batterie, regarde le XL.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2769555_test-du-google-pixel-10-pro-le-smartphone-android-le-plus-abouti"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-10-pro-p76808/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-10-pro-fold",
    {
      "summary": "Le pliable Google de 2025 privilégie la lecture, les applications côte à côte et le grand écran occasionnel. Le format est sa vraie raison d’achat, plutôt que les performances photo absolues.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal donne de belles images de jour, et le mode nuit se débrouille bien. Frandroid souligne toutefois que l’équipement compact du pliable n’atteint pas le niveau photo des meilleurs monoblocs."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture arrière 4K à 60 i/s permet de filmer des séquences fluides ; les différents écrans facilitent le cadrage et la consultation des vidéos."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a tenu une journée mixte même en utilisant l’écran interne, mais la charge 30 W demande plus d’une heure et demie pour un plein."
        }
      ],
      "advice": "Si tu as besoin d’un écran de type tablette dans la poche, il est intéressant. Pour les jeux longs ou les photos les plus exigeantes, regarde plutôt un monobloc.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2827789_test-du-google-pixel-10-pro-fold-la-preuve-que-lintelligence-artificielle-ne-fait-pas-tout"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-10-pro-fold-p76977/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-10-pro-xl",
    {
      "summary": "Le grand haut de gamme Google de 2025 privilégie la photo, l’écran et les possibilités de retouche. Il offre une autonomie correcte, sans être le choix évident pour ceux qui veulent durer deux jours.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif et les différents cadrages offrent une réelle polyvalence. Le zoom 100x peut fabriquer des détails via l’IA : il est amusant, mais ne doit pas servir à restituer fidèlement un sujet lointain."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s et le HDR 10 bits sont utiles pour obtenir des séquences détaillées et contrastées. La 8K passe par le traitement Video Boost ; Frandroid est moins enthousiaste sur la vidéo que sur la photo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime que le XL tient bien une journée, avec un plein d’environ une heure grâce à une charge 45 W compatible. Les Numériques a mesuré 15 h 29 sur son protocole."
        }
      ],
      "advice": "Si tu privilégies le grand écran et la photo plutôt que le gaming soutenu ou une autonomie record, c’est un modèle à considérer.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/2779667_test-du-google-pixel-10-pro-xl-le-smartphone-android-abouti-existe-aussi-en-grand"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-10-pro-xl-p76982/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-10a",
    {
      "summary": "Un milieu de gamme de 2026 qui préfère perfectionner la formule du 9a plutôt que la changer. Il convient à une utilisation quotidienne et au visionnage de vidéos, avec un suivi logiciel long.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le duo grand-angle 48 Mpx et ultra grand-angle reste celui du 9a. Le traitement Google est pratique pour les photos spontanées, mais aucun téléobjectif ne permet de cadrer proprement un sujet lointain."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo reprend les possibilités 4K de la génération 9a. L’absence de téléobjectif limite cependant les prises de vue de sujets éloignés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 17 h 56 au test PCMark en 60 Hz, contre 15 h 09 en mode dynamique. Les Numériques a obtenu 1 h 39 de recharge complète, soit un progrès sur son prédécesseur."
        }
      ],
      "advice": "Si tu as déjà le 9a en bon état, le gain est modeste. Pour le zoom, mieux vaut comparer avec le Pixel 10.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/2982977_test-google-pixel-10a"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-10a-p77854/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-fold",
    {
      "summary": "Le premier pliable Google de 2023 intéresse avant tout ceux qui veulent une mini-tablette pour lire et travailler. Son poids et ses performances soutenues sont des compromis importants.",
      "sections": [
        {
          "label": "Photo",
          "text": "DXOMARK a constaté une mise au point précise et un bon rendu des scènes contrastées. Le téléobjectif 5x est utile, mais le bruit augmente en faible lumière et les portraits peuvent laisser des défauts de détourage."
        },
        {
          "label": "Capture vidéo",
          "text": "La stabilisation et la mise au point sont convaincantes lors du test vidéo 4K de DXOMARK. Dans la pénombre, les textures et le bruit sont moins bien maîtrisés."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck a mesuré près de 11 h de navigation Wi-Fi continue sur le grand écran et 92 minutes pour un plein avec un adaptateur adapté. Une utilisation intensive réduit nettement ce temps."
        }
      ],
      "advice": "En reconditionné, inspecte la charnière et l’écran intérieur, et vérifie la batterie ; choisis-le surtout pour le format pliable.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Google-Pixel-Fold-review-Foldable-smartphone-with-decent-camera.740806.0.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/google-pixel-fold-battery-test/"
        },
        {
          "name": "DXOMARK · Photo et vidéo",
          "url": "https://www.dxomark.com/google-pixel-fold-camera-test-results/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s21-fe-5g",
    {
      "summary": "Il reste plaisant pour un usage multimédia et la photo grâce à son écran fluide et ses trois focales utiles. Le modèle de 2022 est nettement moins rassurant pour une longue journée sans prise.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal produit de belles images détaillées, avec des couleurs parfois très vives. Le téléobjectif 3x est précieux pour les portraits à distance ; l’ultra grand-angle perd en qualité dans l’obscurité."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 4K à 60 images/s, à l’avant comme à l’arrière : un atout pour immortaliser des déplacements ou se filmer."
        },
        {
          "label": "Autonomie",
          "text": "Les deux rédactions jugent l’endurance modeste. Frandroid a vu la jauge passer sous 10 % vers 21 h lors d’une utilisation soutenue ; la charge 25 W ne compense pas entièrement cette faiblesse."
        }
      ],
      "advice": "Si l’autonomie est prioritaire, compare plutôt avec une génération plus récente. Contrôle l’état de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1188817_test-du-samsung-galaxy-s21-fe-une-affaire-en-or-en-cas-de-promotion"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s21-fe-p65565/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s22",
    {
      "summary": "Un petit haut de gamme de 2022 qui conserve une vraie polyvalence photo dans un format facile à transporter. Sa version européenne Exynos est moins indiquée pour les jeux longs et les grandes journées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3x est précieux dans ce format et le principal offre des images convaincantes. Les contre-jours peuvent être mal gérés et l’ultra grand-angle perd de la netteté sur les bords."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K et les différentes focales permettent de filmer des scènes variées, avec davantage de souplesse qu’un téléphone à objectif unique."
        },
        {
          "label": "Autonomie",
          "text": "En usage intensif, Frandroid a souvent approché 20 % dès le début de soirée et constaté de la chauffe. Les Numériques a trouvé l’endurance plus acceptable en laboratoire. Prudence en occasion."
        }
      ],
      "advice": "Pour un petit Samsung plus endurant, compare avec le S23. Contrôle particulièrement l’état de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1236641_test-du-samsung-galaxy-s22-la-succession-est-assuree"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s22-p66009/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s22-plus",
    {
      "summary": "Ce grand Samsung de 2022 est mieux armé que le S22 compact pour l’endurance tout en conservant la même photo. Le jeu soutenu et la chauffe de la version européenne restent ses points faibles.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc reprend celui du S22, avec un vrai téléobjectif 3x utile pour les portraits. La gestion des fortes lumières et les scènes de nuit ne sont pas toujours irréprochables."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 8K à 24 i/s et dispose d’un mode vidéo Pro, avec quelques options créatives. Le téléobjectif 3x donne de la liberté pour cadrer à distance."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid arrive à une journée entière en usage modéré. Les Numériques a mesuré 58 minutes pour la recharge avec un bloc 45 W, sans gain notable face à un bloc 25 W."
        }
      ],
      "advice": "Le S23+ mérite d’être considéré si tu recherches une meilleure endurance et des performances plus stables.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1247181_test-samsung-galaxy-s22-plus"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s22-p66011/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s22-ultra",
    {
      "summary": "Ce grand format de 2022 garde de sérieux arguments pour les photos à distance et la prise de notes. En revanche, la version européenne ne brille ni par son endurance ni par la régularité de ses performances en jeu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Ses deux téléobjectifs optiques 3x et 10x donnent une vraie liberté pour les sujets éloignés ; le capteur principal reste convaincant de nuit. Les portraits ne sont pas son point le plus fort."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo peut monter en 8K à 24 i/s ; la stabilisation et le choix de focales sont intéressants pour filmer en voyage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté une journée tout juste avec l’Exynos 2200 et environ 69 % de charge en 30 minutes avec un chargeur adapté. Les Numériques a obtenu un résultat plus favorable en laboratoire. Ne compte pas sur deux jours avec un exemplaire ancien."
        }
      ],
      "advice": "À considérer pour son S Pen et son zoom, plutôt que pour le gaming prolongé. Vérifie la batterie en reconditionné.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1227781_test-samsung-galaxy-s22-ultra-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s22-ultra-p66013/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s23-fe",
    {
      "summary": "Un haut de gamme accessible de 2023 qui permet de profiter d’un vrai zoom optique sans choisir le S23 standard. Il est un peu moins rassurant en autonomie et en performances soutenues.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx est très convaincant et le téléobjectif 3x permet de beaux portraits. L’ultra grand-angle est correct, mais la scène de nuit peut parfois être trop éclaircie par le traitement."
        },
        {
          "label": "Capture vidéo",
          "text": "DXOMARK a constaté des irrégularités de mise au point et de texture dans les vidéos en faible lumière. Il convient mieux aux séquences bien éclairées."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge l’autonomie satisfaisante, mais inférieure à ce qu’on attend de la famille S23. Pour des journées chargées, mieux vaut anticiper une recharge."
        }
      ],
      "advice": "Si le prix est proche de celui du Galaxy S23, compare les deux : ce dernier est plus compact et plus économe.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1879871_test-samsung-galaxy-s23-fe"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/samsung-galaxy-s23-fe-camera-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s23-plus",
    {
      "summary": "Le grand S23 de 2023 offre un écran confortable et une autonomie solide sans l’encombrement du S Pen et du bloc photo Ultra. C’est une option équilibrée pour le multimédia.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3x élargit les possibilités pour les portraits et scènes à distance modérée ; les couleurs restent un peu accentuées. Le niveau de détail des visages pourrait être meilleur."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K est adaptée à la plupart des vidéos de famille, avec trois focales utiles pour changer de cadrage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu 29 h d’utilisation avant d’atteindre 22 %, avec plus de cinq heures d’écran. Les Numériques confirme une endurance supérieure au S22+ ; la charge 45 W complète prend environ une heure."
        }
      ],
      "advice": "Si tu privilégies la batterie et le grand écran plutôt que le zoom 10x, compare-le au S23 Ultra.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1614045_test-samsung-galaxy-s23-plus-smartphones"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s23-p71003/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s23-ultra",
    {
      "summary": "Un ancien très haut de gamme de 2023 qui améliore nettement le S22 Ultra en puissance soutenue et en autonomie. Il s’adresse surtout aux utilisateurs qui acceptent un grand téléphone pour avoir un zoom et un stylet.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les téléobjectifs 3x et 10x donnent une vraie souplesse en voyage ; le principal 200 Mpx est performant, mais l’ultra grand-angle montre ses limites de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo monte à 8K à 30 i/s ou 4K à 60 i/s. La stabilisation et plusieurs focales sont utiles pour saisir les scènes de voyage ; DXOMARK note aussi des limites selon la luminosité."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a entamé une troisième journée après environ 7 h 25 d’écran réparties sur deux jours : un usage modéré, pas une promesse pour tous. Le Snapdragon 8 Gen 2 est plus rassurant que l’Exynos du S22 Ultra."
        }
      ],
      "advice": "Très intéressant pour la photo à distance et le S Pen. En occasion, vérifie la batterie et le bon fonctionnement des objectifs.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1603445_test-samsung-galaxy-s23-ultra-smartphone"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/samsung-galaxy-s23-ultra-camera-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s24-fe",
    {
      "summary": "Un modèle de 2024 intéressant pour retrouver l’expérience haut de gamme Samsung avec un grand écran et un vrai zoom, malgré quelques compromis photo et une recharge modeste.",
      "sections": [
        {
          "label": "Photo",
          "text": "Son principal 50 Mpx est efficace de jour et le téléobjectif équivalent 75 mm est précieux pour les portraits. Les modules secondaires sont moins convaincants quand la lumière manque."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques confirme que le module arrière peut filmer jusqu’en 8K à 30 i/s. La 4K reste souvent plus pratique pour des vidéos familiales et préserver le stockage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé 15 à 18 h en usage mixte et environ 10 h en usage très intensif ; la charge 25 W complète a pris un peu plus de 1 h 15."
        }
      ],
      "advice": "Si tu souhaites une expérience Samsung complète à un prix plus accessible, il est intéressant ; compare le S24 compact si le format compte.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2372794_test-samsung-s24-fe-une-belle-porte-dentree-chez-les-s24-mais-qui-arrive-un-peu-tard"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s24-fe-p74898/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s24-plus",
    {
      "summary": "Un grand haut de gamme de 2024 bien adapté au multimédia grâce à son écran 6,7 pouces. La version européenne Exynos est globalement solide, sans égaler l’Ultra en zoom ni en puissance soutenue.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3x donne des portraits et cadrages utiles ; Frandroid note cependant quelques erreurs de mise au point sur des sujets en mouvement et des reflets lumineux de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture vidéo 4K et le mode 8K du bloc arrière offrent plusieurs possibilités ; les options Galaxy AI permettent aussi de modifier la vitesse de lecture après capture."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid arrive jusqu’à une journée et demie sans jeu exigeant. Les Numériques a mesuré 1 h 06 pour une recharge complète à 45 W."
        }
      ],
      "advice": "Si ton besoin principal est un grand écran équilibré, le Plus est intéressant ; pour les jeux les plus lourds ou le zoom, regarde l’Ultra.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1931332_test-samsung-galaxy-s24-plus"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s24-p74508/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s24-ultra",
    {
      "summary": "Un grand haut de gamme de 2024 adapté aux jeux exigeants, au zoom et à la prise de notes. Son écran et sa puissance en font un modèle complet si tu apprécies les téléphones imposants.",
      "sections": [
        {
          "label": "Photo",
          "text": "Il remplace le 10x optique du S23 Ultra par un téléobjectif 5x de 50 Mpx. Frandroid a trouvé la plage 3x à 10x particulièrement polyvalente, y compris au grossissement numérique 10x."
        },
        {
          "label": "Capture vidéo",
          "text": "Il dispose d’un ensemble de focales et de fonctions vidéo riche, dont un ralenti généré par logiciel à partir d’une séquence existante. C’est différent d’un vrai enregistrement à haute cadence."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques a mesuré 20 h 18 d’usage simulé avant extinction ; Frandroid relève moins que le S23 Ultra sur son protocole, mais une très bonne endurance quotidienne. La charge plafonne à 45 W."
        }
      ],
      "advice": "Si tu veux surtout la puissance, le zoom et le S Pen, il reste pertinent ; ne change pas uniquement pour gagner de la batterie sur le S23 Ultra.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1918667_test-samsung-galaxy-s24-ultra"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s24-ultra-p74161/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s25",
    {
      "summary": "Le petit haut de gamme Samsung de 2025 gagne surtout en efficacité et en performances. Il reste maniable et polyvalent pour une utilisation quotidienne, sans être destiné aux plus longues sessions loin d’une prise.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3x est rare dans ce format et permet de varier les portraits. Frandroid apprécie le mode nuit, mais a observé quelques défauts de détourage et du bruit dans l’obscurité."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques apprécie la stabilisation du bloc arrière, qui peut filmer jusqu’en 8K à 30 i/s ; la caméra avant filme également en 4K à 60 i/s."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu une journée sans inquiétude, tandis que Les Numériques a constaté une nette amélioration en laboratoire sur le S24. La charge filaire reste à 25 W."
        }
      ],
      "advice": "Pour une puissance premium avec un format compact, c’est une solution équilibrée ; pour une plus grande batterie, regarde le Plus.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2492280_test-du-samsung-galaxy-s25-sans-surprise-mais-pas-sans-saveur"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s25-p76225/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s25-edge",
    {
      "summary": "Ce Samsung de 2025 privilégie une silhouette exceptionnellement fine et légère. Il faut accepter les conséquences concrètes de ce choix : une autonomie réduite et aucun téléobjectif.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur 200 Mpx offre beaucoup de détails en journée et un recadrage 2x exploitable. PhoneArena juge aussi le 4x correct en bonne lumière, mais la qualité décline nettement au-delà."
        },
        {
          "label": "Capture vidéo",
          "text": "Le grand-angle stabilisé et l’ultra grand-angle permettent de filmer des scènes courantes ; un S25 équipé d’un téléobjectif donnera plus de liberté pour filmer de loin."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid constate qu’il peine à terminer une journée normale à cause de sa petite batterie. Pour une utilisation intensive loin d’une prise, ce compromis peut peser lourd."
        }
      ],
      "advice": "Ne le choisis pas uniquement parce qu’il est un haut de gamme : le S25 Plus est préférable si tu privilégies l’autonomie ou le zoom.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2646685_test-du-samsung-galaxy-s25-edge-a-qui-peut-on-vraiment-recommander-ce-smartphone"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/samsung-galaxy-s25-edge-review_id7329"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s25-fe",
    {
      "summary": "Un modèle de 2025 qui offre un grand écran, un vrai téléobjectif et les fonctions Galaxy S à un niveau de gamme plus accessible. Il est intéressant pour les usages mixtes plutôt que la photo nocturne exigeante.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx stabilisé et le téléobjectif 3x permettent plusieurs cadrages utiles. Frandroid a en revanche constaté des portraits nocturnes difficiles à réussir."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques confirme la capture jusqu’en 4K à 120 i/s selon les modes et en 8K à 30 i/s. Les trois focales sont appréciables en voyage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime une bonne endurance pour le streaming mais a constaté une baisse de 13 % après 30 minutes de Fortnite. Les Numériques a mesuré 1 h 23 pour le plein avec un adaptateur compatible 45 W."
        }
      ],
      "advice": "Si le zoom et un grand écran sont importants sans passer au prix du S25 Ultra, compare ce FE avec les autres Galaxy de la gamme.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2808149_test-samsung-galaxy-s25-fe-le-meilleur-rapport-performances-prix-de-la-gamme-galaxy-s"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s25-fe-p75758/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s25-plus",
    {
      "summary": "Le grand Galaxy de 2025 pour profiter de la puissance et d’un bel écran sans le format Ultra. La photo évolue peu, mais son équipement reste complet.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal réussit les détails et les couleurs en journée ; le zoom 3x rapproche les sujets. Frandroid constate en revanche que l’ultra grand-angle perd en précision, surtout de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "Le mode double enregistrement permet d’associer les caméras avant et arrière dans une même vidéo. Les trois focales aident à varier les cadrages, sans le zoom longue distance de l’Ultra."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a décroché une journée avec un usage intensif mélangeant jeu, photo et streaming. Le grand écran et le processeur puissants sollicitent la batterie ; elle n’est pas inépuisable."
        }
      ],
      "advice": "Si tu veux surtout un grand écran rapide, c’est une alternative plus simple que l’Ultra. Pour le zoom et la macro, l’Ultra est mieux équipé.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2492460_test-du-samsung-galaxy-s25-plus-un-bon-smartphone-sans-prise-de-risque"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/samsung-galaxy-s25-plus-review_id6902"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s25-ultra",
    {
      "summary": "Un haut de gamme de 2025 polyvalent pour la photo, le jeu et le multimédia. Il améliore le S24 Ultra par petites touches plutôt que de transformer complètement l’expérience.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le nouveau module ultra grand-angle 50 Mpx améliore les gros plans ; les zooms 3x et 5x sont très utiles. Frandroid apprécie les tons de peau plus naturels, mais le traitement de nuit peut lisser les détails."
        },
        {
          "label": "Capture vidéo",
          "text": "Les séquences en luminosité moyenne sont mieux rendues que sur le S24 Ultra. La réduction des bruits dans une vidéo après capture peut être utile sans faire de miracles."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid termine ses journées intensives avec de la marge ; Les Numériques mesure 24 h 21 en usage simulé. Avec un chargeur approprié, le test Frandroid a obtenu 70 % en 30 minutes."
        }
      ],
      "advice": "Son zoom et son écran conviennent très bien à un usage ambitieux, mais ne change pas de S24 Ultra si les différences photo ne t’intéressent pas.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2482652_test-samsung-galaxy-s25-ultra"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s25-ultra-p75590/test.html"
        }
      ]
    }
  ]
]);

export function approvedReview(id: string) {
  return reviews.get(id);
}

export function ReviewText({ review }: { review: Review }) {
  return (
    <>
      <p>{review.summary}</p>
      <dl className="space-y-3">
        {review.sections.map(({ label, text }) => (
          <div key={label}>
            <dt className="font-semibold">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted">{review.advice}</p>
      <details>
        <summary className="cursor-pointer py-2 text-sm">Sources de l’avis GuidePhone</summary>
        <ul className="flex flex-wrap gap-x-4 text-sm">
          {review.sources.map(({ name, url }) => (
            <li key={url}>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-4" href={url}>{name}</a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
