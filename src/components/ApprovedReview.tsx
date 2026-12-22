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
  ],
  [
    "apple-iphone-18-pro",
    {
      "summary": "Le modèle premium de 2026 à privilégier pour la vidéo ambitieuse et les photos du quotidien dans un format moins imposant que le Max. La qualité au très long zoom n’est pas sa spécialité.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le diaphragme variable du principal aide en basse lumière et sur certaines photos de groupe. En revanche, les zooms périscopiques de rivaux comme le Xiaomi 17 Ultra conservent davantage de détails sur les sujets très éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "DXOMARK a distingué l’iPhone 18 Pro en vidéo dans son protocole 2026, notamment pour l’exposition, la mise au point et la stabilité en mouvement. Les formats Log, la 4K et le Dolby Vision complètent cette très bonne maîtrise."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu une journée et demie en usage varié et parfois deux jours plus calmes. La variante française à tiroir SIM dispose d’une batterie légèrement différente de la version eSIM étrangère."
        }
      ],
      "advice": "Très pertinent si la vidéo est prioritaire et que tu veux éviter le grand format Max ; si tu prends surtout des photos au téléobjectif, compare les meilleurs Android.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/3254233_test-iphone-18-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-18-pro-p78845/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/apple-iphone-18-pro-camera-test/"
        }
      ]
    }
  ],
  [
    "apple-iphone-18-pro-max",
    {
      "summary": "Un choix de premier plan en 2026 pour les créateurs vidéo qui veulent aussi un très grand écran et ne pas se soucier constamment de leur chargeur. En revanche, certains concurrents Android premium donnent de meilleurs résultats au zoom photo lointain.",
      "sections": [
        {
          "label": "Photo",
          "text": "L’ouverture variable du principal aide à photographier la nuit et à obtenir davantage de profondeur de champ dans certaines scènes. Le téléobjectif 4x est excellent à distance raisonnable, mais Frandroid trouve le zoom au-delà du recadrage 8x moins convaincant que celui de certains rivaux."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo est son avantage majeur : Frandroid le place au sommet de sa génération, avec un diaphragme utile pour adapter la lumière, une stabilisation solide et des transitions fluides. La 4K à haute cadence et le Dolby Vision intéressent les vidéastes, même hors usage professionnel."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a passé deux jours sur une charge sans mode économie, avec 15 % restants après une seconde journée plus calme. Les Numériques confirme son endurance remarquable ; la variante française diffère de la version eSIM américaine."
        }
      ],
      "advice": "Si tu filmes beaucoup, c’est un des choix les plus rassurants de 2026. Pour la photo de sujets éloignés avant tout, compare-le aux meilleurs téléobjectifs Android.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/3263175_test-de-liphone-18-pro-max-si-puissant-si-endurant-et-si-cher"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-18-pro-max-p78846/test.html"
        }
      ]
    }
  ],
  [
    "apple-iphone-duo",
    {
      "summary": "Le pliable Apple de 2026 propose surtout une expérience grand écran pour lire, travailler et regarder des contenus. Son prix premium ne signifie pas qu’il offre toute la polyvalence photo des iPhone Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 48 Mpx réalise de belles photos en journée, mais de nuit les textures peuvent être lissées. Il manque un téléobjectif : au-delà du 2x, Frandroid a observé une chute sensible du détail."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K jusqu’à 120 i/s selon les modes est utile pour des souvenirs fluides. L’écran intérieur facilite le montage et la consultation des prises ; pour le zoom vidéo, les iPhone Pro restent mieux équipés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a dépassé deux jours avec un usage modéré en utilisant le téléphone ouvert aussi souvent que possible ; une utilisation plus soutenue ramène l’endurance à une journée. Les Numériques a mesuré 26 h 20 en usage simulé écran ouvert."
        }
      ],
      "advice": "À choisir pour le format pliable, pas pour avoir le meilleur photophone Apple. Compare le prix au Pro Max selon tes priorités.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/apple/3299589_jai-teste-liphone-duo-un-produit-qui-eblouit-pour-faire-oublier-ses-compromis"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/apple-iphone-duo-p78852/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-11",
    {
      "summary": "Le Pixel standard de 2026 propose un format raisonnable, la photo Google et une meilleure autonomie que précédemment. Il convient particulièrement aux utilisateurs qui veulent un téléphone simple et polyvalent plutôt qu’une puissance de jeu maximale.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le nouveau grand-angle donne de belles images de jour et de nuit. Frandroid apprécie le téléobjectif 5x et certains recadrages plus poussés ; les images à très longue distance restent dépendantes du traitement numérique."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s avec HDR 10 bits. Frandroid apprécie la stabilisation standard, mais la stabilisation renforcée en 4K est réservée aux Pro : un élément à considérer si tu filmes en bougeant beaucoup."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques constate une autonomie en progrès, sans atteindre les meilleurs modèles de la catégorie. Le plein prend environ 1 h 31 ; la recharge magnétique est compatible 25 W."
        }
      ],
      "advice": "Si tu as déjà le Pixel 10, vérifie que les progrès photo et d’endurance justifient le changement. Pour du gaming prolongé, compare les concurrents plus puissants.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/produits-android/smartphone/3211239_test-google-pixel-11-pleins-feux-sur-lia-mais-un-equipement-qui-stagne"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-11-p78616/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-11-pro",
    {
      "summary": "Un haut de gamme photo de 2026 qui mise davantage sur la facilité d’utilisation et le traitement des images que sur les performances de jeu. Sa taille est mieux adaptée aux petites mains que le Pro XL.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie la précision du capteur principal et la fidélité des tons. Le zoom Pro 120x repose sur la reconstruction de détails : garde-le pour un résultat créatif, pas pour reproduire une scène avec exactitude."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s et les options Video Boost, dont l’amélioration du mouvement et des couleurs, sont utiles pour obtenir de belles séquences. Google ajoute aussi des outils pour les créateurs qui se filment."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 15 h 45 sur PCMark, en progrès malgré une batterie légèrement plus petite. Les Numériques confirme une journée possible, mais un plein de 1 h 33."
        }
      ],
      "advice": "Si tu souhaites une photo haut de gamme et un format maniable, c’est un choix solide. Pour les jeux longs ou l’autonomie pure, compare les rivaux premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/google/3217657_mon-test-du-google-pixel-11-pro-plus-intelligent-plus-lumineux-mais-toujours-pas-une-foudre-de-guerre"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-11-pro-p78617/test.html"
        }
      ]
    }
  ],
  [
    "google-pixel-11-pro-fold",
    {
      "summary": "Le pliable Google de 2026 améliore la finition et la charnière sans révolutionner le genre. Il s’adresse surtout à ceux qui veulent une mini-tablette pour lire et travailler, pas aux acheteurs recherchant le meilleur rapport photo-prix.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les photos courantes sont réussies, mais Gadgets 360 trouve l’ultra grand-angle moins détaillé que sur les bons smartphones non pliants. Le format impose toujours des compromis sur les petits capteurs."
        },
        {
          "label": "Capture vidéo",
          "text": "Gadgets 360 trouve les vidéos arrière nettes et de bonne qualité en général, mais moins régulières et stables que celles de véritables modèles orientés vidéo."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques a mesuré 14 h 21 en usage continu sur l’écran intérieur et 15 h 05 sur l’extérieur uniquement. La charge filaire complète demande 1 h 38."
        }
      ],
      "advice": "À privilégier si le format pliable apporte une vraie valeur pour tes usages. Pour photo et vidéo, compare aussi les Pixel 11 Pro classiques.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-11-pro-fold-p78619/test.html"
        },
        {
          "name": "Gadgets 360",
          "url": "https://www.gadgets360.com/mobiles/reviews/google-pixel-11-pro-fold-review-12248965"
        }
      ]
    }
  ],
  [
    "google-pixel-11-pro-xl",
    {
      "summary": "Le grand Pixel premium de 2026 associe un écran confortable et les fonctions photo de la version Pro. Les concurrents de même gamme offrent parfois plus de puissance soutenue ou d’autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "DXOMARK constate une progression du détourage en portrait avec un flou d’arrière-plan plus graduel. Les contours complexes restent parfois imparfaits et les meilleurs Vivo et Oppo peuvent mieux séparer le sujet du fond."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques confirme une vidéo stabilisée efficace, avec capture jusqu’en 8K à 30 i/s selon les modes de traitement et 4K en façade. Les modes de zoom donnent davantage de liberté."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques a mesuré 17 h 39 en usage mixte simulé, soit plus de deux heures gagnées sur le 10 Pro XL, mais moins que certains rivaux de 2026."
        }
      ],
      "advice": "Pour le confort multimédia et la photo facile, il est intéressant. Si tu veux une endurance record, regarde aussi les grands modèles Oppo ou Xiaomi.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/google-pixel-11-pro-xl-p78618/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/google-pixel-11-pro-xl-camera-test/"
        }
      ]
    }
  ],
  [
    "honor-magic-v6",
    {
      "summary": "Un grand pliable premium de 2026 qui se distingue par la finesse, une autonomie rassurante et un bloc photo complet pour un appareil de ce genre. Il convient particulièrement à la lecture et aux applications côte à côte.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les détails et la dynamique du grand-angle même de nuit, avec une gestion soignée des lampadaires. Le téléobjectif optique 3x apporte une vraie polyvalence par rapport aux pliables sans zoom."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s et le choix de focales offrent une bonne liberté pour filmer des déplacements. L’écran intérieur permet de revoir ou monter des séquences confortablement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a régulièrement atteint deux jours avec un usage actif modéré en alternant les écrans. Le test PCMark est nettement plus court sur l’écran intérieur seul, qui reste le plus gourmand."
        }
      ],
      "advice": "Pour le format tablette dans la poche et une grande autonomie, il est convaincant. Compare le poids, les dimensions et la photo aux autres pliables premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/3152329_jai-teste-le-honor-magic-v6-ce-smartphone-peut-faire-mal-a-samsung"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Foldable-feather-light-and-with-almost-no-compromises-Honor-Magic-V6-review.1333392.0.html"
        }
      ]
    }
  ],
  [
    "honor-magic8-pro",
    {
      "summary": "Un haut de gamme de 2026 séduisant pour les longues sorties, son écran très lumineux et son équipement photo ambitieux. Le traitement des images peut toutefois manquer de naturel selon tes préférences.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx est très détaillé, mais Frandroid observe parfois un traitement trop appuyé. Le téléobjectif 200 Mpx est particulièrement utile pour les sujets éloignés et les portraits."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid apprécie la 4K à 120 i/s avec le principal et le téléobjectif, ainsi que la stabilité en mode renforcé 2,8K. Le zoom audio et la réduction du bruit du vent sont utiles en extérieur."
        },
        {
          "label": "Autonomie",
          "text": "La version européenne 6270 mAh est moins généreuse que la 7200 mAh de certains marchés. Les Numériques estime deux jours possibles en usage économe et mesure 53 minutes pour le plein avec un adaptateur 100 W."
        }
      ],
      "advice": "Si tu préfères le zoom, la luminosité de l’écran et une grosse réserve de batterie, il mérite d’être comparé aux Galaxy Ultra et aux Xiaomi premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2949175_test-du-honor-magic-8-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-magic-8-pro-p77261/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-15",
    {
      "summary": "Un haut de gamme de fin 2025 pensé pour des performances rapides, de longues sessions de jeu et une autonomie remarquable. La photographie est davantage un compromis que sur les meilleurs photophones.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 3,5x permet un vrai rapprochement des sujets et le bloc reste polyvalent, mais Frandroid juge la photo moins remarquable que la puissance et l’endurance du téléphone."
        },
        {
          "label": "Capture vidéo",
          "text": "Il peut filmer en 4K jusqu’à 120 i/s selon le mode et 8K à 30 i/s. Son écran fluide et sa puissance facilitent le visionnage et le montage, sans que cela garantisse le meilleur rendu vidéo nocturne."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève près de 20 h sur PCMark avec 20 % restants et environ deux jours en usage courant. Les Numériques obtient près de 30 h sur viSer et mesure 1 h 03 pour le plein."
        }
      ],
      "advice": "Si le gaming et l’autonomie passent avant la qualité photo absolue, c’est un choix particulièrement cohérent.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2855373_test-du-oneplus-15-il-a-tout-dun-grand-smartphone-gaming-sauf-le-prix"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-15-p77357/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-15r",
    {
      "summary": "Un smartphone de fin 2025 conçu pour obtenir une puissance et une autonomie de haut niveau sans payer le prix de la version 15. Il est très indiqué pour les jeux et le multimédia, moins pour les zooms photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle 50 Mpx stabilisé est adapté aux images courantes, mais OnePlus a supprimé le téléobjectif présent sur le 13R. Les sujets lointains se heurtent donc aux limites du recadrage."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques confirme une vidéo arrière jusqu’en 4K à 120 i/s selon les modes et une caméra avant 4K à 30 i/s. Le bloc photo plus simple limite la variété des plans face au 15."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 23 h 13 sur PCMark jusqu’à 20 % et observe seulement 14 % consommés après six heures de lecture Netflix en Wi-Fi. Une vraie référence de sa génération pour l’endurance."
        }
      ],
      "advice": "Excellent si la batterie et les performances passent en premier ; pour les portraits à distance, regarde le 15 équipé d’un téléobjectif.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2900875_test-oneplus-15r-le-smartphone-qui-etablit-un-nouveau-record-dendurance"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-15r-p77612/test.html"
        }
      ]
    }
  ],
  [
    "oppo-find-x9-ultra",
    {
      "summary": "Un premium de 2026 spécialement pensé pour la photo longue distance, avec une grande batterie et des performances soutenues. Son gabarit est imposant et justifié si tu utilises vraiment ses différents objectifs.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux téléobjectifs permettent notamment de photographier des sujets éloignés avec un vrai zoom 10x. Les Numériques le trouve supérieur à plusieurs rivaux sur ce type de cadrage ; le principal est également très ambitieux."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid confirme la 4K à cadence élevée et la 8K à 30 i/s, avec un mode de stabilisation maximale limité à la Full HD à 30 i/s. Cette dernière option est utile pour une vidéo très mouvementée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 22 h 44 sur PCMark à 250 nits et les Numériques 27 h 20 dans son usage simulé. La charge rapide permet un plein en environ 52 minutes avec le matériel adapté."
        }
      ],
      "advice": "À privilégier si le zoom photo est une priorité réelle. Si tu filmes surtout en marchant ou de nuit, compare les performances vidéo des autres premium de 2026.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3054063_jai-teste-le-smartphone-android-le-plus-cher-du-moment-et-il-ma-conquis"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oppo-find-x9-ultra-p78168/test.html"
        }
      ]
    }
  ],
  [
    "oppo-find-x10",
    {
      "summary": "Un haut de gamme de fin 2026 intéressant pour les longs trajets, la photo et la polyvalence quotidienne. Il se distingue par une réserve d’énergie impressionnante plutôt que par une puissance de jeu illimitée.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal et le téléobjectif 200 Mpx offrent beaucoup de liberté pour les sujets proches et éloignés. WhistleOut confirme cette ambition photo ; l’accessoire de conversion téléobjectif est vendu à part et non nécessaire pour les photos ordinaires."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid confirme la 4K à 120 i/s sur le principal et le téléobjectif, ainsi que la 8K à 30 i/s. Il apprécie aussi le rendu des vidéos d’un concert, tant pour l’image que le son."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 20 h 12 sur PCMark avec rafraîchissement variable et 250 nits, et extrapole deux à trois jours selon l’intensité d’utilisation. Ce résultat ne vaut pas pour des heures de jeu en continu."
        }
      ],
      "advice": "Si la photo et l’endurance sont prioritaires, compare-le au Find X10 Pro Max et aux autres premium selon leur encombrement.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3268259_test-oppo-find-x10-un-excellent-photophone-haut-de-gamme-malgre-quelques-compromis"
        },
        {
          "name": "WhistleOut",
          "url": "https://gizmag.whistleout.com.au/MobilePhones/Reviews/OPPO-Find-X10-Review"
        }
      ]
    }
  ],
  [
    "oppo-find-x10-pro-max",
    {
      "summary": "Un très grand haut de gamme de 2026 qui s’adresse aux utilisateurs de photo, vidéo et multimédia exigeants. Il offre une autonomie de premier plan et un véritable choix de focales, malgré une chauffe en charge lourde.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les trois capteurs 200 Mpx permettent un niveau de détail particulièrement intéressant, notamment sur l’ultra grand-angle selon Frandroid. Le téléobjectif 3x est pratique pour la macro et les portraits."
        },
        {
          "label": "Capture vidéo",
          "text": "Les trois caméras filment en 4K à 60 ou 120 i/s et en 8K à 30 i/s. Les profils Log et la capture Open Gate constituent un vrai atout pour ceux qui veulent monter et retravailler leurs séquences."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 20 h 24 sur PCMark jusqu’à 20 %, avec deux jours en usage courant. Les Numériques relève 26 h 05 sur son protocole sur la batterie européenne 7150 mAh."
        }
      ],
      "advice": "Pour la création de contenu et une batterie généreuse, il est très bien armé. Pour filmer longtemps, la chauffe du téléphone mérite d’être prise en compte.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3272891_test-oppo-find-x10-pro-max"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oppo-find-x10-pro-max-p79030/test.html"
        }
      ]
    }
  ],
  [
    "poco-f7",
    {
      "summary": "Un smartphone de 2025 qui privilégie la puissance et une bonne autonomie à prix contenu. Il convient particulièrement aux jeux, tandis que son bloc photo reste assez simple.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé et l’ultra grand-angle permettent plusieurs cadrages courants. Frandroid juge le zoom numérique 2x utile, mais le 10x perd nettement en précision."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s avec le principal ; Notebookcheck confirme que la caméra frontale est limitée à la Full HD à 60 i/s. C’est suffisant pour la plupart des vidéos de loisir."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid dépasse 18 h sur PCMark en 60 Hz à 250 nits et observe 15 % consommés en une heure de Fortnite. Le rafraîchissement adaptatif et les jeux plus lourds modifient ces résultats."
        }
      ],
      "advice": "À retenir pour le jeu et les applications exigeantes si la photo n’est pas ta priorité. Vérifie la variante européenne lorsque tu compares les batteries.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2648933_test-du-xiaomi-poco-f7-le-smartphone-qui-fait-tourner-tous-les-jeux-sans-exploser-votre-budget"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Poco-F7-smartphone-review-Potential-hit-for-bargain-hunters.1092382.0.html"
        }
      ]
    }
  ],
  [
    "poco-x8-pro",
    {
      "summary": "Un modèle de 2026 particulièrement intéressant pour jouer à budget contenu. La puissance et l’endurance passent ici avant la polyvalence photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo hérité du X7 Pro est satisfaisant pour les souvenirs courants. Le zoom numérique 2x peut dépanner, mais il n’y a pas de vrai téléobjectif pour conserver les détails à longue distance."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid confirme la 4K à 60 i/s, bien adaptée aux séquences fluides. L’équipement photo modeste limite toutefois les possibilités de cadrage par rapport aux téléphones spécialisés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu 15 h 21 sur PCMark jusqu’à 20 %, avec rafraîchissement dynamique à 250 nits, et estime environ 25 h de lecture vidéo à 60 Hz. Les jeux lourds consommeront davantage."
        }
      ],
      "advice": "Si tes priorités sont le jeu, la fluidité et le prix, il est pertinent. Pour photographier de loin, compare un modèle doté d’un téléobjectif.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3009991_test-xiaomi-poco-x8-pro-le-plus-puissant-des-smartphones-pas-chers-se-dote-de-leds-rgb-pour-combler-les-gamers"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Amazing-price-performance-for-an-inexpensive-smartphone-Xiaomi-Poco-X8-Pro-review.1277617.0.html"
        }
      ]
    }
  ],
  [
    "poco-x8-pro-max",
    {
      "summary": "Un grand smartphone de 2026 orienté puissance et autonomie, qui permet d’enchaîner les jeux et le multimédia avec beaucoup de marge. La photo reste plus simple que sur un haut de gamme spécialisé.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx avec stabilisation optique réduit les flous et réalise de bons clichés courants. L’absence de téléobjectif dédié limite les sujets éloignés ; préfère la caméra principale dans la plupart des situations."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s est appréciable pour filmer un sujet en mouvement. Les modes ralenti et double vidéo sont disponibles en Full HD selon Frandroid."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid dépasse 20 h sur PCMark en rafraîchissement dynamique et 25 h en 60 Hz. Une longue séance de streaming de 8 h n’a utilisé que 22 % dans ses conditions de test."
        }
      ],
      "advice": "Si tu veux surtout jouer et regarder des contenus longtemps, c’est un très bon candidat. Pour la photo et le zoom, il existe des choix plus polyvalents.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3064131_jai-teste-le-poco-x8-pro-max-et-sa-batterie-titanesque-et-il-est-taille-pour-le-gaming"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/The-smartphone-with-a-giant-8-500-mAh-battery-and-a-light-show-Xiaomi-Poco-X8-Pro-Max-review.1316214.0.html"
        }
      ]
    }
  ],
  [
    "redmi-note-15-5g",
    {
      "summary": "Un milieu de gamme de 2026 intéressant pour les usages quotidiens grâce à un écran lumineux et une batterie améliorée. Son bloc photo reste plus complet que celui du Note 17 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 108 Mpx stabilisé produit des clichés détaillés et colorés en bonne lumière. Le recadrage jusqu’à 3x peut dépanner, mais il n’y a pas de vrai téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture vidéo 4K à 30 i/s permet des souvenirs détaillés. Le principal stabilisé contribue à limiter les flous, sans atteindre les performances des téléphones spécialisés en vidéo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté une nette amélioration par rapport à la génération antérieure grâce à la batterie 5520 mAh. Les mesures dépendent notamment du rafraîchissement et de l’intensité d’utilisation."
        }
      ],
      "advice": "Si tu compares les Redmi Note 15 et 17 5G, regarde les compromis photo : le nouveau modèle ne gagne pas sur tous les tableaux.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2932663_test-du-xiaomi-redmi-note-15-5g-il-serait-le-smartphone-presque-parfait-a-moins-de-300-e-sil-netait-pas-un-vrai-sapin-de-noel"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-15-5g-p77716/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-15-pro-5g",
    {
      "summary": "Un milieu de gamme de 2026 qui met l’accent sur l’endurance et un capteur principal haute définition. Il convient pour des photos courantes et le multimédia, plutôt qu’à la photographie spécialisée.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx stabilisé donne de bonnes images avec une lumière suffisante. De nuit, Frandroid apprécie certains clichés mais constate que les poses longues exigent de tenir le téléphone immobile ; les autres focales souffrent plus."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est un avantage par rapport au Note 17 Pro 5G qui se limite à la Full HD. Pour des souvenirs plus détaillés, préfère filmer avec le principal."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 14 h 18 sur PCMark et 17 h 59 à 60 Hz. Les Numériques apprécie également l’endurance : une grosse journée est réaliste à condition de modérer les usages gourmands."
        }
      ],
      "advice": "À comparer au Note 17 Pro 5G : si tu filmes souvent, la 4K peut justifier de préférer cette génération plus ancienne.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2918179_test-xiaomi-redmi-note-15-pro-design-revu-performances-ameliorees-mais-du-surplace-cote-logiciel"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-15-pro-5g-p77719/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-15-pro-plus-5g",
    {
      "summary": "Le milieu de gamme supérieur Redmi de 2026 associe un grand écran, une autonomie solide et un capteur photo principal ambitieux. Il se montre plus équilibré qu’un téléphone exclusivement orienté performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle 200 Mpx stabilisé est efficace en bonne lumière ; Frandroid apprécie le mode portrait et la possibilité de cadrer en 1x ou 2x. Le recadrage numérique ne remplace toutefois pas un téléobjectif dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K est disponible à 30 i/s selon Frandroid. Le principal stabilisé est pratique pour les séquences du quotidien ; pour les mouvements rapides, certains modèles offrent une cadence et une stabilisation supérieures."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 15 h 30 sur PCMark en mode dynamique et 19 h 17 en 60 Hz à 250 nits, en progrès sur le Pro. Le résultat varie donc selon les réglages de l’écran."
        }
      ],
      "advice": "Si la batterie et les portraits de jour font partie de tes priorités, compare-le au Pro standard selon le tarif.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2963889_test-xiaomi-redmi-note-15-pro-un-smartphone-convaincant-bouscule-par-dautres-references-du-catalogue-xiaomi"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Redmi-Note-15-Pro-5G-Review-This-Xiaomi-phone-s-highlight-becomes-a-beach-nightmare.1227138.0.html"
        }
      ]
    }
  ],
  [
    "redmi-note-17-5g",
    {
      "summary": "Un milieu de gamme de 2026 qui mise sur sa grande batterie et son écran large, mais recule sur certains équipements face au Note 15 5G. Il cible surtout une utilisation simple et prolongée.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal passe à 50 Mpx et perd la stabilisation optique physique ; Frandroid constate davantage de difficultés dans l’obscurité et des déclenchements parfois aléatoires. Il a aussi perdu l’ultra grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "Le bloc simplifié permet des vidéos courantes en lumière favorable, sans la stabilisation optique du Note 15 5G. Il est donc moins rassurant en mouvement ou en basse lumière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient 16 h sur PCMark, moins que le Note 15 5G malgré une batterie 7700 mAh. Les Numériques trouve l’endurance légèrement meilleure sur son protocole, mais l’augmentation de capacité ne suffit pas à révolutionner l’usage."
        }
      ],
      "advice": "Pour messages et navigation simple, il remplit son rôle. Si la photo est importante, compare le Note 15 5G, dont l’équipement est plus complet.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3233989_test-du-xiaomi-redmi-note-17-5g-plus-cher-moins-bien-la-douche-froide"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-17-5g-p78893/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-17-pro-5g",
    {
      "summary": "Un milieu de gamme 2026 qui trouve surtout sa force dans la batterie. Il est adapté aux journées loin d’une prise, mais fait un choix moins ambitieux sur la photographie et la vidéo que son prédécesseur.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge les images grand-angle satisfaisantes en pleine lumière mais constate un équipement photo simplifié par rapport au Note 15 Pro 5G. Évite de compter sur le zoom numérique pour les sujets éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo plafonne à la Full HD à 30 i/s selon Frandroid, un recul face au Note 15 Pro. Pour filmer des souvenirs en 4K, compare impérativement les deux générations."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 18 h 36 sur PCMark à 250 nits en rafraîchissement variable, jusqu’à 20 %, un résultat très solide. La charge filaire est compatible 67 W avec un adaptateur approprié."
        }
      ],
      "advice": "Si tu privilégies l’endurance et un grand écran plutôt que la vidéo haute définition, il est cohérent. Sinon, regarde aussi le Note 15 Pro 5G.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3235547_test-du-xiaomi-redmi-note-17-pro-5g-le-smartphone-qui-mise-tout-sur-lautonomie"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-17-pro-p78860/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-17-pro-max-5g",
    {
      "summary": "Un très grand milieu de gamme de 2026 pensé d’abord pour rester loin d’une prise. Son nom Pro Max ne signifie pas qu’il rivalise avec les meilleurs vidéophones et photophones.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx est stabilisé, avec un ultra grand-angle de 8 Mpx. Digital Camera World juge le bloc photo modeste au regard de l’impressionnante batterie ; pour les zooms ou la photo de nuit, ce n’est pas une priorité du modèle."
        },
        {
          "label": "Capture vidéo",
          "text": "Le fabricant confirme la 4K à 30 i/s aux caméras arrière et avant. Cela convient aux souvenirs soignés, sans offrir les possibilités de stabilisation et de zoom d’un modèle premium."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck met en avant une très grosse endurance et Xiaomi France confirme 9210 mAh et une charge compatible 100 W. La fiche internationale annonce 10 000 mAh : ne mélange pas ces variantes."
        }
      ],
      "advice": "À choisir surtout si l’autonomie et le grand écran comptent plus que la photo. Vérifie la capacité de la version vendue en France.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/A-competitively-priced-battery-powerhouse-without-an-astronomical-MSRP-Xiaomi-Redmi-Note-17-Pro-Max-5G-review.1442015.0.html"
        },
        {
          "name": "Digital Camera World",
          "url": "https://www.digitalcameraworld.com/tech/android-phones/redmi-note-17-pro-max-review"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-note-17-pro-max-5g/specs/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a07",
    {
      "summary": "Un smartphone d’entrée de gamme de 2025 adapté aux messages, appels et réseaux sociaux avec un budget serré. Il n’a pas vocation à rivaliser avec les modèles premium pour filmer, photographier de nuit ou jouer à des jeux exigeants.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx donne des clichés acceptables en lumière favorable si tu maintiens le téléphone stable. Gadgetbyte apprécie les couleurs et les portraits pour sa catégorie ; le capteur secondaire ne constitue pas un véritable zoom."
        },
        {
          "label": "Capture vidéo",
          "text": "La variante 4G filme en Full HD à 30 i/s selon Samsung et Gadgetbyte. Les prises de vue restent simples ; n’attends pas la stabilisation ni la finesse des séquences d’un modèle premium."
        },
        {
          "label": "Autonomie",
          "text": "Gadgetbyte a observé une journée et demie à deux jours selon l’intensité d’usage sur la batterie de 5000 mAh. La variante A07 5G est différente ; ne lui attribue pas sa capacité."
        }
      ],
      "advice": "Choisis-le si les usages essentiels et le budget passent avant tout. Pour mieux filmer ou photographier dans l’obscurité, un appareil de gamme supérieure fait sens.",
      "sources": [
        {
          "name": "Gadgetbyte",
          "url": "https://www.gadgetbytenepal.com/samsung-galaxy-a07-review/"
        },
        {
          "name": "Samsung",
          "url": "https://www.samsung.com/n_africa/smartphones/galaxy-a/galaxy-a07-light-violet-128gb-sm-a075flvgmwd/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a17-5g",
    {
      "summary": "Un téléphone accessible de 2025 pour garder contact, lire et utiliser les services essentiels. La 5G et un principal stabilisé sont utiles, mais le progrès sur l’A16 reste limité.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal bénéficie d’une stabilisation optique, un atout dans cette catégorie pour réduire les flous de mouvement du téléphone. Les modules secondaires n’offrent pas de téléobjectif, donc ne compte pas dessus pour de beaux zooms."
        },
        {
          "label": "Capture vidéo",
          "text": "La stabilisation optique du principal améliore les séquences à main levée. Frandroid regrette toutefois la limitation à la Full HD à 30 i/s : mieux vaut un modèle 4K si tu filmes souvent."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid n’a mesuré que 9 h 51 sur PCMark en 90 Hz, à 250 nits, et un résultat plus favorable en 60 Hz. La batterie 5000 mAh ne se traduit donc pas automatiquement par une autonomie record."
        }
      ],
      "advice": "Intéressant si la simplicité et le prix priment. Pour la batterie et les jeux, compare les modèles de même budget plutôt que de te fier aux seuls mAh.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2770815_test-samsung-galaxy-a17-5g-arrivee-timide-lia-mais-aucune-evolution-technique-significative"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a17-5g-p76935/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a26-5g",
    {
      "summary": "Un Samsung accessible de 2025 conçu pour un usage quotidien sans chercher à battre les smartphones spécialisés en photo ou jeux. Le suivi logiciel et l’endurance sont ses meilleurs arguments.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx stabilisé donne des clichés corrects en bonne lumière avec des couleurs parfois très vives. Si tu attends du détail dans l’obscurité et du zoom précis, il faudra viser plus haut."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 30 i/s est un avantage par rapport aux modèles limités à la Full HD, en particulier pour revoir les souvenirs sur un grand écran."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid atteint une journée d’usage mixte même à 120 Hz ; Les Numériques mesure 19 h 13 en usage simulé. La charge 25 W reste lente face à certains concurrents."
        }
      ],
      "advice": "Pour un budget contenu, il est cohérent si tu privilégies la simplicité et les mises à jour plutôt que des photos ambitieuses.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2581293_test-du-samsung-galaxy-a26"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a26-5g-p76311/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a27-5g",
    {
      "summary": "Un modèle abordable de 2026 pensé pour les appels, les messages et une utilisation courante avec un suivi logiciel long. Il ne faut pas attendre la photo ou la puissance d’un haut de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal fait son travail en journée, même si les clichés paraissent parfois sombres. Frandroid apprécie le détourage portrait mais constate une perte de détails dès le zoom 2x."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 30 i/s est disponible et pratique pour des souvenirs bien éclairés. L’absence de téléobjectif et les limites du traitement photo rendent les sujets éloignés moins détaillés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime possible jusqu’à une journée et demie avec peu d’usages gourmands. Les Numériques se montre plus prudent et mesure 1 h 18 pour un plein avec un adaptateur 25 W."
        }
      ],
      "advice": "À considérer pour les usages simples. Si tu prends beaucoup de photos, compare l’A37 et les alternatives de milieu de gamme.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3283951_test-samsung-galaxy-a27-5g-un-modele-sacrifie-sur-lautel-de-la-flambee-des-prix"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a27-5g-p78476/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a36-5g",
    {
      "summary": "Un milieu de gamme de 2025 qui privilégie un grand écran agréable et une expérience Samsung complète. Il convient à des usages ordinaires, mais la photo nocturne et le jeu exigeant ne sont pas ses points forts.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé fait de bonnes images en lumière favorable. Frandroid a eu des difficultés à obtenir des clichés nets le soir, tandis que Les Numériques a observé un traitement nocturne plus efficace sur son protocole."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s permet des séquences familiales assez détaillées, notamment avec le module principal. Dans l’obscurité, il faut rester prudent sur les mouvements et la netteté."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté une baisse de 36 % après six heures de lecture Netflix en Wi-Fi à 250 nits. Les Numériques estime une journée et demie possible et a mesuré 1 h 30 pour le plein."
        }
      ],
      "advice": "Si tu privilégies un grand écran et des usages quotidiens, il est adapté. Si tu prends souvent des photos de nuit, compare les alternatives.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2544311_test-samsung-galaxy-a36-une-evolution-en-petites-foulees-satisfaisante-mais-sans-audace"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a36-p75782/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a37-5g",
    {
      "summary": "Un milieu de gamme de 2026 plus sérieux que spectaculaire, adapté aux usages quotidiens et aux portraits sans gros budget. Les jeux exigeants imposent quelques réglages.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le rendu naturel du grand-angle et le mode portrait, même si les cheveux complexes peuvent perturber le détourage. Il n’y a pas de vrai zoom optique pour les sujets éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s suffit pour les vidéos familiales. Le capteur principal stabilisé est préférable aux modules secondaires pour des scènes difficiles."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé 15 à 17 h en usage mixte, seulement 9 à 10 h en usage intensif, et environ 1 h 10 pour le plein. Les Numériques observe une progression marquée sur l’A36 avec son protocole."
        }
      ],
      "advice": "Si tu privilégies un smartphone équilibré avec une autonomie solide et une interface familière, il est intéressant ; compare les jeux lourds avec des modèles spécialisés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3048581_test-du-samsung-galaxy-a37-une-evolution-discrete-et-plus-chere"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a37-5g-p78048/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a56-5g",
    {
      "summary": "Le milieu de gamme supérieur Samsung de 2025 reste polyvalent pour les messages, le multimédia et la photo courante. L’absence de téléobjectif et les performances de jeu prolongé le distinguent des Galaxy S.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal stabilisé donne de bons résultats le jour. Les modules secondaires apportent quelques cadrages supplémentaires, sans vrai zoom optique ; les détails des sujets lointains se dégradent."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est utile pour les souvenirs de voyage et de famille. La stabilisation du principal est préférable pour des prises à main levée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a dépassé une journée, avec 10 % consommés en 2 h 30 de streaming dans ses conditions. Les Numériques juge l’endurance plus favorable sur son protocole, mais l’usage gourmand peut vite réduire cette marge."
        }
      ],
      "advice": "Si ton budget ne dépasse pas le milieu de gamme, c’est un compromis solide. Pour les jeux longs ou les photos zoomées, compare des modèles mieux adaptés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2545269_test-du-samsung-galaxy-a56-un-bon-smartphone-qui-a-oublie-detre-different"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a56-p76132/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a57-5g",
    {
      "summary": "Le milieu de gamme supérieur de Samsung en 2026 soigne la finesse, le confort et les performances courantes. Sur la photo et la batterie, il reprend beaucoup de l’A56.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les images de jour avec le principal 50 Mpx stabilisé et trouve le zoom numérique 2x exploitable. L’ultra grand-angle et le module macro ne remplacent pas un vrai téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 30 i/s convient pour filmer des souvenirs ; pour les vidéos très exigeantes en mouvement ou de nuit, les Galaxy S restent mieux équipés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 11 h 27 sur PCMark avec rafraîchissement adaptatif et considère le résultat moyen face aux concurrents 2026. Les Numériques a une appréciation plus positive de son endurance."
        }
      ],
      "advice": "Si le tarif de l’A56 est beaucoup plus bas, ses capacités proches en photo et batterie méritent réflexion. L’A57 s’apprécie surtout pour son design et ses performances.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3044429_test-samsung-galaxy-a57-un-design-affine-et-cest-a-peu-pres-tout"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a57-5g-p77786/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s26",
    {
      "summary": "Le Galaxy premium compact de 2026 offre une bonne maniabilité et une photo complète, sans grands changements par rapport au S25. Il n’est pas conçu pour battre les records d’autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx produit de bons clichés, avec une netteté parfois accentuée par le traitement. Le téléobjectif 3x reste pratique pour les portraits ; l’ultra grand-angle conserve une couleur assez cohérente."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s et la possibilité de filmer en 8K sont appréciables dans un format compact. DXOMARK note une vidéo parmi ses points forts, proche du S26 Ultra dans son protocole."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid atteint une journée complète, mais mesure 12 h 18 sur PCMark, plutôt en retrait du marché 2026. Le retour à une prise reste nécessaire pour les journées gourmandes."
        }
      ],
      "advice": "À considérer si le petit format et le zoom comptent. Compare au S25 si la différence de prix est importante.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3005609_jai-teste-le-galaxy-s26-plus-cher-quun-iphone-17-est-ce-vraiment-une-bonne-idee"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s26-p77822/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/samsung-galaxy-s26-camera-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s26-fe",
    {
      "summary": "Une porte d’entrée dans la famille Galaxy S de 2026 qui conserve un grand écran et le vrai zoom optique. Il impose toutefois des compromis face aux modèles premium concurrents, notamment de nuit et en autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx et le téléobjectif 3x permettent de bons cadrages en journée. Frandroid juge les modules secondaires beaucoup moins efficaces dans l’obscurité que le grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo peut atteindre la 4K à cadence élevée et la 8K selon le mode. En bonne lumière, le bloc est efficace ; la nuit, les capteurs secondaires restent moins rassurants."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge son autonomie en retrait de concurrents mieux dotés en batterie. Les Numériques souligne aussi que le Xiaomi 17T Pro tient davantage loin d’une prise."
        }
      ],
      "advice": "À choisir pour l’expérience Samsung si son prix est intéressant ; compare le S26 ou les concurrents si tu privilégies photo et autonomie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3247257_test-samsung-galaxy-s26-fe-un-galaxy-s26-light-qui-en-donne-beaucoup-pour-son-prix"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s26-fe-p78728/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s26-plus",
    {
      "summary": "Un grand Galaxy premium de 2026 qui privilégie le confort multimédia sans le stylet ni le bloc zoom complexe de l’Ultra. Il est intéressant pour ceux qui aiment les grands écrans et apprécient l’expérience Samsung.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo reste proche de celui des précédents modèles Plus. Le téléobjectif 3x permet de varier les portraits et cadrages, mais la polyvalence n’atteint pas celle de l’Ultra."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s et la 8K offrent une bonne liberté pour les contenus du quotidien. Le grand écran 6,7 pouces facilite le visionnage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid indique une journée et un peu plus avec un usage modéré, mais pas deux jours. Un film Netflix de 2 h 30 a consommé 11 % dans ses conditions de test."
        }
      ],
      "advice": "Si tes priorités sont la lecture, les séries et la maniabilité d’un grand modèle, compare au S26 Ultra pour déterminer si son équipement photo supplémentaire vaut le coup.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3086975_test-du-samsung-galaxy-s26-plus-le-smartphone-qui-ne-devait-pas-exister"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s26-p77918/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-s26-ultra",
    {
      "summary": "Un des grands haut de gamme Android de 2026 pour les utilisateurs qui combinent zoom, grand écran et jeux exigeants. Il progresse aussi en vidéo, sans être le meilleur de sa catégorie dans toutes les conditions.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand-angle 200 Mpx et le téléobjectif 5x bénéficient d’une ouverture plus généreuse que sur le S25 Ultra. Les scènes nocturnes sont mieux exposées ; les couleurs peuvent toutefois rester assez flatteuses."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid apprécie la stabilisation améliorée, et le verrouillage de l’horizon est utile lorsque tu filmes en mouvement. DXOMARK confirme une vidéo de qualité, mais mesure un avantage notable pour l’iPhone 18 Pro, surtout en faible lumière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 15 h 36 sur PCMark jusqu’à 20 %, avec l’écran à 250 nits. Une grosse journée est réaliste ; la charge progresse, mais certains concurrents à grande batterie restent plus endurants."
        }
      ],
      "advice": "Si tu veux un grand Android polyvalent avec S Pen et zoom, il est excellent. Si filmer est ton premier critère, compare aussi les iPhone 18 Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2997467_samsung-galaxy-s26-ultra-test"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-s26-ultra-p76912/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/samsung-galaxy-s26-ultra-camera-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip7",
    {
      "summary": "Un pliable compact de 2025 qui améliore nettement le confort de l’écran extérieur. Il reste intéressant si tu souhaites un téléphone facile à ranger, plutôt que le meilleur zoom ou la recharge la plus rapide.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal réalise de bonnes images en journée aux couleurs agréables ; le zoom numérique jusqu’à 2x est correct pour les réseaux sociaux, mais se dégrade au-delà. Pas de téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s convient aux vidéos familiales et aux contenus courts. L’écran extérieur aide à se filmer avec les caméras principales sans devoir retourner le téléphone."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a terminé des journées modérées avec 15 à 20 % de réserve. Les Numériques confirme une journée loin d’une prise, mais mesure 1 h 23 pour le plein à 25 W."
        }
      ],
      "advice": "Vérifie la charnière et l’écran intérieur en reconditionné ; choisis ce modèle pour le format et les selfies, pas pour l’endurance extrême.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2741075_test-samsung-galaxy-z-flip-7"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-7-p76334/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip8",
    {
      "summary": "Ce pliable de 2026 est surtout séduisant par son format de poche et son écran extérieur, utile pour éviter de déplier le téléphone à chaque notification. Ses améliorations photo et batterie restent mesurées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé réussit de belles photos de jour et des scènes nocturnes assez convaincantes. L’ultra grand-angle perd en détails, et il manque un téléobjectif pour les sujets éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s permet de filmer de beaux souvenirs ; l’écran extérieur et le format semi-plié aident à se cadrer ou poser le téléphone sans trépied."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 14 h 26 sur PCMark en 60 Hz. Les Numériques constate une autonomie proche du Flip 7 sur son protocole ; le plein reste limité par la charge 25 W."
        }
      ],
      "advice": "Choisis-le pour la compacité fermé et les selfies avec la caméra arrière. Si le zoom et la charge rapide sont prioritaires, compare les Galaxy S.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3189885_jai-teste-le-samsung-z-flip-8-le-petit-smartphone-pliant-se-bonifie-comme-le-bon-vin-tres-lentement"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-8-p78600/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold7",
    {
      "summary": "Un pliable grand format de 2025 beaucoup plus pratique à transporter que ses prédécesseurs. Sa véritable valeur réside dans le grand écran pour lire, travailler et regarder des contenus.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le mode nuit du grand-angle restitue bien les zones sombres selon Frandroid. En revanche, Les Numériques estime que l’ultra grand-angle et le téléobjectif mériteraient d’être renouvelés face aux concurrents premium."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 60 i/s ou jusqu’à 8K à 30 i/s permet de varier les plans ; l’écran intérieur facilite les montages et le visionnage."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a tenu une journée active, et même deux lors d’une randonnée en utilisant l’économie d’énergie et des usages limités. Le plein 25 W demande environ 1 h 15."
        }
      ],
      "advice": "Si tu veux le format Fold plutôt que la meilleure photo ou la recharge rapide, il reste convaincant. Contrôle les deux écrans et la charnière en occasion.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2732711_test-du-samsung-galaxy-z-fold-7"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-7-p76333/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold8",
    {
      "summary": "Le pliable carré de 2026 privilégie le confort de lecture et les applications côte à côte dans un format relativement maniable fermé. La photo n’est pas à la hauteur des meilleurs monoblocs premium.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal produit des couleurs agréables et une dynamique maîtrisée, y compris sur des scènes nocturnes selon Frandroid. En revanche, aucun téléobjectif ne permet de cadrer proprement un sujet éloigné."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s, et l’écran intérieur facilite la revue des prises. Le manque de téléobjectif limite en revanche le cadrage à distance par rapport au Fold 8 Ultra."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge l’autonomie rassurante pour une journée active, sans être particulièrement élevée. Les Numériques apprécie le passage de 25 à 45 W en recharge filaire."
        }
      ],
      "advice": "Si tu désires une tablette de poche pour lire et écrire, son format est pertinent. Pour photographier de loin, compare le Fold 8 Ultra ou un monobloc premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3197063_jai-teste-le-samsung-galaxy-z-fold-8-mon-coup-de-coeur-pour-ce-petit-format-imparfait"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-8-p78596/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold8-ultra",
    {
      "summary": "Le grand pliable premium de Samsung en 2026 réunit deux écrans lumineux, multitâche et puissance élevée. Il améliore le Fold 7, mais son équipement photo n’est pas aussi ambitieux que son nom le laisse penser.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx et l’ultra grand-angle 50 Mpx donnent un bloc polyvalent ; le téléobjectif 3x est plus utile que l’absence de zoom du Fold 8. Frandroid reste déçu face aux meilleurs zooms concurrents."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K ou la 8K selon le mode permettent de profiter de cadrages variés. Le grand écran permet de monter ou revoir ses vidéos ; il ne remplace pas un excellent téléobjectif pour les plans lointains."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques juge l’endurance solide et mesure environ 56 minutes pour le plein avec un adaptateur compatible 45 W, plus rapide que le Fold 7."
        }
      ],
      "advice": "Si tu as déjà un Fold 7, les progrès ne justifient pas forcément le tarif. L’Ultra s’adresse surtout à ceux qui exploitent vraiment le grand écran.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3219511_on-a-utilise-le-samsung-galaxy-z-fold-8-ultra-pendant-un-mois-pourquoi-on-vous-recommande-dacheter-le-z-fold-7"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-8-ultra-p78597/test.html"
        }
      ]
    }
  ],
  [
    "vivo-x300-pro",
    {
      "summary": "Un photophone haut de gamme de fin 2025 particulièrement intéressant pour les portraits, les gros plans et les images de nuit. La version européenne fait un compromis sur la taille de sa batterie.",
      "sections": [
        {
          "label": "Photo",
          "text": "DXOMARK apprécie l’équilibre des couleurs, les tons de peau et la richesse des détails. Le téléobjectif 200 Mpx 3,7x permet des portraits à distance et des gros plans détaillés ; les scènes HDR extrêmes gardent quelques limites."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck confirme la 4K à 120 i/s et la 8K à 30 i/s, cette dernière sans HDR ni Log. La stabilisation renforcée exige de revenir à 2,8K à 60 i/s ; elle est très pratique pour filmer en marchant."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck signale une batterie européenne de 5440 mAh, inférieure à celle de certains autres marchés (6510 mAh). Avec un chargeur tiers compatible, le plein a pris 40 minutes lors de son essai."
        }
      ],
      "advice": "Pour la photo au téléobjectif et les portraits, il mérite d’être comparé aux meilleurs modèles. Vérifie précisément la variante et son autonomie réelle.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/More-than-just-an-unusual-camera-setup-Vivo-X300-Pro-review.1184298.0.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/vivo-x300-pro-camera-test/"
        }
      ]
    }
  ],
  [
    "vivo-x300-ultra",
    {
      "summary": "Un photophone premium de 2026 pour les amateurs de paysages et de longues focales. Les résultats photo ne garantissent pas la même maîtrise lorsqu’on passe à la vidéo nocturne.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 200 Mpx 3,7x reste très détaillé même en recadrage 10x selon Notebookcheck. DXOMARK apprécie l’équilibre du rendu et les carnations, mais constate quelques limites pour les photos de groupe."
        },
        {
          "label": "Capture vidéo",
          "text": "DXOMARK trouve la vidéo ultra grand-angle nette de jour, mais observe davantage de bruit, une mise au point plus lente et une dynamique moins bonne en mouvement de nuit. Le X300 Pro s’en sort mieux dans ces conditions."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck a mesuré 22 h 59 de navigation Wi-Fi continue à 150 nits avec la batterie 6600 mAh de son exemplaire. Un bon résultat, mais inférieur à celui de certains rivaux. Il accepte une charge filaire 100 W."
        }
      ],
      "advice": "À retenir pour ses grandes qualités photo plutôt que pour décréter qu’il surclasse tous les autres photophones en vidéo. Vérifie le marché de l’appareil.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Vivo-X300-Ultra-Review-Best-2026-camera-smartphone-with-a-surprising-number-of-weaknesses.1293093.0.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/vivo-x300-ultra-camera-test/"
        }
      ]
    }
  ],
  [
    "xiaomi-15t",
    {
      "summary": "Un modèle de 2025 intéressant pour les utilisateurs qui recherchent un bon équilibre entre budget, grand écran et vraie polyvalence photo. Son zoom convient surtout aux portraits et distances modérées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé réalise de belles photos courantes et le téléobjectif optique 2x est appréciable pour les portraits. Le 15T Pro possède un téléobjectif 5x stabilisé, plus adapté aux sujets éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "Il peut filmer en 4K à 60 i/s. Son téléobjectif 2x non stabilisé est moins approprié pour des plans agrandis en déplacement que le zoom stabilisé du Pro."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 12 h 23 sur PCMark en mode adaptatif à 250 nits et 16 h 07 en 60 Hz. Les Numériques estime la journée possible, sans la marge du 15T Pro."
        }
      ],
      "advice": "Si tu souhaites un vrai zoom pour les portraits sans choisir le Pro, c’est un compromis intéressant. Pour une plus grande portée, regarde le Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2831989_test-xiaomi-15t-le-smartphone-de-milieu-de-gamme-ideal"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-15t-p77151/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-15t-pro",
    {
      "summary": "Un modèle haut de gamme accessible de 2025 séduisant pour la photo de voyage, le grand écran et les performances. Son téléobjectif est un avantage important sur le 15T standard.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé et le téléobjectif 5x offrent beaucoup de liberté pour les sujets éloignés. Les profils Leica modifient le rendu des couleurs : préfère celui qui correspond à tes goûts."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 8K à 30 i/s, ou en 4K à 120 i/s selon le mode. Frandroid signale que le mode de stabilisation renforcée descend à la Full HD à 30 i/s : un choix à faire si tu bouges beaucoup."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure une endurance favorable en 60 Hz, jusqu’à 17 h 18 sur PCMark à 250 nits ; le mode dynamique donne un résultat inférieur. La batterie 5500 mAh reste plus petite que celle de certains concurrents."
        }
      ],
      "advice": "C’est une option convaincante si tu veux surtout un zoom 5x et de la puissance. Compare-le aux modèles 2026 si l’endurance est ton premier critère.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2796363_test-xiaomi-15t-pro-un-vrai-smartphone-haut-de-gamme-compet-et-performant-sans-le-prix-qui-va-generalement-avec"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-15t-pro-p77136/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-17",
    {
      "summary": "Un haut de gamme compact de 2026 qui se distingue par une batterie très généreuse pour son gabarit et un équipement photo complet. La température en jeu prolongé reste sa faiblesse.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les trois caméras 50 Mpx donnent une belle cohérence d’ensemble et le principal préserve bien les contrastes. Le zoom optique 2,6x est intéressant pour la rue et les portraits, moins pour les sujets très éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "Il propose la 8K à 30 i/s ou la 4K à 60 i/s ; les trois focales offrent une bonne liberté pour les sorties. La chauffe en charge prolongée mérite toutefois d’être surveillée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime deux jours réalistes sur la batterie européenne 6330 mAh. Les Numériques mesure 23 h 04 sur viSer et 48 minutes pour le plein avec un adaptateur approprié."
        }
      ],
      "advice": "Très cohérent si tu veux un petit téléphone puissant avec beaucoup d’autonomie. Pour du gaming long à haut niveau, examine la stabilité thermique des concurrents.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3044949_jai-teste-le-xiaomi-17-et-il-netait-pas-pret-pour-autant-de-puissance"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-17-p77931/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-17-ultra",
    {
      "summary": "Un photophone haut de gamme de 2026 qui brille particulièrement en zoom et en photo de nuit. Il est intéressant aussi pour filmer, sans être nécessairement aussi régulier que l’iPhone 18 Pro en vidéo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le grand capteur principal de type 1 pouce recueille beaucoup de lumière ; le téléobjectif à zoom optique variable jusqu’à 4,3x rend les portraits et sujets éloignés particulièrement intéressants. Il peut dépasser les iPhone Pro sur certains zooms photo."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 120 i/s selon le mode et le Dolby Vision donnent beaucoup de possibilités. Le protocole DXOMARK 2026 indique toutefois un avantage pour l’iPhone 18 Pro sur la vidéo globale ; ne confonds pas les résultats en photo et vidéo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu 16 h 33 sur PCMark en rafraîchissement variable à 250 nits, et Les Numériques 22 h 09 selon son propre protocole. Ce sont de solides résultats sur la variante testée."
        }
      ],
      "advice": "Pour le zoom, les portraits et les photos ambitieuses, il est très bien placé. Si tu filmes davantage que tu ne photographies, compare les iPhone 18 Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2981687_test-xiaomi-17-ultra"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-17-ultra-p77903/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/xiaomi-17-ultra-camera-test/"
        },
        {
          "name": "DXOMARK · iPhone 18 Pro",
          "url": "https://www.dxomark.com/apple-iphone-18-pro-camera-test/"
        }
      ]
    }
  ],
  [
    "xiaomi-17t",
    {
      "summary": "Un smartphone de 2026 qui rapproche un zoom 5x de la gamme T, particulièrement intéressant pour la photo de voyage sans passer aux tarifs de l’Ultra. Il est équilibré mais pas imbattable en autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le niveau de détails et la dynamique du principal 50 Mpx. Le nouveau téléobjectif 5x stabilisé permet de capturer des sujets éloignés, un avantage inhabituel dans cette gamme."
        },
        {
          "label": "Capture vidéo",
          "text": "Les caméras principale et téléobjectif filment en 4K à 60 i/s, contre 30 i/s pour l’ultra grand-angle et la caméra avant. Frandroid apprécie la stabilisation en marchant malgré quelques petits tressautements."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a dépassé une journée et demie, sans atteindre les appareils les plus endurants. Les Numériques a mesuré 18 h 41 en usage simulé et juge cette autonomie plus ordinaire."
        }
      ],
      "advice": "Compare au 15T Pro si les prix sont similaires : son zoom 5x et ses performances peuvent en faire une excellente alternative.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3132757_xiaomi-17t-jai-teste-le-moins-cher-des-smartphones-avec-un-zoom-optique-x5"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-17t-p78322/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-17t-pro",
    {
      "summary": "Un smartphone de 2026 qui vise les utilisateurs de photo et de vidéo avec de grandes focales et une batterie généreuse. L’écran et la puissance sont solides, mais l’optimisation de l’énergie n’est pas toujours exemplaire.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 5x reçoit une stabilisation optique, utile à main levée pour les sujets éloignés. Le principal 50 Mpx polyvalent et les profils Leica permettent de choisir un rendu adapté à la scène."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à cadence élevée et 8K à 30 i/s selon le mode donne une vraie flexibilité. La stabilisation du téléobjectif aide à filmer aussi bien de loin que de près."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 23 h 09 sur PCMark à 60 Hz contre environ 18 h 30 en dynamique. Il est donc endurant, mais les différents modes d’écran influent fortement sur l’autonomie."
        }
      ],
      "advice": "Pour la photo à distance et les vidéos, compare-le au 17T si tu ne veux pas payer plus pour ses performances supplémentaires.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3102259_test-xiaomi-17t-pro-carton-plein-pour-ce-smartphone-haut-de-gamme-dote-dun-teleobjectif-qui-porte-loin-et-dune-batterie-infatigable"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-17t-pro-p78323/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-18-pro",
    {
      "summary": "Un haut de gamme compact de fin 2026 qui associe équipement photo ambitieux et écran dorsal. Il offre une vraie alternative aux iPhone Pro et Galaxy premium, sans avoir le grand accumulateur du Pro Max.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx et le téléobjectif 3,2x 200 Mpx donnent de très beaux détails selon Les Numériques, notamment en zoom. Frandroid a trouvé la version chinoise efficace pour éclaircir les ombres ; son traitement peut varier selon le marché."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 8K à 30 i/s ou 4K à 120 i/s avec Dolby Vision ouvre des possibilités intéressantes. Grâce à l’écran dorsal, tu peux aussi te cadrer avec la caméra principale plutôt qu’avec le module frontal."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques a mesuré 21 h 58 en usage simulé avec la variante internationale de 6000 mAh. Les tests de la version chinoise de capacité supérieure ne sont pas directement comparables."
        }
      ],
      "advice": "À privilégier si tu veux un format plus compact et des cadrages photo polyvalents ; compare au Pro Max si l’autonomie passe avant, en vérifiant la variante française.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3270289_jai-pris-plein-de-photos-avec-le-xiaomi-18-pro-est-il-meilleur-que-liphone-18-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-18-pro-p79118/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-18-pro-max",
    {
      "summary": "Un premium grand format de fin 2026 qui excelle surtout en autonomie, photo polyvalente et recharge. Son écran dorsal facilite les selfies avec les meilleures caméras, mais le jeu soutenu peut provoquer de la chauffe.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux capteurs 200 Mpx, principal et téléobjectif 3,2x, sont convaincants de jour comme de nuit. Frandroid apprécie la gestion de la dynamique du principal ; l’ultra grand-angle est plus faible la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 120 i/s en mode compatible et le Dolby Vision offrent de belles possibilités vidéo. L’écran dorsal aide à se filmer avec le capteur principal ; c’est un excellent vidéophone à comparer aux références Apple de 2026."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 23 h 11 sur PCMark avec la version française de 7050 mAh (8500 mAh en Chine). Les Numériques confirme une endurance solide, mais plus prudente sur la durée. La charge filaire 100 W apporte de la marge."
        }
      ],
      "advice": "Excellent si la batterie, le grand écran et les photos sont prioritaires. Vérifie la variante européenne avant de comparer des mesures de batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/3320363_test-xiaomi-18-pro-max-un-plein-dinnovations-pas-toutes-convaincantes"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-18-pro-max-p79107/test.html"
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
