// Textes relus pour tous les états d'achat. Aucun effet sur les scores.
import type { EditorialReview as Review } from "./buyerBrief";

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
      "advice": "À prix et état de batterie proches, l’iPhone 13 est plus rassurant que l’iPhone 12 pour un usage quotidien sans recharge intermédiaire.",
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
      "advice": "Privilégie l’iPhone 13 Pro plutôt que l’iPhone 13 classique si tu veux un zoom optique, la photo macro ou un écran plus fluide (120 Hz). En reconditionné, vérifie l’état de la batterie ; pour filmer, prévois assez de stockage.",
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
      "advice": "Ne choisis pas l’iPhone 13 Pro Max uniquement pour sa photo : l’iPhone 13 Pro offre les mêmes capacités photographiques dans un format plus compact. En reconditionné, vérifie l’état de la batterie pour profiter de son endurance.",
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
      "advice": "Ne choisis pas le Galaxy S24 uniquement parce qu’il est plus récent que le Galaxy S23. Pour des jeux longs ou des vidéos nocturnes, compare les résultats de la variante européenne exacte de chaque modèle.",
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
      "advice": "À prix proche, compare le Google Pixel 8a au Google Pixel 8 : le Pixel 8a n’est pas forcément le meilleur choix économique.",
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
      "advice": "Si tu as déjà un iPhone 13, le gain avec l’iPhone 14 est souvent modeste. Vérifie la batterie et accepte l’écran 60 Hz.",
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
      "advice": "Idéal si tu recherches surtout un grand écran et de l’endurance, plutôt que le zoom des iPhone 14 Pro et iPhone 14 Pro Max.",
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
      "advice": "Privilégie l’iPhone 14 Pro pour filmer et photographier plus librement que sur l’iPhone 14 classique, sans le poids de l’iPhone 14 Pro Max.",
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
      "advice": "Si la photo et l’USB-C sont tes priorités, l’iPhone 15 est un bon compromis. Pour davantage d’autonomie, regarde l’iPhone 15 Plus.",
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
      "advice": "Pour les journées longues et le multimédia, l’iPhone 15 Plus est une alternative à l’iPhone 15 Pro Max si tu n’as pas besoin de zoom optique.",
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
      "advice": "L’iPhone 15 Pro convient aux prises de vue créatives sans le format de l’iPhone 15 Pro Max. Si tu filmes en haute définition, prévois assez de stockage.",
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
      "advice": "Si ton usage est surtout la lecture et l’autonomie plutôt que le zoom ou la vidéo avancée, compare l’iPhone 15 Pro Max à l’iPhone 15 Plus.",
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
      "advice": "Privilégie l’iPhone 16 si tu veux la simplicité et la puissance iOS sans prendre l’iPhone 16 Pro. Si la batterie et un écran plus grand comptent, regarde l’iPhone 16 Plus.",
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
      "advice": "Privilégie l’iPhone 16 Plus plutôt que l’iPhone 16 compact pour le confort multimédia et la durée d’utilisation. Si tu veux aussi davantage de zoom et un écran 120 Hz, regarde l’iPhone 16 Pro Max.",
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
      "advice": "L’iPhone 16 Pro est à choisir pour la photo et la vidéo dans un format moins imposant. L’iPhone 15 Pro reste pertinent si le zoom 5x ne t’est pas utile.",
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
      "advice": "L’iPhone 16e est intéressant si tu souhaites entrer dans l’univers iPhone et privilégier l’endurance. Pour davantage de cadrages photo, compare-le à l’iPhone 16 classique.",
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
      "advice": "Privilégie l’iPhone 17 si tu veux l’expérience iPhone sans fonctions professionnelles de zoom ou de vidéo. L’iPhone 17 Pro est plus intéressant pour de longues sessions exigeantes.",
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
      "advice": "Ne privilégie pas l’iPhone 17 Air pour les longues sorties ou les jeux. L’iPhone 17 classique est plus polyvalent si la finesse n’est pas ta priorité.",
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
      "advice": "Si tu privilégies la batterie et les grands écrans, préfère l’iPhone 17 Pro Max. L’iPhone 17 Pro conserve les atouts photo dans un format plus maniable.",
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
      "advice": "L’iPhone 17e est intéressant si la batterie et l’iOS accessible priment sur la photo. Si tu photographies beaucoup, compare-le à l’iPhone 17 classique.",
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
      "advice": "Le Google Pixel 7 reste séduisant pour la photo quotidienne si la batterie est en bon état. Pour des zooms, préfère le Google Pixel 7 Pro.",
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
      "advice": "Le Google Pixel 9 est un bon compromis pour les photos du quotidien. Pour les sujets éloignés, regarde le Google Pixel 9 Pro ou le Google Pixel 9 Pro XL.",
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
      "advice": "Si le zoom est important et que tu veux un téléphone maniable, le Google Pixel 9 Pro est intéressant ; si l’autonomie passe avant, regarde le Google Pixel 9 Pro XL.",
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
      "advice": "Le Google Pixel 9 Pro XL est à privilégier si tu aimes les grands écrans et le zoom. Le Google Pixel 9 Pro reprend la photo dans un format plus compact, mais avec moins de marge de batterie.",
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
      "advice": "Le Google Pixel 10 est idéal si le zoom manquait sur ton ancien Pixel. Pour la photo nocturne exigeante ou les usages créatifs, compare-le au Google Pixel 10 Pro.",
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
      "advice": "Le Google Pixel 10 Pro est une bonne option pour la photo haut de gamme sans très grand téléphone. Pour plus de confort de lecture et de marge de batterie, regarde le Google Pixel 10 Pro XL.",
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
      "advice": "Si tu as déjà le Google Pixel 9a en bon état, le gain avec le Google Pixel 10a est modeste. Pour le zoom, mieux vaut comparer avec le Google Pixel 10.",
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
      "advice": "Pour un petit Samsung plus endurant, compare le Galaxy S22 au Galaxy S23. Contrôle particulièrement l’état de la batterie en occasion.",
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
      "advice": "Si tu souhaites une meilleure endurance et des performances plus stables que sur le Galaxy S22+, compare-le au Galaxy S23+.",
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
      "advice": "À prix proche, compare le Galaxy S23 FE au Galaxy S23 : le Galaxy S23 est plus compact et plus économe.",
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
      "advice": "Le Galaxy S23+ est à comparer au Galaxy S23 Ultra si tu privilégies la batterie et le grand écran plutôt que le zoom 10x.",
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
      "advice": "Le Galaxy S24 FE est intéressant pour une expérience Samsung complète à un prix plus accessible. Compare-le au Galaxy S24 si le format compact compte.",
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
      "advice": "Le Galaxy S24+ est intéressant pour un grand écran équilibré ; pour les jeux les plus lourds ou le zoom, regarde le Galaxy S24 Ultra.",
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
      "advice": "Le Galaxy S24 Ultra reste pertinent pour la puissance, le zoom et le S Pen. Si tu possèdes déjà un Galaxy S23 Ultra, ne passe pas au Galaxy S24 Ultra uniquement dans l’espoir de gagner en autonomie.",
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
      "advice": "Le Galaxy S25 est une solution équilibrée pour une puissance premium avec un format compact. Pour une plus grande batterie, regarde le Galaxy S25+.",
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
      "advice": "Ne choisis pas le Galaxy S25 Edge uniquement parce que c’est un haut de gamme : le Galaxy S25+ est préférable si tu privilégies l’autonomie ou le zoom.",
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
      "advice": "Si le zoom et le grand écran comptent sans passer au prix du Galaxy S25 Ultra, compare le Galaxy S25 FE aux autres Galaxy S25.",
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
      "advice": "Le Galaxy S25+ est une alternative plus simple au Galaxy S25 Ultra si tu veux surtout un grand écran rapide. Pour le zoom et la macro, le Galaxy S25 Ultra est mieux équipé.",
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
      "advice": "Le Galaxy S25 Ultra convient très bien à un usage ambitieux grâce à son zoom et son écran. Si tu as déjà un Galaxy S24 Ultra, ne le remplace pas si les différences photo ne t’intéressent pas.",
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
      "advice": "L’iPhone 18 Pro est très pertinent si la vidéo est prioritaire et que tu veux éviter le grand format de l’iPhone 18 Pro Max. Si tu prends surtout des photos au téléobjectif, compare les meilleurs Android.",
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
      "advice": "Choisis l’iPhone Duo pour le format pliable, pas pour avoir le meilleur photophone Apple. Compare son prix à celui de l’iPhone 18 Pro Max selon tes priorités.",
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
      "advice": "Si tu as déjà le Google Pixel 10, vérifie que les progrès photo et d’endurance du Google Pixel 11 justifient le changement. Pour du gaming prolongé, compare les concurrents plus puissants.",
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
      "advice": "Choisis le Google Pixel 11 Pro Fold si le format pliable apporte une vraie valeur à tes usages. Pour la photo et la vidéo, compare aussi le Google Pixel 11 Pro et le Google Pixel 11 Pro XL.",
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
      "advice": "Le OnePlus 15R est excellent si la batterie et les performances passent en premier ; pour les portraits à distance, regarde le OnePlus 15, équipé d’un téléobjectif.",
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
      "advice": "Si la photo et l’endurance sont prioritaires, compare l’OPPO Find X10 à l’OPPO Find X10 Pro Max et aux autres premium selon leur encombrement.",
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
      "advice": "Compare le Redmi Note 15 5G au Redmi Note 17 5G pour les compromis photo : le Redmi Note 17 5G, plus récent, ne gagne pas sur tous les tableaux.",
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
      "advice": "Compare le Redmi Note 15 Pro 5G au Redmi Note 17 Pro 5G : si tu filmes souvent, la 4K peut justifier de préférer le Redmi Note 15 Pro 5G, plus ancien.",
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
      "advice": "Si la batterie et les portraits de jour font partie de tes priorités, compare le Redmi Note 15 Pro+ 5G au Redmi Note 15 Pro 5G selon le tarif.",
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
      "advice": "Le Redmi Note 17 5G remplit son rôle pour les messages et la navigation simple. Si la photo est importante, compare-le au Redmi Note 15 5G, dont l’équipement est plus complet.",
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
      "advice": "Le Redmi Note 17 Pro 5G est cohérent si tu privilégies l’endurance et un grand écran plutôt que la vidéo haute définition. Sinon, regarde aussi le Redmi Note 15 Pro 5G.",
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
      "advice": "Le Galaxy A27 5G convient aux usages simples. Si tu prends beaucoup de photos, compare-le au Galaxy A37 5G et aux alternatives de milieu de gamme.",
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
      "advice": "Si le Galaxy A56 5G coûte beaucoup moins cher que le Galaxy A57 5G, ses capacités proches en photo et batterie méritent réflexion. Le Galaxy A57 5G s’apprécie surtout pour son design et ses performances.",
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
      "advice": "Le Galaxy S26 est à considérer si le petit format et le zoom comptent. Compare-le au Galaxy S25 si la différence de prix est importante.",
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
      "advice": "Choisis le Galaxy S26 FE pour l’expérience Samsung si son prix est intéressant ; compare-le au Galaxy S26 ou à ses concurrents si tu privilégies photo et autonomie.",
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
      "advice": "Si tu privilégies la lecture, les séries et la maniabilité d’un grand modèle, compare le Galaxy S26+ au Galaxy S26 Ultra : son équipement photo supplémentaire justifie-t-il le surcoût ?",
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
      "advice": "Le Galaxy S26 Ultra est excellent pour un grand Android polyvalent avec S Pen et zoom. Si filmer est ton premier critère, compare-le aussi à l’iPhone 18 Pro et à l’iPhone 18 Pro Max.",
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
      "advice": "Le Galaxy Z Fold8 est pertinent pour lire et écrire sur une tablette de poche. Pour photographier de loin, compare-le au Galaxy Z Fold8 Ultra ou à un smartphone premium classique.",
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
      "advice": "Si tu as déjà un Galaxy Z Fold7, les progrès du Galaxy Z Fold8 Ultra ne justifient pas forcément son tarif. Le Galaxy Z Fold8 Ultra s’adresse surtout à ceux qui exploitent vraiment le grand écran.",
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
      "advice": "Le Xiaomi 15T est un compromis intéressant si tu veux un vrai zoom pour les portraits sans choisir le Xiaomi 15T Pro. Pour une plus grande portée, regarde le Xiaomi 15T Pro.",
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
      "advice": "Le Xiaomi 17 Ultra est bien placé pour le zoom, les portraits et les photos ambitieuses. Si tu filmes davantage que tu ne photographies, compare-le à l’iPhone 18 Pro et à l’iPhone 18 Pro Max.",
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
      "advice": "À prix proche, compare le Xiaomi 17T au Xiaomi 15T Pro, qui offre lui aussi un zoom 5x et de solides performances.",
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
      "advice": "Pour la photo à distance et les vidéos, compare le Xiaomi 17T Pro au Xiaomi 17T si tu ne souhaites pas payer le supplément pour les performances du Xiaomi 17T Pro.",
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
      "advice": "Le Xiaomi 18 Pro est à privilégier pour un format plus compact et des cadrages photo polyvalents. Compare-le au Xiaomi 18 Pro Max si l’autonomie passe avant, en vérifiant la variante française.",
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
  ],
  [
    "honor-400",
    {
      "summary": "Un milieu de gamme de 2025 qui privilégie la bonne autonomie, un écran maniable et les portraits courants. Son capteur haute définition n’équivaut pas à un équipement professionnel complet.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx réalise de beaux portraits, avec un détourage généralement précis. Frandroid note que les scènes urbaines peuvent être convaincantes de nuit, contrairement aux paysages très sombres."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 30 i/s à l’avant comme à l’arrière. L’absence de téléobjectif limite les sujets éloignés, mais cela convient aux vidéos familiales et courtes."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime presque deux jours si tu es économe, et plus d’une journée normale. Les Numériques mesure 25 h 06 en usage mixte simulé, un bon résultat pour 2025."
        }
      ],
      "advice": "À retenir pour l’endurance et les photos courantes plutôt que pour le zoom ; en occasion, surveille l’état de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2620819_test-du-honor-400-un-smartphone-moyen-de-gamme-seduisant-equilibre-et-booste-a-lia"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-400-p76665/test.html"
        }
      ]
    }
  ],
  [
    "honor-400-lite",
    {
      "summary": "Un smartphone accessible de 2025 adapté aux réseaux sociaux, messages et usages classiques. Son bouton photo original ne doit pas faire oublier les limitations du bloc caméra.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal permet des clichés courants et le bouton dédié facilite les prises, mais Frandroid trouve le contrôle tactile du zoom peu précis. Les cadrages numériques poussés ne sont pas sa spécialité."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en Full HD à 30 i/s. Une pression longue du bouton photo peut déclencher une vidéo, mais cela ne remplace ni la 4K ni un système vidéo premium."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 15 h 42 sur PCMark en 60 Hz contre 12 h 24 en dynamique, à 250 nits. Les Numériques juge une journée réalisable, sans grande marge le lendemain."
        }
      ],
      "advice": "Adapté à une utilisation simple à budget contenu. Si tu filmes souvent, compare les modèles de même prix proposant la 4K.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2578517_test-honor-400-lite-leger-et-dote-dun-ecran-performant-il-a-toutefois-du-mal-a-simposer-face-a-la-concurrence"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-400-lite-p76602/test.html"
        }
      ]
    }
  ],
  [
    "honor-600",
    {
      "summary": "Un milieu de gamme de 2026 qui mise sur un design fin, un écran lumineux et une batterie généreuse. Il est intéressant pour un usage quotidien sans chercher un niveau photo premium sur toutes les focales.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx offre de bons détails en journée ; Frandroid relève un lissage marqué et un rendu parfois chaud de nuit. Sans vrai téléobjectif, les agrandissements importants deviennent moins convaincants."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s permet des souvenirs détaillés à l’avant comme à l’arrière. Il n’a pas les possibilités de zoom vidéo du modèle Pro."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu un peu plus de 15 h sur PCMark jusqu’à 20 %, à 250 nits, et seulement 7 % consommés pour un film de 2 h 30. Les Numériques apprécie également l’endurance."
        }
      ],
      "advice": "Le HONOR 600 est intéressant si la finesse et la batterie priment. Compare-le au HONOR 600 Pro si tu veux un vrai zoom à distance.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/3074601_jai-teste-le-honor-600-cest-une-excellente-alternative-aux-pixel-10a-et-galaxy-a57"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-600-p78147/test.html"
        }
      ]
    }
  ],
  [
    "honor-600-pro",
    {
      "summary": "Le modèle supérieur de la famille Honor 600 de 2026 offre une vraie polyvalence photo et une batterie très généreuse. Il constitue une alternative aux premium plus coûteux si tu apprécies les portraits et le multimédia.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 200 Mpx stabilisé et le téléobjectif 3,5x de 50 Mpx donnent de beaux cadrages à distance. Frandroid juge le recadrage 7x exploitable, tandis que les zooms extrêmes perdent nettement en qualité."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K et le téléobjectif stabilisé donnent plus de possibilités pour filmer des sujets éloignés que sur le 600 standard. Les retouches vidéo créées par IA ne sont pas un test de qualité de capture."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure près de 16 h 30 sur PCMark en rafraîchissement variable et environ 20 h en 60 Hz. Les Numériques a obtenu un plein en 50 minutes avec un adaptateur compatible."
        }
      ],
      "advice": "Si tu veux une batterie confortable et un vrai zoom sans choisir un Magic premium, compare le surcoût du HONOR 600 Pro au HONOR 600 classique selon tes usages.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/3079427_test-du-honor-600-pro-ce-clone-de-liphone-17-pro-a-tout-pour-simposer-face-aux-poids-lourds-sous-android"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-600-pro-p78152/test.html"
        }
      ]
    }
  ],
  [
    "honor-magic-v5",
    {
      "summary": "Un grand pliable de 2025 qui combine faible épaisseur, écran intérieur et autonomie plus généreuse que nombre de concurrents de sa génération. La chauffe en charge lourde reste un compromis.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo polyvalent permet notamment de varier les portraits et paysages plutôt que de n’utiliser qu’une seule focale. Le traitement peut être retouché par logiciel, à distinguer du rendu capturé réellement."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s permet de filmer des séquences fluides. L’écran intérieur facilite la lecture et le montage, tandis que le format pliable offre plusieurs positions de prise de vue."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime environ une journée et demie en alternant naturellement les deux écrans. Le mode Performance et les applications exigeantes peuvent augmenter la chauffe et la consommation."
        }
      ],
      "advice": "Pour le confort tablette et le multimédia, c’est intéressant. Vérifie la charnière et les écrans en occasion, et ne te fie pas à la seule puissance sur le papier.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2769107_test-du-honor-magic-v5-grandes-qualites-petits-defauts-et-belle-bataille"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-magic-v5-p76831/test.html"
        }
      ]
    }
  ],
  [
    "honor-magic7-lite",
    {
      "summary": "Un milieu de gamme de 2025 construit avant tout pour durer longtemps loin d’une prise. Il est pertinent pour les messages, la lecture et les vidéos, mais pas pour les jeux les plus exigeants.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 108 Mpx permet des images courantes et des recadrages jusqu’à 3x selon le mode. Ce dernier reste un zoom numérique, moins convaincant qu’un vrai téléobjectif dans les conditions difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est utile pour enregistrer des séquences familiales. Le bloc simple limite les changements de focale et ne vise pas le niveau vidéo des versions Pro."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid extrapole environ 37 h 30 de streaming dans ses conditions d’essai, avec une batterie 6600 mAh. Les Numériques confirme que l’endurance est l’un de ses meilleurs arguments."
        }
      ],
      "advice": "Pour l’autonomie et les usages essentiels, c’est un choix fort à budget contenu. Si tu joues beaucoup, regarde les performances d’autres modèles.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2454834_test-du-honor-magic7-lite-le-smartphone-pret-a-affronter-les-journees-et-les-annees-sans-broncher"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-magic-7-lite-p76050/test.html"
        }
      ]
    }
  ],
  [
    "honor-magic7-pro",
    {
      "summary": "Un haut de gamme de 2025 qui reste convaincant pour la photo, les portraits et un écran de qualité. Son autonomie française est moins impressionnante que celle de son prédécesseur.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal restitue bien l’atmosphère de nuit, parfois plus naturellement que le Pixel 9 Pro selon Frandroid. Le zoom optique 3x est réussi ; l’ultra grand-angle nocturne peut trop éclaircir la scène."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s et les différentes focales permettent de filmer des contenus variés. Le véritable avantage du modèle reste la polyvalence de son bloc photo, plutôt qu’un classement vidéo absolu."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid passe facilement une journée même en usage intense, mais relève une autonomie inférieure au Magic 6 Pro avec sa batterie française plus petite. Attention aux capacités différentes selon le marché."
        }
      ],
      "advice": "Intéressant si la photo et le rendu des scènes de nuit passent avant l’endurance extrême ; compare la version européenne aux autres modèles premium de 2025.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2470288_test-honor-magic-7-pro-une-douce-continuite-dans-lexcellence"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-magic-7-pro-p75756/test.html"
        }
      ]
    }
  ],
  [
    "honor-magic8-lite",
    {
      "summary": "Un milieu de gamme de 2026 orienté autonomie, bien adapté aux longues sorties et à la consultation régulière de contenus. La puissance en jeu et la photo ambitieuse sont moins centrales dans sa conception.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal est adapté aux images courantes ; le mode nuit allonge l’exposition, ce qui demande de rester bien immobile. Sans vrai téléobjectif, évite les zooms très poussés."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 30 i/s permet des séquences détaillées pour les souvenirs. Elle n’offre pas le même équipement de stabilisation et de focales qu’un haut de gamme photo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 17 h 17 sur son test à fréquence d’affichage automatique. Les Numériques confirme deux journées pleines en usage courant ; la charge 66 W est pratique pour une batterie aussi généreuse."
        }
      ],
      "advice": "Excellent candidat si tu recherches surtout l’autonomie à budget maîtrisé. Pour le jeu intensif ou le zoom, compare les modèles spécialisés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/honor/2913735_test-honor-magic-8-lite-le-smartphone-increvable-qui-ne-craint-ni-leau-ni-les-chutes"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/honor-magic-8-lite-p77683/test.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-60",
    {
      "summary": "Un milieu de gamme de 2025 particulièrement polyvalent grâce à son écran, son endurance et son vrai téléobjectif. Il convient à ceux qui veulent photographier sans investir dans un flagship.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie les images de jour avec le téléobjectif optique 3x stabilisé. Le zoom numérique 30x peut dépanner pour reconnaître un sujet, mais produit des images floues."
        },
        {
          "label": "Capture vidéo",
          "text": "PhoneArena trouve les vidéos nettes, même avec le téléobjectif, mais observe une stabilisation peu efficace lors des mouvements. Il est donc plus à l’aise sur des plans relativement stables."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck souligne une bonne endurance et une batterie généreuse, même si le modèle Pro possède une capacité supérieure. La batterie et les possibilités de recharge varient selon le marché."
        }
      ],
      "advice": "Si tu privilégies le zoom et un prix contenu, compare le Motorola Edge 60 au Motorola Edge 60 Fusion, qui n’a pas de téléobjectif dédié.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/The-premium-smartphone-that-s-shifting-the-mid-range-benchmark-Motorola-Edge-60-review.1033195.0.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/motorola-edge-60-review_id7280"
        }
      ]
    }
  ],
  [
    "motorola-edge-60-fusion",
    {
      "summary": "Un milieu de gamme de 2025 qui propose un bel écran et une endurance confortable pour le streaming et les messages. La photo reste plus simple que sur le Edge 60 doté d’un téléobjectif.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le grand-angle convaincant, mais l’ultra grand-angle de nuit est très limité. Le zoom numérique au-delà de 2x et le détourage portrait peuvent dégrader les détails."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est disponible au dos comme en façade. Les séquences familiales sont adaptées à cet équipement, mais le bloc sans téléobjectif limite les sujets éloignés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid n’a consommé que 8 % pour 2 h 30 de Netflix à 250 nits et a dépassé la journée et demie en usage mixte. Les Numériques a mesuré 20 h 36 sur son protocole."
        }
      ],
      "advice": "Le Motorola Edge 60 Fusion est convaincant pour la vidéo en streaming, l’autonomie et le confort. Pour les photos au zoom, compare le Motorola Edge 60 classique.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2578065_test-du-motorola-edge-60-fusion-lart-de-laspect-premium-accessible"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-edge-60-fusion-p76466/test.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-70",
    {
      "summary": "Un smartphone fin de fin 2025 qui privilégie la prise en main légère et l’esthétique. Son bloc photo simple est efficace pour les usages courants, mais l’autonomie reflète les compromis liés à sa finesse.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux objectifs arrière 50 Mpx donnent de bonnes images, et le module frontal est adapté aux selfies. Sans vrai téléobjectif, les plans lointains se heurtent au recadrage numérique."
        },
        {
          "label": "Capture vidéo",
          "text": "Le module principal stabilisé filme en 4K à 30 i/s selon Frandroid. C’est utile pour les souvenirs courants, sans les possibilités d’un modèle premium à téléobjectif."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 9 h 12 sur PCMark en adaptatif, plutôt faible dans son classement, tandis que Les Numériques a obtenu 20 h 08 sur son propre protocole. Les usages intensifs peuvent donc nécessiter un appoint."
        }
      ],
      "advice": "À choisir surtout pour sa finesse et son confort. Si tu as besoin d’une batterie durable ou d’un zoom, regarde un modèle moins fin.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2859201_test-motorola-edge-70-de-trop-gros-sacrifices-pour-quelques-millimetres-et-quelques-grammes-de-moins"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-edge-70-p77337/test.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-70-fusion",
    {
      "summary": "Un milieu de gamme de 2026 soigné, adapté au quotidien et au multimédia plutôt qu’à la compétition en jeu. Sa recharge et la simplicité d’utilisation représentent de bons arguments.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le principal de jour, avec de beaux détails et des couleurs correctes ; de nuit, le rendu devient moins régulier. Les Numériques note une perte de finesse en périphérie."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est disponible à l’avant comme à l’arrière, ce qui convient aux séquences courantes ou aux vidéos face caméra, malgré les limites des modules secondaires de nuit."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 13 h 12 sur PCMark et 67 % récupérés en trente minutes avec la recharge compatible 68 W ; Les Numériques relève 20 h 05 en usage simulé."
        }
      ],
      "advice": "Si tu souhaites un téléphone équilibré avec charge rapide, sans jeux exigeants prolongés, il est intéressant. Compare son prix et son autonomie aux concurrents.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/3056679_test-motorola-edge-70-fusion-un-beau-milieu-de-gamme-equilibre-mais-pas-foudroyant"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-edge-70-fusion-p78303/test.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g86-5g",
    {
      "summary": "Un milieu de gamme accessible de 2025 dont l’écran et les fonctions essentielles sont bien maîtrisés. Il est pratique pour les usages quotidiens, sans viser la puissance d’un haut de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal Sony 50 Mpx stabilisé est intéressant dans cette catégorie pour les clichés courants. Il manque un téléobjectif ; le zoom numérique ne peut pas offrir le même détail qu’un vrai zoom."
        },
        {
          "label": "Capture vidéo",
          "text": "Le principal stabilisé est adapté aux souvenirs à main levée en bonne lumière. Le bloc simple limite les cadrages très éloignés et le rendu des scènes difficiles."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 10 h 32 sur PCMark en mode adaptatif à 250 nits, et 11 h 08 en mode efficacité. La variante Power est à considérer si l’endurance est ton premier critère."
        }
      ],
      "advice": "Le Motorola Moto G86 5G est un compromis cohérent pour le confort multimédia et les photos du quotidien ; compare-le au Motorola Moto G86 Power 5G si tu souhaites plus de batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2826519_test-du-motorola-moto-g86-5g-design-soigne-bonnes-performances-mais-autonomie-et-perennite-limitees"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/The-brightest-star-in-the-midrange-Motorola-Moto-G86-smartphone-review.1069107.0.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g86-power-5g",
    {
      "summary": "Le modèle Power de 2025 privilégie une énorme batterie et un bel écran à un prix de milieu de gamme. Il est particulièrement adapté aux personnes restant longtemps loin d’une prise.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo reste celui d’un smartphone accessible, avec un principal stabilisé pratique pour les souvenirs. Les modules secondaires limitent les photos de nuit et les sujets éloignés par rapport aux téléphones spécialisés."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo du principal est adaptée aux séquences courantes. Comme sur le G86 normal, l’absence de vrai téléobjectif limite les prises de vue à distance."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck a mesuré 27 h de navigation Wi-Fi continue avec une batterie de 6720 mAh, et environ trois heures pour le plein avec la charge 30 W. Une très longue autonomie ne signifie donc pas recharge rapide."
        }
      ],
      "advice": "Si tu dois passer un week-end loin d’une prise, ce modèle est à considérer. Pour de belles photos à distance, regarde plutôt les modèles dotés d’un zoom dédié.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G86-Power-review-bright-OLED-display-and-massive-battery-for-long-runtimes.1132774.0.html"
        },
        {
          "name": "Tech Advisor",
          "url": "https://www.techadvisor.com/article/2909838/moto-g86-power-5g-review.html"
        }
      ]
    }
  ],
  [
    "nothing-phone-3",
    {
      "summary": "Un smartphone de 2025 au design original qui monte en gamme en photo et multimédia. Il ne faut toutefois pas le confondre avec les plus puissants appareils spécialisés en jeu ou les champions de l’autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo complet offre davantage de liberté pour les portraits et les sujets éloignés que les modèles Nothing plus simples. Les traitements et la lumière influent toujours sur le rendu."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s au dos et les différentes focales permettent de varier les plans. Pour les usages lourds prolongés, la chauffe mérite d’être surveillée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu une bonne journée de travail sur la batterie 5150 mAh, avec un plein légèrement supérieur à une heure. Les Numériques a mesuré 18 h 21 en usage simulé."
        }
      ],
      "advice": "Si tu apprécies l’interface et le design et veux une vraie polyvalence photo, il est pertinent. Pour une autonomie record ou du jeu soutenu, compare les modèles spécialisés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2722861_test-nothing-phone-3-equilibre-atypique-sans-etre-le-plus-performant"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/nothing-phone-3-p76247/test.html"
        }
      ]
    }
  ],
  [
    "nothing-phone-4a",
    {
      "summary": "Un milieu de gamme de 2026 qui se distingue par son design et un véritable zoom périscopique, particulièrement intéressant à ce niveau de gamme. Il convient à la photo quotidienne sans investir dans un flagship.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le principal et le zoom périscopique repris du 3a Pro, qui élargit nettement les possibilités pour les sujets éloignés. L’ultra grand-angle et la basse lumière rappellent les limites du milieu de gamme."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K est disponible pour des vidéos détaillées, et les plusieurs focales donnent de la souplesse pour cadrer un sujet. Les scènes en faible lumière sont moins convaincantes que sur les meilleurs premium."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid passe une journée sans difficulté et davantage en usage modéré ; le plein prend un peu plus d’une heure. C’est une autonomie correcte pour des usages mixtes."
        }
      ],
      "advice": "Le Nothing Phone (4a) mérite d’être comparé au Nothing Phone (4a) Pro si tu veux un vrai zoom à budget contenu, notamment si l’écart de prix est important.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/nothing/2998037_test-nothing-phone-4a-zoom-periscopique-top-smartphone-milieu-gamme"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/nothing-phone-4a-p77964/test.html"
        }
      ]
    }
  ],
  [
    "nothing-phone-4a-pro",
    {
      "summary": "Un milieu de gamme de 2026 qui se démarque pour la photo à distance, le design original et une bonne autonomie. Il offre une vraie polyvalence sans atteindre le tarif des meilleurs photophones.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le grand-angle convaincant de jour et en faible luminosité. Son téléobjectif périscopique permet de réaliser de beaux cadrages éloignés, un atout dans sa catégorie."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 30 i/s permet des séquences courantes nettes, avec plusieurs focales. Les téléphones premium orientés vidéo sont mieux armés pour les scènes exigeantes."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 16 h 29 sur PCMark jusqu’à 20 % et une charge de 18 à 100 % en 55 minutes. Les Numériques mesure 24 h 27 en usage simulé, proche de deux jours légers."
        }
      ],
      "advice": "Le Nothing Phone (4a) Pro est une option particulièrement intéressante si tu veux une bonne batterie et un vrai téléobjectif dans cette gamme.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/nothing/3007783_jai-teste-cet-ovni-le-nothing-phone-4a-pro-un-petit-ecran-au-dos-et-un-zoom-bluffant-pour-son-prix"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/nothing-phone-4a-pro-p78153/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-13",
    {
      "summary": "Un haut de gamme de début 2025 très équilibré pour le jeu, les usages courants et la recharge. Son téléobjectif complète la photo, mais il n’est pas infaillible en basse lumière.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif périscopique stabilisé 3x de 50 Mpx permet de beaux portraits à distance. Frandroid met en évidence des difficultés de mise au point dans une scène extrêmement sombre."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 8K ; Frandroid apprécie surtout le progrès de la stabilisation renforcée, désormais disponible en 4K plutôt que seulement en Full HD. Utile si tu filmes en mouvement."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a constaté près de deux jours en usage courant et seulement 11 % consommés pour 2 h 30 de Netflix. Les Numériques retrouve une excellente endurance en laboratoire."
        }
      ],
      "advice": "Un choix solide si tu veux de la puissance et de l’autonomie avec une photo polyvalente ; pour une vidéo nocturne très exigeante, compare les autres premium de 2025.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2441660_test-oneplus-13"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-13-p75279/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-13r",
    {
      "summary": "Un smartphone puissant et endurant de 2025 qui offre un téléobjectif sans devoir acheter le flagship OnePlus 13. Il convient particulièrement aux jeux et au multimédia.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx stabilisé et le nouveau téléobjectif 2x de 50 Mpx sont pratiques pour les souvenirs et les portraits. Le zoom ne va pas aussi loin que sur le 13."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid confirme la 4K à 60 i/s, mais sans stabilisation renforcée qui nécessite de revenir en Full HD à 60 i/s. La double capture avant et arrière est disponible pour te filmer en même temps que la scène."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 16 h 20 sur PCMark jusqu’à 20 %, et estimé 33 h de streaming à 60 Hz et 300 nits. Ces résultats illustrent l’excellente endurance en usage approprié."
        }
      ],
      "advice": "Le OnePlus 13R est pertinent pour les longues sorties, les jeux et la vidéo courante, surtout si son prix est très inférieur à celui du OnePlus 13.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2451566_test-du-oneplus-13r-une-evolution-significative-pour-ce-smartphone-de-milieu-de-gamme"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-13r-p76042/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-nord-4",
    {
      "summary": "Un milieu de gamme de 2024 qui privilégie la rapidité au quotidien et un châssis métallique soigné. Les utilisateurs qui ne recherchent pas la meilleure photo y trouveront un équilibre agréable.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal réalise de bonnes images de jour avec une colorimétrie assez naturelle, parfois légèrement pâle. Les changements rapides de lumière peuvent perturber le traitement."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est disponible et convient aux souvenirs soignés en journée. L’absence de téléobjectif dédié limite les possibilités pour les sujets éloignés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid situe son autonomie dans la bonne moyenne de 2024, avec plus d’une journée possible en évitant les jeux lourds et les usages trop intenses. Les Numériques apprécie son équilibre global."
        }
      ],
      "advice": "Il reste pertinent pour les applications et le multimédia. Si tu l’achètes d’occasion, vérifie la santé de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2272398_test-du-oneplus-nord-4-tout-en-equilibre"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-nord-4-p75309/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-nord-5",
    {
      "summary": "Un milieu de gamme de 2025 qui privilégie la fluidité et les applications gourmandes avec un bon rendu des photos courantes. Son équipement photo simplifié et l’autonomie en usage intensif sont à considérer.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal produit des images précises en plein jour, mais Frandroid note une baisse de détails et un lissage plus fort de nuit. Sans téléobjectif, le zoom numérique reste limité."
        },
        {
          "label": "Capture vidéo",
          "text": "Le principal stabilisé peut filmer en 4K à 60 i/s ; c’est pratique pour les séquences du quotidien. Tu n’as pas le choix des focales offert par les modèles premium."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime environ dix heures d’usage soutenu avant la recharge ; Les Numériques apprécie davantage l’endurance générale. La batterie européenne 5200 mAh diffère des versions de capacité supérieure."
        }
      ],
      "advice": "Si tu recherches la puissance et l’écran plutôt que le zoom, il est intéressant. Vérifie la variante européenne lorsque tu compares les résultats d’autonomie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2748149_test-du-oneplus-nord-5-un-milieu-de-gamme-solide-sur-ses-appuis-mais-sans-surprise"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oneplus-nord-5-p76772/test.html"
        }
      ]
    }
  ],
  [
    "oneplus-nord-ce5",
    {
      "summary": "Un smartphone accessible de 2025 adapté aux jeux modérés et aux usages simples. Il privilégie la puissance et l’équilibre, sans offrir une photo aussi polyvalente que les versions plus chères.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le principal 50 Mpx stabilisé et sa précision de jour. Le zoom numérique et les petits modules photographiques sont moins indiqués pour les sujets éloignés ou les scènes sombres."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s ; Frandroid précise que la stabilisation renforcée nécessite de passer à la Full HD à 60 i/s. Selon ta manière de filmer, ce choix peut faire la différence."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 13 h 32 sur PCMark en mode adaptatif contre 17 h 38 à 60 Hz. La batterie européenne 5200 mAh est différente de celle des marchés où la capacité est plus généreuse."
        }
      ],
      "advice": "Un choix intéressant si tu souhaites une interface fluide et une bonne autonomie à prix contenu ; vérifie la variante avant d’utiliser les chiffres issus de tests étrangers.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oneplus/2742125_test-du-oneplus-nord-ce5-lessentiel-est-maitrise-mais-sans-flamboyance"
        },
        {
          "name": "TechRadar",
          "url": "https://www.techradar.com/phones/oneplus-phones/never-get-blindsided-by-an-empty-battery-i-was-pleased-with-the-oneplus-nord-ce5s-performance-and-camera-but-its-battery-life-can-outlast-many-flagships-on-the-market"
        }
      ]
    }
  ],
  [
    "oppo-find-x8-pro",
    {
      "summary": "Un haut de gamme de fin 2024 qui a remis Oppo en concurrence sur la photo et l’autonomie. Son équipement est particulièrement pertinent pour les voyages et les sujets à distance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les différentes focales avec deux téléobjectifs permettent de cadrer une scène large ou distante sans simple zoom numérique. Une commande photo dédiée facilite le déclenchement dans certaines positions."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid a apprécié la 4K à 60 i/s sur plusieurs cadrages, avec stabilisation renforcée, HDR et réduction des bruits autour de la voix. Le Dual-View permet de se filmer avec la caméra avant et arrière simultanément."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge la batterie internationale 5910 mAh rassurante en usage soutenu. Les Numériques confirme une journée entière intensive et a mesuré 53 minutes pour un plein avec l’équipement compatible 80 W."
        }
      ],
      "advice": "À privilégier si tu veux beaucoup de polyvalence photo et une bonne autonomie à prix réduit ; en occasion, vérifie l’état de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/2402632_test-oppo-find-x8-pro-tellement-de-puissance-sous-des-airs-si-sage"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oppo-find-x8-pro-p75850/test.html"
        }
      ]
    }
  ],
  [
    "oppo-find-x9",
    {
      "summary": "Un haut de gamme de fin 2025 qui se distingue par une autonomie exceptionnelle dans un format relativement compact. Il offre une photo polyvalente, mais ses performances prolongées sont moins régulières que sa puissance brute.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc photo Hasselblad à plusieurs focales permet de varier les images de paysage et les portraits. Le Labo Fnac apprécie la restitution d’ensemble ; il reste toutefois moins ambitieux que le téléobjectif 200 Mpx du Pro."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck apprécie la netteté des vidéos, avec capture jusqu’en 4K à 120 i/s pour les ralentis. Il ne propose pas de 8K, et le Find X9 Pro est mieux équipé pour les sujets distants."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck a obtenu un peu plus de 29 h de navigation Wi-Fi continue, et le Labo Fnac dépasse également 24 h sur son protocole. Ces résultats illustrent sa grande autonomie, sous réserve de la variante exacte."
        }
      ],
      "advice": "Très intéressant pour ceux qui privilégient batterie et photo dans un format raisonnable ; compare sa stabilité en jeu aux modèles spécialisés si c’est ta priorité.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Oppo-Find-X9-smartphone-review-High-end-for-under-900-but-with-SoC-problems.1173149.0.html"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/660697-test-labo-du-oppo-find-x9-un-haut-de-gamme-assume/"
        }
      ]
    }
  ],
  [
    "oppo-find-x9-pro",
    {
      "summary": "Un haut de gamme de fin 2025 particulièrement adapté aux portraits, au zoom et aux grandes journées de photo. Les performances sont excellentes au départ, mais la puce se bride lors d’efforts prolongés.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 200 Mpx et le traitement Hasselblad offrent des possibilités intéressantes pour les visages et les sujets éloignés. Le principal stabilisé aide aussi dans les scènes moins éclairées."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 120 i/s selon le mode et les différentes focales permettent de filmer des contenus ambitieux. Les performances diminuent toutefois lors de tâches intensives prolongées, dont l’encodage vidéo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient 17 h 23 sur PCMark, et environ 20 h en usage mixte avec la batterie 7500 mAh ; Les Numériques atteint deux jours raisonnables. Les applications intensives réduisent cette marge."
        }
      ],
      "advice": "Si ton objectif principal est la photo et l’endurance, il est très bien armé. Pour du gaming prolongé, compare la stabilité des autres premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/2844123_test-oppo-find-x9-pro-un-smartphone-brillant-photo-mais-qui-manque-de-souffle"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/oppo-find-x9-pro-p77304/test.html"
        }
      ]
    }
  ],
  [
    "poco-f7-pro",
    {
      "summary": "Un smartphone de 2025 qui offre beaucoup de puissance sans prix de fleuron. Il est plus convaincant pour le jeu et les applications exigeantes que pour la polyvalence photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le zoom numérique 4x peut dépanner de jour, mais Frandroid voit déjà le bruit effacer les micro-détails ; le 8x et au-delà sont peu convaincants. L’absence de téléobjectif dédié limite les sujets lointains."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck apprécie la stabilisation du principal, qui filme jusqu’en 8K à 24 i/s ou 4K à 60 i/s. Le passage entre les focales pendant un enregistrement est limité à la Full HD à 30 i/s."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient jusqu’à 17 h en usage classique sur une batterie 6000 mAh, et une bonne journée de travail. Les jeux exigeants diminuent nettement cette marge."
        }
      ],
      "advice": "Le POCO F7 Pro est une option pour jouer à budget contenu. Si le zoom compte autant que la puissance, compare-le au POCO F7 Ultra ou au POCO F8 Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2556583_test-du-poco-f7-pro-un-smartphone-gaming-a-prix-raisonne"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/More-smartphone-is-hardly-possible-for-the-price-Xiaomi-Poco-F7-Pro-review.1004392.0.html"
        }
      ]
    }
  ],
  [
    "poco-f7-ultra",
    {
      "summary": "Ce POCO de 2025 cherche à se rapprocher de l’expérience premium avec une puissance élevée et un bloc photo plus polyvalent. La batterie est moins remarquable que celles de certains POCO orientés endurance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif optique 2,5x permet des plans serrés et des portraits plus naturels qu’un simple recadrage. Les niveaux de zoom numériques élevés restent moins fiables."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 4K à 60 i/s et en 8K à 24 i/s selon le mode, avec plusieurs focales pour varier les séquences."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 13 h 12 sur son test PCMark, résultat moyen pour sa catégorie. Sa recharge rapide aide à compenser cette limite, mais n’équivaut pas à une batterie plus durable en déplacement."
        }
      ],
      "advice": "Le POCO F7 Ultra est plus polyvalent que le POCO F7 Pro pour la puissance et le vrai téléobjectif. Pour l’endurance avant tout, regarde aussi d’autres POCO.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2548117_test-xiaomi-poco-f7-ultra-pour-les-joueurs-qui-desirent-aussi-une-bonne-polyvalence-en-photo"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/poco-f7-ultra-p76437/test.html"
        }
      ]
    }
  ],
  [
    "poco-f8-pro",
    {
      "summary": "Un POCO de fin 2025 adapté aux jeux et au multimédia qui devient aussi plus polyvalent en photo. Un bon candidat pour ceux qui veulent privilégier la puissance sans négliger totalement les portraits.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal donne des images détaillées de jour, et le téléobjectif 2,5x permet enfin de cadrer proprement un sujet à distance modérée. Les textures fines et l’ultra grand-angle de nuit restent moins convaincants."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s offre de bons détails et une mise au point réactive selon Frandroid. La stabilisation optique et électronique du principal est pratique ; la dynamique n’atteint pas toujours les meilleurs haut de gamme."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a obtenu une grosse journée et demie en usage soutenu et jusqu’à deux journées modérées. Une recharge 100 W compatible permet de récupérer rapidement de la marge."
        }
      ],
      "advice": "Le POCO F8 Pro est excellent si tu privilégies le jeu et la batterie mais veux aussi un vrai zoom pour les portraits. Le POCO F8 Ultra affine encore la photo à distance.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2917451_test-du-xiaomi-poco-f8-pro-un-rapport-qualite-prix-agressif-qui-se-paye-meme-un-teleobjectif"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Poco-F8-Pro-Smartphone-Review-Flagship-feeling-at-a-mid-range-price.1189650.0.html"
        }
      ]
    }
  ],
  [
    "poco-f8-ultra",
    {
      "summary": "Un POCO haut de gamme de fin 2025 qui se distingue par la puissance, l’endurance et un vrai progrès en photo. Sa chauffe lors des usages les plus lourds reste à surveiller.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 5x de 50 Mpx rapproche les sujets éloignés, et le principal donne des images très nettes de jour. Frandroid note cependant des couleurs parfois trop flatteuses."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques apprécie la vidéo nette même dans la pénombre, avec un faible bruit résiduel. Il est capable de filmer jusqu’en 8K à 30 i/s ou 4K à 60 i/s selon le mode."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques estime deux jours classiques possibles sur la batterie 6500 mAh ; Frandroid confirme une grande journée en usage intensif. Les jeux prolongés réduisent ce temps."
        }
      ],
      "advice": "Convient à ceux qui veulent la puissance et un vrai zoom sans choisir un modèle photo spécialisé, à condition d’accepter la température sous forte charge.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2883191_test-du-xiaomi-poco-f8-ultra-a-deux-doigts-de-la-perfection"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/poco-f8-ultra-p77570/test.html"
        }
      ]
    }
  ],
  [
    "realme-gt-6",
    {
      "summary": "Un smartphone de 2024 qui apporte une puissance proche du haut de gamme et une autonomie particulièrement solide pour son année. Il se montre aussi polyvalent pour les portraits.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le téléobjectif 2x de 50 Mpx conserve de beaux détails et le recadrage 4x reste exploitable de jour. L’ultra grand-angle de nuit est nettement moins réussi : préfère le capteur principal."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s permet des séquences fluides et le téléobjectif donne un choix de cadrages. Dans l’obscurité, le principal est plus adapté que l’ultra grand-angle."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé 17 h 40 sur son protocole ViSer, un des meilleurs résultats de ses tests 2024. Les Numériques est plus réservé selon sa méthode ; vérifie l’état de batterie d’un appareil ancien."
        }
      ],
      "advice": "Si tu souhaites beaucoup d’autonomie et de puissance dans cette gamme, il est intéressant, notamment si son prix est bas face aux nouvelles générations.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2091946_test-du-realme-gt-6-le-pourfendeur-des-poco-de-xiaomi"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-gt-6-p75196/test.html"
        }
      ]
    }
  ],
  [
    "realme-gt-7",
    {
      "summary": "Un smartphone de 2025 qui marie puissance et autonomie hors du commun pour sa génération. Son vrai zoom 2x le rend plus polyvalent en photo que le GT 7T.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les images de jour du principal et du zoom optique 2x, notamment pour les portraits. Le principal garde un rendu convaincant de nuit, contrairement aux modules secondaires dans les scènes difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "Le constructeur confirme la capture jusqu’en 4K à 120 i/s, en Dolby Vision 4K à 60 i/s ou en 8K à 30 i/s selon le mode. Le téléobjectif apporte des cadrages supplémentaires."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid dépasse une journée et demie en usage intense et deux jours en usage modéré. Les Numériques mesure 23 h 11 sur son protocole ; le plein 120 W a pris 79 minutes chez eux."
        }
      ],
      "advice": "Excellent candidat si tu recherches autonomie, jeu et une photo suffisamment polyvalente sans acheter un photophone premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2629897_test-du-realme-gt-7-le-smartphone-qui-casse-les-codes-de-lautonomie"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-gt-7-p76693/test.html"
        },
        {
          "name": "realme France",
          "url": "https://www.realme.com/fr/realme-gt-7-5g/specs"
        }
      ]
    }
  ],
  [
    "realme-gt-7-pro",
    {
      "summary": "Un haut de gamme de fin 2024 particulièrement intéressant pour le jeu et les longues journées, avec un équipement photo plus polyvalent que celui d’un smartphone uniquement orienté performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal capture bien la lumière, avec des couleurs et contrastes parfois trop renforcés. Le téléobjectif donne de vrais cadrages serrés ; l’ultra grand-angle est en retrait, surtout de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "Il peut filmer en 8K à 24 i/s selon Frandroid, avec plusieurs focales pour varier les plans. Dans les scènes sombres, privilégie la caméra principale plutôt que l’ultra grand-angle."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid observe près de 23 h d’usage mixte et environ 16 h en usage intensif. Les Numériques a mesuré 22 h 32 en laboratoire et 38 minutes pour une charge complète avec le matériel adapté."
        }
      ],
      "advice": "Pour les jeux et l’endurance, il reste très intéressant si le prix a baissé ; les passionnés d’ultra grand-angle nocturne préféreront des alternatives.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2422996_test-du-realme-gt-7-pro"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-gt7-pro-p75848/test.html"
        }
      ]
    }
  ],
  [
    "realme-gt-7t",
    {
      "summary": "Un smartphone de 2025 pensé pour une grande autonomie et de bonnes performances, avec des concessions surtout sur ses objectifs photo. Il est intéressant pour les jeux et le multimédia.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal délivre de belles photos détaillées de jour et un mode nuit convaincant selon Frandroid. En revanche, l’ultra grand-angle manque de finesse et aucun téléobjectif ne remplace le recadrage numérique."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s est disponible en façade et au dos selon les caractéristiques constructeur. Le bloc à deux caméras limite cependant les cadrages loin du sujet."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid confirme une excellente endurance grâce aux 7000 mAh ; Les Mobiles rapporte deux jours modérés ou une journée et demie intensive et une recharge très rapide dans son essai."
        }
      ],
      "advice": "Le realme GT 7T est un bon compromis pour le jeu, la batterie et les contenus. Compare-le au realme GT 7 si tu veux aussi un téléobjectif.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2645503_test-du-realme-gt-7t-autonomie-impressionnante-mais-est-ce-suffisant-pour-convaincre"
        },
        {
          "name": "Les Mobiles",
          "url": "https://www.lesmobiles.com/test/realme-gt-7t-la-montee-en-puissance-face-aux-meilleurs-smartphones-de-2025"
        },
        {
          "name": "realme France",
          "url": "https://www.realme.com/fr/more-products/realme-gt-7t-5g/specs"
        }
      ]
    }
  ],
  [
    "realme-gt-8-pro",
    {
      "summary": "Un haut de gamme de fin 2025 orienté puissance et endurance, avec un bloc photo ambitieux notamment pour les portraits et le zoom. Les traitements de lumière ne font pas toujours l’unanimité.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les détails et le zoom 6x issu d’un recadrage du téléobjectif 3x. Le principal peut privilégier le sujet au détriment de ciels très lumineux, avec des hautes lumières surexposées."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à haute cadence et la 8K à 30 i/s permettent de varier les séquences ; les différentes focales aident à filmer des plans rapprochés. Le traitement des hautes lumières mérite d’être surveillé."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève 18 h 44 sur PCMark et seulement 8 % de consommation pour un film Netflix de 2 h 30. La batterie de 7000 mAh et la recharge 120 W sont de gros atouts."
        }
      ],
      "advice": "Pour la batterie, le jeu et les photos de voyage, il est très bien armé. Pour une fidélité maximale au réel, compare les traitements des autres premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/3041899_notre-test-du-realme-gt-8-pro-un-design-audacieux-au-service-dune-photo-de-rue"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-gt-8-pro-p77381/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a14-5g",
    {
      "summary": "Un smartphone d’entrée de gamme de 2023 pour les appels, la navigation et les applications peu exigeantes. Il ne constitue pas un choix pour les amateurs de vidéo ou de jeu soutenu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx réalise des clichés de jour convaincants pour son budget selon Frandroid. Le mode nuit éclaircit efficacement, mais les détails et les couleurs peuvent se dégrader."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD est suffisante pour filmer de courts souvenirs. Elle n’offre pas la précision ni les possibilités de stabilisation des modèles de gamme supérieure."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 14 h 27 sur son protocole et une journée et demie en usage normal. Les Numériques mesure 2 h 42 pour la recharge 15 W ; une batterie vieillissante réduit la marge."
        }
      ],
      "advice": "Si ton budget est strict, contrôle l’état de l’appareil et de la batterie. Pour filmer régulièrement ou profiter d’un écran plus agréable, compare une génération plus récente.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1660889_test-samsung-galaxy-a14-5g"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a14-5g-p72451/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a15-5g",
    {
      "summary": "Une entrée de gamme de 2024 qui convient aux usages essentiels grâce à un AMOLED 90 Hz et la connectivité 5G. Il ne faut pas attendre d’un modèle de ce prix les performances d’un Galaxy S.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx donne des clichés utilisables en lumière favorable ; Les Numériques juge le volet photo globalement modeste. Les modules secondaires ne remplacent pas un vrai téléobjectif."
        },
        {
          "label": "Capture vidéo",
          "text": "PhoneArena recommande d’utiliser le principal pour filmer, constatant des secousses lors de la marche et un ultra grand-angle moins efficace. La vidéo reste pensée pour les souvenirs simples."
        },
        {
          "label": "Autonomie",
          "text": "Les deux tests soulignent une autonomie pratique dans sa catégorie. La batterie 5000 mAh n’est toutefois pas une garantie de durée sur un appareil reconditionné ou ancien."
        }
      ],
      "advice": "Le Galaxy A15 5G convient aux appels, aux messages et à une utilisation raisonnable. Pour filmer plus régulièrement, un Galaxy A25 5G ou un autre modèle stabilisé apporte davantage.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a15-5g-p74355/test.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/samsung-galaxy-a15-5g-review_id6175"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a16-5g",
    {
      "summary": "Un Samsung abordable de fin 2024 adapté aux messages, aux appels et aux réseaux sociaux. Son grand écran et son suivi logiciel sont ses arguments, pas les performances photo ou jeu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal convient surtout aux scènes bien éclairées. Frandroid relève des difficultés de gestion de la lumière et de la perte de détails dès le zoom 2x ; le mode nuit éclaircit la scène sans améliorer vraiment la précision."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo Full HD à 30 i/s est adaptée aux souvenirs occasionnels. Pour filmer en 4K ou en marchant avec une bonne stabilisation, mieux vaut viser une gamme supérieure."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a relevé environ 20 h en usage normal et 12 à 16 h intensives. La recharge complète 25 W a pris entre 1 h 45 et 1 h 50 lors du test. L’état d’une batterie ancienne change ce résultat."
        }
      ],
      "advice": "Le Galaxy A16 5G est cohérent si le budget et la simplicité passent avant tout. Compare-le au Galaxy A17 5G pour son capteur principal stabilisé.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2395984_test-samsung-galaxy-a16-5g-du-mieux-mais-il-manque-encore-de-punch"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a16-5g-p75872/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a25-5g",
    {
      "summary": "Un modèle accessible de 2024 qui associe un écran agréable et un principal stabilisé, utile pour des souvenirs sans gros budget. Son autonomie et sa charge sont moyennes.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 50 Mpx bénéficie d’une stabilisation optique et convient surtout aux clichés courants. Les modules secondaires et le zoom numérique offrent moins de précision que des focales premium."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 30 i/s est un avantage par rapport aux modèles A15/A16 limités à la Full HD, en particulier si tu comptes revoir tes souvenirs sur un grand écran."
        },
        {
          "label": "Autonomie",
          "text": "Lors du test Frandroid, le téléphone a fini une journée variée vers 20 h avec 25 % de réserve. Les Numériques a mesuré 14 h 29 en usage simulé ; la charge plafonne à 25 W."
        }
      ],
      "advice": "Pour quelques vidéos 4K et les usages essentiels, c’est un compromis intéressant. En occasion, vérifie la batterie plutôt que de compter sur deux jours.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1969450_test-samsung-galaxy-a25"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a25-p74337/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a33-5g",
    {
      "summary": "Un milieu de gamme de 2022 qui peut convenir aux usages simples avec un écran agréable et de la 5G, mais les nouveaux modèles sont mieux armés pour durer longtemps et jouer.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid décrit des clichés contrastés et flatteurs, avec un traitement qui s’éloigne parfois de la scène réelle. Lorsque la lumière manque, la dynamique devient moins bien maîtrisée."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo est plus adaptée aux souvenirs courants en bonne lumière qu’aux projets exigeants. Le module principal est préférable pour éviter les limites des petits capteurs secondaires."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 10 h 09 sur son protocole ViSer, un résultat modeste. Il accepte une charge 25 W, peu rapide ; après plusieurs années, la batterie doit être vérifiée."
        }
      ],
      "advice": "À choisir seulement si le prix et l’état sont vraiment intéressants. Un modèle plus récent peut mieux répondre aux priorités de durée de vie et d’autonomie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1352985_test-samsung-galaxy-a33"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a33-5g-p67955/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a34-5g",
    {
      "summary": "Un milieu de gamme de 2023 qui garde de l’intérêt pour le multimédia et une autonomie décente à son époque. Il est surtout adapté aux usages courants plutôt qu’à la photo ou au jeu haut de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal 48 Mpx stabilisé délivre des clichés courants ; l’ultra grand-angle permet de photographier des groupes. Sans téléobjectif optique, les gros agrandissements sont peu détaillés."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K est possible et les modes de cadrage peuvent aider pour la vidéo familiale. Le principal est plus adapté aux prises de vue exigeantes que les capteurs secondaires."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime une journée et demie sans problème en usage varié et jusqu’à deux plus calmes. Les Numériques mesure 18 h 15 en usage simulé, mieux que l’A33."
        }
      ],
      "advice": "En occasion, privilégie un Galaxy A34 5G à batterie saine ; compare-le au Galaxy A35 5G et au Galaxy A55 5G si les prix sont proches.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1673833_test-du-samsung-galaxy-a34-il-y-a-un-peu-de-haut-de-gamme-dans-ce-smartphone-a-400-euros"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a34-p72075/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a35-5g",
    {
      "summary": "Un milieu de gamme de 2024 équilibré pour ses usages courants et la photo familiale. Sa batterie n’est toutefois pas aussi rassurante que celle de l’A55 sur certains tests.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé et les modes portrait permettent des souvenirs chaleureux et de modifier le flou d’arrière-plan après capture. Les petits modules secondaires offrent moins de souplesse en basse lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 30 i/s convient aux vidéos du quotidien. Le capteur principal est à privilégier pour obtenir des séquences plus nettes."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid estime environ une journée et demie en usage mixte ; Les Numériques mesure 15 h 21 selon son protocole et 1 h 26 pour un plein. Ces mesures décrivent des appareils neufs en 2024."
        }
      ],
      "advice": "Le Galaxy A35 5G est intéressant si la photo du quotidien et le budget importent. Pour une plus grande autonomie, regarde le Galaxy A55 5G ou des générations récentes.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/1988154_test-du-samsung-galaxy-a35"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a35-p74574/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a53-5g",
    {
      "summary": "Un milieu de gamme de 2022 orienté écran, simplicité et photo familiale. À son âge, l’état de la batterie et le support logiciel importent autant que la fiche technique initiale.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal stabilisé et les objectifs secondaires donnent des cadrages pratiques pour la famille et les paysages. La photo nocturne et le zoom numérique sont limités par rapport aux haut de gamme."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K convient aux souvenirs du quotidien. Pour les mouvements brusques et le zoom lointain, ne t’attends pas à la même maîtrise qu’un Galaxy S récent."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge réaliste environ une journée et demie avec usage prudent. Les Numériques a obtenu 16 h 43 en usage simulé, moins que certains prédécesseurs. L’état réel de la batterie est déterminant aujourd’hui."
        }
      ],
      "advice": "Vérifie la capacité de batterie du Galaxy A53 5G en reconditionné. Compare-le au Galaxy A54 5G ou au Galaxy A55 5G si les prix sont proches.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1279969_test-samsung-galaxy-a53"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a53-p67405/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a54-5g",
    {
      "summary": "Un ancien milieu de gamme de 2023 polyvalent pour les messages, le multimédia et la photo courante. Il a fait progresser la puissance et l’écran face à l’A53.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal 50 Mpx stabilisé éclaire efficacement les scènes sombres par logiciel, mais Frandroid trouve parfois le résultat peu naturel. L’ultra grand-angle de nuit est nettement moins réussi."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K, ce qui convient aux souvenirs soignés ; préfère le principal pour les séquences dans des conditions difficiles plutôt que l’ultra grand-angle."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 12 h 49 sur ViSer jusqu’à 10 %. Les Numériques a relevé 16 h 18 jusqu’à extinction selon sa méthode ; une vraie journée est possible sur un exemplaire sain, sans marge exceptionnelle."
        }
      ],
      "advice": "Si le Galaxy A54 5G est en bon état, il reste cohérent pour la photo courante. Le Galaxy A55 5G offre davantage d’endurance sur plusieurs tests.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1648285_test-samsung-galaxy-a54-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a54-p71971/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a55-5g",
    {
      "summary": "Un milieu de gamme de 2024 particulièrement rassurant pour l’endurance et bien adapté à la photo quotidienne. Il n’ambitionne pas de remplacer les Galaxy S pour les jeux les plus lourds ou le zoom.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal restitue de bonnes images détaillées et gère bien les contre-jours selon Frandroid. En revanche, aucun téléobjectif optique ne permet de conserver la précision sur un sujet distant."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo 4K à 30 i/s est bien adaptée aux séquences familiales. Le capteur principal stabilisé est préférable pour filmer à main levée."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a atteint deux jours avec un usage modéré mais seulement une journée de travail lors d’usages volontairement intensifs. Les Numériques mesure 24 h 17 en usage simulé, excellent résultat pour 2024."
        }
      ],
      "advice": "Un bon choix si tu recherches batterie, écran et simplicité. En reconditionné, vérifie l’état de l’accumulateur avant d’attendre la même endurance.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2004930_test-samsung-galaxy-a55-5g"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a55-p74326/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-14",
    {
      "summary": "Un compact premium de 2024 qui convient aux photographes occasionnels appréciant un vrai zoom dans un format maniable. La recharge est particulièrement rapide pour sa génération.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le principal donne des photos détaillées, des couleurs précises et une large dynamique. Le téléobjectif 3,2x est pratique pour les portraits ; DXOMARK apprécie ses textures aux longues focales."
        },
        {
          "label": "Capture vidéo",
          "text": "DXOMARK a observé quelques instabilités d’exposition en vidéo, bien que l’ensemble permette de varier les cadrages. Pour filmer des scènes très contrastées en mouvement, compare les références de 2024."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève 14 h 01 sur son protocole ViSer et une charge de 10 à 100 % en 37 minutes, avec parfois deux jours en usage courant. La batterie d’un appareil reconditionné peut avoir vieilli."
        }
      ],
      "advice": "Très intéressant si tu souhaites un compact puissant avec zoom optique, sous réserve d’une bonne santé de batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/1954942_test-xiaomi-14"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/xiaomi-14-camera-test/"
        }
      ]
    }
  ],
  [
    "xiaomi-14-ultra",
    {
      "summary": "Le fleuron photo Xiaomi de 2024 privilégie la polyvalence des objectifs et la prise de vue ambitieuse. Il est encombrant et ne mise pas sur les records de batterie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le bloc à quatre caméras permet de passer du paysage aux sujets éloignés, avec plusieurs focales et l’ouverture variable du principal. C’est particulièrement intéressant si tu aimes maîtriser tes compositions."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid confirme la 8K à 30 i/s sur les différentes focales. Le mode film et le Master Cinema en 4K à 24 ou 30 i/s sont intéressants pour travailler la profondeur de champ et le rendu vidéo."
        },
        {
          "label": "Autonomie",
          "text": "La version internationale 5000 mAh a tenu une journée variée chez Frandroid, avec 12 h sur ViSer jusqu’à 10 %. Le plein à 90 W a pris 48 minutes ; la version chinoise a une capacité différente."
        }
      ],
      "advice": "Choisis-le pour ses objectifs plutôt que pour sa compacité ou sa batterie. Vérifie la variante et l’état de l’accumulateur en occasion.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/1983486_test-du-xiaomi-14-ultra-ce-telephone-cache-un-appareil-photo"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-14-ultra-p74581/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-14t",
    {
      "summary": "Un modèle de 2024 qui offre une expérience polyvalente, particulièrement pour les usages du quotidien et la photo en bonne lumière sans le tarif d’un très haut de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le traitement plus naturel et les détails de jour. Les scènes nocturnes restent plus difficiles ; les différentes focales permettent de varier les portraits et les paysages."
        },
        {
          "label": "Capture vidéo",
          "text": "Il offre des possibilités de capture vidéo adaptées aux souvenirs, avec un traitement d’image qui progresse sur sa génération. Le modèle Pro cible davantage les utilisateurs exigeants en performances."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques juge l’endurance confortable sur le modèle de 5000 mAh. La charge filaire 67 W est rapide, mais il n’y a pas de recharge sans fil et le bloc dédié est vendu séparément."
        }
      ],
      "advice": "Le Xiaomi 14T est cohérent pour un budget raisonnable et des usages mixtes. Pour davantage de puissance ou une recharge plus rapide, compare-le au Xiaomi 14T Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2345370_test-du-xiaomi-14t-un-smartphone-qui-decoiffe-mais-imparfait"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-14t-p75672/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-14t-pro",
    {
      "summary": "Un haut de gamme accessible de 2024 adapté aux jeux et à la photo courante. Il se distingue surtout de la version 14T par son niveau de performances et sa recharge.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les Numériques apprécie les images issues du partenariat Leica, mais l’ultra grand-angle est moins réussi de nuit. Frandroid juge les zooms nocturnes poussés peu exploitables : reste sur des focales adaptées."
        },
        {
          "label": "Capture vidéo",
          "text": "Le bloc à trois caméras permet de varier les plans de voyage, avec une bonne souplesse pour filmer à main levée. L’ultra grand-angle en faible lumière reste un compromis."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a mesuré 12 h 59 sur SmartViser et un plein en moins de 50 minutes avec un bloc 67 W. La charge maximale compatible 120 W est plus rapide ; Les Numériques confirme une journée confortable sans en faire un record."
        }
      ],
      "advice": "Le Xiaomi 14T Pro mérite d’être comparé au Xiaomi 14T si tu privilégies la puissance et la rapidité de recharge. En occasion, vérifie la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2345108_test-du-xiaomi-14t-pro-un-smartphone-brillant-mais-trop-chaleureux"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-14t-pro-p75635/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-15",
    {
      "summary": "Un haut de gamme compact de 2025 qui combine de belles performances, un téléobjectif et une recharge rapide. Il plaît à ceux qui veulent une bonne photo sans grand gabarit.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les trois caméras Leica donnent des images détaillées de jour. Le zoom optique 2,6x convient aux portraits et aux cadrages serrés, mais reste moins puissant que les téléobjectifs du 15 Ultra."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo haute définition jusque 8K à 30 i/s selon le mode et le Dolby Vision donnent de la souplesse pour les séquences soignées. Les focales permettent de varier les plans."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid a atteint deux jours avec un usage modéré sur la batterie internationale 5240 mAh. Les Numériques rapporte une journée confortable sans record, et 47 minutes pour le plein avec le chargeur dédié."
        }
      ],
      "advice": "Le Xiaomi 15 est intéressant si tu veux un compact polyvalent et une recharge très rapide. Compare-le au Xiaomi 15 Ultra si le zoom longue distance est important.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2540339_test-xiaomi-15"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-15-p75137/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-15-ultra",
    {
      "summary": "Un photophone premium de 2025 particulièrement intéressant pour le zoom, les portraits et la création vidéo. Son grand module photo et sa chauffe en charge lourde sont les compromis de cette ambition.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux téléobjectifs, dont le 4,3x de 200 Mpx, offrent une véritable souplesse pour les sujets éloignés. Les selfies en contre-jour sont moins réguliers que les photos prises avec les caméras principales."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 120 i/s selon le mode, la 8K et le Dolby Vision le rendent très intéressant pour les vidéos créatives. L’accessoire photo dédié permet de tenir le téléphone comme un appareil photo, mais reste optionnel."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge la batterie internationale 5410 mAh satisfaisante et mesure un peu plus de 45 minutes de 5 à 100 % avec un bloc adapté. Les Numériques souligne que la chauffe pénalise l’endurance dans les usages gourmands."
        }
      ],
      "advice": "Prioritaire si tu souhaites de vraies focales photo ; pour les longues sessions de jeu, examine aussi la dissipation thermique et les modèles spécialisés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2531111_test-du-xiaomi-15-ultra-derriere-lappareil-photo-se-cache-un-super-smartphone"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-15-ultra-p76279/test.html"
        }
      ]
    }
  ],
  [
    "honor-400-smart-5g",
    {
      "summary": "Une entrée de gamme 5G de 2025 conçue pour la durée loin du chargeur, moins pour la photo et le jeu exigeant.",
      "sections": [
        {
          "label": "Photo",
          "text": "Presse-citron trouve les performances photo modestes, ce qui correspond à un usage de souvenirs simples. Il ne faut pas confondre ce modèle 5G avec le 400 Smart 4G dont l’équipement photo diffère."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD est annoncée, sans 4K. Les séquences simples ou visios conviennent mieux à ce téléphone que les clips complexes ou les scènes sombres."
        },
        {
          "label": "Autonomie",
          "text": "DXOMARK mesure plus de quatre jours dans un scénario modéré d’environ quatre heures d’utilisation quotidienne avec 6 500 mAh. Recharge complète autour de 1 h 27 ; usage réel variable."
        }
      ],
      "advice": "Très pertinent si vous voulez éviter les recharges sans augmenter votre budget. Pour les photos des enfants et les vidéos de vacances, envisagez une gamme supérieure.",
      "sources": [
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/honor-400-smart-5g-x7d-5g-battery-test/"
        },
        {
          "name": "Presse-citron",
          "url": "https://www.presse-citron.net/test-honor-400-smart-5g/"
        }
      ]
    }
  ],
  [
    "motorola-edge-60-neo",
    {
      "summary": "Un milieu de gamme compact de 2025 qui combine endurance, charge sans fil et un téléobjectif, des équipements peu répandus à ce niveau de prix.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck souligne la bonne qualité du zoom optique stabilisé 3x. Le grand-angle de 13 MP est en revanche moins détaillé, et dépasser 5x dégrade le résultat."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s sur le capteur principal convient à des séquences détaillées, sans offrir la souplesse de la 4K 60 i/s pour les mouvements rapides."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 000 mAh dépassent 24 h de navigation Wi-Fi chez Notebookcheck, un progrès net sur le 50 Neo. La charge filaire 68 W et sans fil 15 W sont pratiques."
        }
      ],
      "advice": "Un choix intéressant si vous souhaitez un format compact avec du zoom et de la réserve ; pour le jeu intensif, comparez d’autres modèles plus puissants.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Stylish-bargain-smartphone-with-a-premium-feel-Motorola-Edge-60-Neo-review.1179325.0.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-70-max",
    {
      "summary": "Le Max privilégie une énorme réserve d’énergie dans un appareil qui reste relativement maniable, sans tous les attributs photo d’un flagship.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le module de 50 MP offre des images nettes et correctement exposées en journée selon Notebookcheck. Pas de téléobjectif dédié et les détails du grand-angle sont moins convaincants."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur filme jusqu’en 4K 60 i/s. Notebookcheck trouve les séquences nettes avec un son exploitable, ce qui le rend pertinent pour le quotidien."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 7 100 mAh approche 28 heures dans le test Wi-Fi de Notebookcheck. DXOMARK a également consacré un essai à l’endurance."
        }
      ],
      "advice": "Choisissez le Motorola Edge 70 Max pour la batterie et une vidéo polyvalente. Pour les portraits avec zoom optique ou la photo très lointaine, comparez-le au Motorola Edge 70 Pro.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Edge-70-Max-smartphone-review-Record-breaking-battery-life-and-flagship-features-at-a-low-price.1430009.0.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/motorola-edge-70-max-battery-test/"
        }
      ]
    }
  ],
  [
    "motorola-edge-70-pro",
    {
      "summary": "Un smartphone fin et polyvalent qui associe un équipement photo plus souple que celui du Max à une très bonne endurance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck confirme des images détaillées dans différentes situations et un vrai zoom, utile pour cadrer des personnes ou des sujets éloignés. Un point fort de ce Motorola."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 60 i/s, le laboratoire relève une bonne continuité de la mise au point et des séquences réussies même dans des pièces moins éclairées."
        },
        {
          "label": "Autonomie",
          "text": "Les 6 500 mAh du modèle testé tiennent 21 h 37 en navigation Wi-Fi. Le jeu soutenu peut entraîner chauffe et baisse de performance, malgré la bonne endurance courant."
        }
      ],
      "advice": "À retenir pour une utilisation multimédia et photo polyvalente, si le format fin compte. Pour le jeu intensif durable, comparez les performances soutenues.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Slim-phone-with-powerful-cameras-and-long-battery-life-but-one-major-drawback-Motorola-Edge-70-Pro-smartphone-review.1342446.0.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/motorola-edge-70-pro-review_id7968"
        }
      ]
    }
  ],
  [
    "motorola-moto-g57-power",
    {
      "summary": "Un téléphone abordable axé sur les journées loin d’une prise, avec un équipement suffisant pour la navigation, la messagerie et les médias.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck juge le grand-angle utile pour les paysages, mais les détails se perdent en agrandissant. La caméra avant donne des selfies satisfaisants sans excellente gestion des contrastes."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur principal de 50 MP enregistre jusqu’en 1 440p à 30 i/s. C’est une évolution bienvenue, mais cela ne le transforme pas en vidéophone 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 7 000 mAh dépasse 20 h en Wi-Fi chez Notebookcheck ; le Redmi 15 5G fait légèrement mieux dans le même essai. La recharge 30 W prend jusqu’à 1 h 45."
        }
      ],
      "advice": "Le Motorola Moto G57 Power est conseillé pour une forte autonomie sans grand budget. Comparez-le au Redmi 15 5G si la durée loin du chargeur est votre priorité absolue.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Huge-battery-and-sleek-design-Is-that-still-enough-against-Xiaomi-and-rivals-Motorola-Moto-G57-Power-review.1221966.0.html"
        },
        {
          "name": "Root Nation",
          "url": "https://root-nation.com/fr/gadgets-fr/smartphones-fr/fr-motorola-moto-g57-power-review/"
        }
      ]
    }
  ],
  [
    "motorola-moto-g67",
    {
      "summary": "Un smartphone économique agréable pour les médias grâce à son écran AMOLED lumineux, mais limité par des performances modestes.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck juge le capteur principal correct sans être remarquable, et les selfies plutôt réussis. L’ultra grand-angle donne du recul mais n’est pas destiné aux agrandissements exigeants."
        },
        {
          "label": "Capture vidéo",
          "text": "Motorola et Notebookcheck indiquent le 2K à 30 i/s ou la Full HD à 60 i/s. Les Numériques recense la Full HD dans son essai. Dans tous les cas, pas de 4K."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck mesure plus de 20 heures en Wi-Fi avec la batterie de 5 200 mAh. La recharge est annoncée à 30 W."
        }
      ],
      "advice": "Bon choix pour lire, regarder des vidéos et communiquer avec un budget serré. Si la réactivité et le jeu sont prioritaires, comparez les concurrents plus puissants.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-moto-g67-p77830/test.html"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Remarkably-bright-with-strong-battery-life-but-short-on-power-Motorola-Moto-G67-smartphone-review.1275814.0.html"
        },
        {
          "name": "Motorola",
          "url": "https://motorola-global-en-uk--uat.custhelp.com/app/answers/detail/a_id/191005"
        }
      ]
    }
  ],
  [
    "motorola-moto-g77",
    {
      "summary": "Une proposition abordable à grand écran AMOLED particulièrement lumineux, avec de bons haut-parleurs et une autonomie tout à fait convaincante.",
      "sections": [
        {
          "label": "Photo",
          "text": "Expert Reviews apprécie le capteur de 108 MP en lumière favorable. Le grand-angle de 8 MP rend moins de détails et la puce modeste peut ralentir la prise de photos rapprochées."
        },
        {
          "label": "Capture vidéo",
          "text": "L’enregistrement atteint 1 440p plutôt que 4K. Pour les petits clips, c’est supérieur à la Full HD ; pour la création vidéo, Amateur Photographer relève cette limite."
        },
        {
          "label": "Autonomie",
          "text": "Expert Reviews mesure 27 h 38 en lecture vidéo en boucle ; Notebookcheck mesure près de 20 h en Wi-Fi. Ce sont deux usages distincts, tous deux favorables."
        }
      ],
      "advice": "Le Motorola Moto G77 est conseillé pour le multimédia et l’usage courant. Pour des photos en rafale, de la vidéo 4K et du jeu, le Motorola Moto G86 5G ou un autre modèle plus puissant peut être préférable.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G77-Smartphone-Review-The-brightest-mid-range-AMOLED-phone-is-elegant-and-slim.1239294.0.html"
        },
        {
          "name": "Expert Reviews",
          "url": "https://www.expertreviews.co.uk/technology/phones/motorola-moto-g77-review"
        },
        {
          "name": "Amateur Photographer",
          "url": "https://amateurphotographer.com/review/moto-g77-review/"
        }
      ]
    }
  ],
  [
    "motorola-moto-g87",
    {
      "summary": "Un Moto G doté d’un superbe écran et de fonctions photo intéressantes sur le papier, mais moins convaincant en puissance que son positionnement ne le suggère.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechAdvisor trouve le rendu nocturne peu artificiel mais peu détaillé. Notebookcheck juge le grand-angle seulement passable ; les selfies sortent mieux dans son essai."
        },
        {
          "label": "Capture vidéo",
          "text": "Motorola annonce le 2K à 30 i/s ou la Full HD à 60 i/s sur la caméra principale. Le format 4K manque à l’appel : ne pas confondre les 200 MP photo avec la qualité vidéo."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh et la recharge 30 W constituent une base solide ; Notebookcheck retient une endurance correcte, pas une raison de sacrifier toutes les autres performances."
        }
      ],
      "advice": "À envisager si le bel écran et la consommation de médias priment. Pour les gros jeux et les vidéos 4K, comparez des concurrents à un prix similaire.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Maximum-brightness-AMOLED-but-brutal-performance-drops-Review-of-the-Motorola-Moto-G87-smartphone.1303083.0.html"
        },
        {
          "name": "Tech Advisor",
          "url": "https://www.techadvisor.com/article/3170687/motorola-moto-g87-review.html"
        },
        {
          "name": "Motorola – fiche technique",
          "url": "https://motorola-global-en-uk--uat.custhelp.com/app/answers/detail/a_id/192858"
        }
      ]
    }
  ],
  [
    "motorola-razr-70",
    {
      "summary": "Un pliant de poche à deux écrans agréables, conçu pour le confort quotidien davantage que les performances maximales.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le capteur principal efficace en photo, les selfies réussis, mais l’ultra grand-angle de nuit manque de netteté. Le zoom numérique est à garder modéré."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle enregistre en 4K à 30 i/s. Entrouvert, il aide à cadrer sans trépied, mais les prises de vue exigeantes restent le domaine des versions supérieures."
        },
        {
          "label": "Autonomie",
          "text": "Malgré 4 800 mAh, Frandroid mesure seulement 10 h 22 sous PCMark à fréquence adaptative. La lecture vidéo en Wi-Fi se montre plus favorable dans le même test."
        }
      ],
      "advice": "À choisir pour la compacité pliée, pas pour son rapport performance-prix. Si vous êtes loin d’une prise toute la journée, comparez son endurance à celle d’un smartphone classique.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/3102267_test-motorola-razr-70-ce-smartphone-pliant-seduit-davantage-par-sa-richesse-fonctionnelle-que-par-sa-fiche-technique"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-razr-70-p78189/test.html"
        }
      ]
    }
  ],
  [
    "motorola-razr-70-plus",
    {
      "summary": "Un pliant à clapet plus performant que le Razr 70, avec un grand écran externe pour utiliser le téléphone sans l’ouvrir.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechRadar apprécie particulièrement les portraits du module principal. La disparition du téléobjectif au profit d’un ultra grand-angle donne plus de recul, mais limite les portraits éloignés."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture jusqu’en 4K est intéressante pour réaliser des plans à l’aide du téléphone entrouvert. Notebookcheck précise que la 8K est réservée à l’Ultra."
        },
        {
          "label": "Autonomie",
          "text": "TechRadar obtient aisément une journée d’utilisation avec les 4 500 mAh, tandis que Notebookcheck juge l’endurance plus modeste comparée aux autres Razr. Le pliant peut aussi chauffer sous forte charge."
        }
      ],
      "advice": "Choisissez ce modèle pour le format de poche et l’écran externe, pas pour battre les meilleurs téléphones classiques en autonomie ou zoom.",
      "sources": [
        {
          "name": "TechRadar",
          "url": "https://www.techradar.com/phones/motorola-phones/motorola-razr-plus-2026-review"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/All-new-foldable-is-faster-sharper-and-more-stylish-Motorola-Razr-Plus-2026-Razr-70-Plus-Smartphone-Review.1367425.0.html"
        }
      ]
    }
  ],
  [
    "motorola-razr-70-ultra",
    {
      "summary": "Un clapet haut de gamme 2026 qui convainc particulièrement par son endurance améliorée, ses écrans et sa charnière, mais évolue peu face au 60 Ultra.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le module principal réussit les clichés usuels et les selfies avec l’écran externe. COMPUTER BILD regrette l’absence de vrai téléobjectif si l’on veut photographier de loin."
        },
        {
          "label": "Capture vidéo",
          "text": "Il peut filmer en 8K à 30 i/s ou en 4K à 60 i/s. La position entrouverte facilite les plans fixes et les selfies vidéo ; ces modes ne remplacent pas un zoom optique."
        },
        {
          "label": "Autonomie",
          "text": "COMPUTER BILD mesure 17 h 33 d’utilisation continue avec 5 000 mAh, supérieur à ses mesures sur le Galaxy Z Flip8. Notebookcheck confirme le progrès d’une génération à l’autre."
        }
      ],
      "advice": "Le Motorola Razr 70 Ultra est un excellent candidat pour un petit téléphone plié sans sacrifier trop d’autonomie. Comparez-le au Motorola Razr 60 Ultra si celui-ci coûte bien moins cher.",
      "sources": [
        {
          "name": "Computer Bild",
          "url": "https://www.computerbild.de/artikel/Tests-Handy-Motorola-Razr-70-Ultra-Der-flauschige-Dauerlaeufer-im-Test-5987096-42432643.html?sc_cid=10498153"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Premium-foldable-barely-has-innovation-yet-still-impresses-Motorola-Razr-Ultra-2026-Razr-70-Ultra-smartphone-review.1353565.0.html"
        }
      ]
    }
  ],
  [
    "motorola-razr-fold",
    {
      "summary": "Ce pliable façon livre est un choix ambitieux pour la lecture, le travail sur grand écran et la réserve de batterie, avec un prix de flagship.",
      "sections": [
        {
          "label": "Photo",
          "text": "DXOMARK apprécie les portraits et le détourage naturel. L’équipement est polyvalent pour un pliant, même si les scènes délicates n’égalent pas systématiquement les meilleurs téléphones photo classiques."
        },
        {
          "label": "Capture vidéo",
          "text": "La 8K à 30 i/s et la 4K à 120 i/s sont disponibles. Les Numériques relève des surexpositions et une stabilisation parfois irrégulière ; ce n’est donc pas une garantie de vidéo parfaite."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques mesure 32 h 11 dans son protocole mixte, dont 28 h 29 en utilisant l’écran ouvert. Une performance remarquable pour un pliant à grand écran à neuf."
        }
      ],
      "advice": "À privilégier si vous utilisez le grand écran pour travailler ou visionner des contenus. Si vous voulez seulement une excellente caméra, un téléphone classique est souvent plus rationnel.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-razr-fold-p77721/test.html"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/motorola-razr-fold-camera-test/"
        }
      ]
    }
  ],
  [
    "motorola-signature",
    {
      "summary": "Un haut de gamme fin et léger, nettement plus polyvalent en photo que l’Edge 70 classique. À ne pas confondre avec le Signature 27.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le système à trois modules et le véritable zoom 3x, utile pour le portrait et le gros plan. Il reste raisonnable de limiter le zoom numérique dans les scènes difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle propose notamment la 8K à 30 i/s et la 4K à haute cadence. La polyvalence de cadrage est intéressante, sans présumer d’une supériorité sur les meilleurs vidéophones de 2026."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 12 h 48 sous PCMark à fréquence adaptative et un peu plus de 24 h en streaming Wi-Fi. Une endurance moyenne en usage mixte, plus favorable en lecture vidéo."
        }
      ],
      "advice": "Le Motorola Signature est à retenir pour le design fin et la photo polyvalente. Si l’autonomie passe en premier, le Motorola Signature 27 et d’autres modèles plus récents méritent d’être comparés.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2985723_test-du-motorola-signature-on-a-trouve-la-recette-du-smartphone-ultra-fin-ideal"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-signature-p77718/test.html"
        }
      ]
    }
  ],
  [
    "motorola-signature-27",
    {
      "summary": "Un haut de gamme 2026 convaincant pour la photo de personnes, la vidéo et l’endurance, y compris si l’on ne souhaite pas choisir un Samsung ou un iPhone.",
      "sections": [
        {
          "label": "Photo",
          "text": "DXOMARK apprécie les portraits naturels et le détail du téléobjectif entre 3x et 6x. À très grande distance ou dans une scène presque noire, les meilleurs spécialistes du zoom gardent de l’avance."
        },
        {
          "label": "Capture vidéo",
          "text": "La mise au point et l’exposition s’adaptent bien aux changements de scène selon DXOMARK. Dans la pénombre, les déplacements font apparaître davantage de bruit et de flou."
        },
        {
          "label": "Autonomie",
          "text": "L’essai de Tom’s Guide mesure 23 h 25 en navigation web, un excellent résultat à neuf pour un appareil premium. La durée réelle dépendra des usages."
        }
      ],
      "advice": "À envisager si les portraits, le multimédia et l’endurance comptent autant que la puissance. Pour le zoom très lointain, comparez les concurrents équipés d’optiques dédiées.",
      "sources": [
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/motorola-signature-27-camera-test/"
        },
        {
          "name": "Tom’s Guide",
          "url": "https://www.tomsguide.com/phones/motorola-phones/motorola-signature-27-review"
        }
      ]
    }
  ],
  [
    "nothing-phone-4b",
    {
      "summary": "Ce Nothing abordable conserve un design distinctif et une très bonne endurance. Pour la photo et la polyvalence, le Phone (4a) mérite d’être comparé.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les essais trouvent le capteur principal satisfaisant de jour, mais moins convaincant en contre-jour et faible lumière. L’ultra grand-angle est peu détaillé et il n’existe pas de zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "TechAdvisor juge les séquences 4K à 30 i/s fluides avec le capteur principal stabilisé. Ce mode est utile pour les souvenirs quotidiens, sans visée professionnelle."
        },
        {
          "label": "Autonomie",
          "text": "La version européenne de 5 200 mAh affiche plus de 17 h au test PCMark de TechAdvisor ; ne pas lui attribuer la batterie de 6 000 mAh de la variante indienne."
        }
      ],
      "advice": "Le Nothing Phone (4b) est un bon choix si vous aimez le design Nothing et souhaitez limiter les recharges. Si le Nothing Phone (4a) coûte un montant similaire, comparez son zoom et ses performances avant de choisir.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Nice-affordable-but-holding-back-Nothing-Phone-4b-review.1400098.0.html"
        },
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/3217551/nothing-phone-4b-review.html"
        }
      ]
    }
  ],
  [
    "oppo-a5-pro-5g",
    {
      "summary": "Une entrée de gamme robuste de 2025 destinée aux déplacements, à la messagerie et aux longues journées plus qu’à la création de contenus.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechAdvisor trouve le zoom numérique très dégradé à son maximum et le traitement des selfies trop prononcé en réglage par défaut. Les clichés simples sont son usage principal."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche française annonce des modes Full HD, sans 4K. Ce téléphone est donc plus à l’aise pour les petites séquences et visios que les films de voyage exigeants."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 800 mAh tient une journée complète de streaming, messagerie et audio dans le test TechAdvisor. Charge jusqu’à 45 W avec un équipement compatible."
        }
      ],
      "advice": "À envisager si la robustesse et l’autonomie priment sur les détails photo et la finesse de l’écran. En occasion, vérifiez aussi la batterie.",
      "sources": [
        {
          "name": "Absolute Geeks",
          "url": "https://www.absolutegeeks.com/reviews/oppo-a5-pro-5g-review-supercharged-power-and-durability-in-a-mid-range-package/"
        },
        {
          "name": "Tech Advisor",
          "url": "https://www.techadvisor.com/article/2813170/oppo-a5-pro-5g-review.html"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a5-pro-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-a6-5g",
    {
      "summary": "Une entrée de gamme pour les journées chargées et la robustesse, dont les performances peuvent freiner même les tâches ordinaires.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac juge les photos satisfaisantes pour son segment, sans en faire un appareil photo de voyage spécialisé."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche France annonce la Full HD jusqu’à 60 i/s hors version 4 Go. Les clips simples sont son terrain de jeu ; pas de 4K indiquée."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure plus de 22 h selon son protocole, une très bonne endurance à neuf. Le résultat réel change avec le réseau et les applications."
        }
      ],
      "advice": "À privilégier pour les appels, déplacements et messages, si la lenteur occasionnelle ne vous gêne pas. Pour jongler régulièrement entre applications, comparez une gamme supérieure.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/672609-test-labo-du-oppo-a6-5g-des-performances-insuffisantes-pour-un-usage-confortable/"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a6-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-a6-pro-5g",
    {
      "summary": "Un téléphone de 2025 orienté robustesse et autonomie, avec un écran OLED, mais une puissance modeste.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac trouve le module principal satisfaisant pour les photos quotidiennes, tandis que le capteur secondaire est plus faible. Un photophone haut de gamme reste préférable de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture arrière Full HD à 60 i/s est suffisante pour partager des souvenirs. Pas de mode 4K annoncé : comparez un modèle supérieur si la vidéo est une priorité."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure près de 18 h sous son protocole ; Geekit confirme la bonne endurance en usage ordinaire. Ne transposez pas les chiffres des variantes étrangères."
        }
      ],
      "advice": "À privilégier pour les déplacements, les appels et l’écran plutôt que pour les jeux exigeants. L’essai du Labo Fnac invite à vérifier si la fluidité vous convient.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/661549-test-labo-du-oppo-a6-pro-5g-un-smartphone-a-prix-doux-qui-rame-un-peu/?origin=fa_labofnac_voirletest"
        },
        {
          "name": "Geekit",
          "url": "https://www.geekit.fr/tests/smartphones/5775/oppo-a6-pro-5g-le-smartphone-increvable-qui-tient-deux-jours"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a6-pro-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-a7-pro-5g",
    {
      "summary": "Un milieu de gamme axé sur la robustesse, l’écran et les journées loin d’une prise, plutôt que sur la photographie ou les jeux exigeants.",
      "sections": [
        {
          "label": "Photo",
          "text": "Mobilsiden apprécie le capteur principal en bonne lumière et les selfies de groupe. Sans ultra grand-angle arrière, le cadrage des paysages ou des groupes est moins souple."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche Oppo européenne annonce la Full HD et une option 2,5K à 30 i/s via mise à jour. Pas de mode 4K annoncé : adapté aux souvenirs simples, moins à la création vidéo ambitieuse."
        },
        {
          "label": "Autonomie",
          "text": "Mobilsiden observe deux à trois jours d’usage mixte lors de son test de 2026. La charge filaire jusqu’à 80 W réduit le temps d’attente avec un chargeur compatible."
        }
      ],
      "advice": "À privilégier si votre journée alterne appels, déplacements et navigation. Si les prises de vue de nuit ou le montage vidéo sont prioritaires, changez de gamme.",
      "sources": [
        {
          "name": "Mobilsiden",
          "url": "https://mobilsiden.dk/anmeldelser/mobiltelefon-test/oppo-test/test-af-oppo-a7-pro-svaer-at-slaa-til-under-4-000-kroner/"
        },
        {
          "name": "Oppo Belgique",
          "url": "https://www.oppo.com/befr/smartphones/series-a/a7-pro-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno14",
    {
      "summary": "Un milieu de gamme de 2025 polyvalent particulièrement intéressant pour son zoom et la vidéo, mais dont la grosse batterie n’est pas aussi endurante qu’espéré.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid salue le capteur principal détaillé, riche en couleurs et convaincant le soir, ainsi que l’intérêt du zoom dédié. Le grand-angle secondaire offre moins de latitude."
        },
        {
          "label": "Capture vidéo",
          "text": "FoneArena confirme la 4K à 60 i/s à l’avant comme à l’arrière, la stabilisation et plusieurs modes HDR. Une vraie souplesse de capture à ce niveau de gamme à sa sortie."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge les 6 000 mAh décevants en multimédia et en jeu, avec un peu plus d’une journée d’usage mixte. La recharge 80 W récupère 50 % en environ 20 minutes."
        }
      ],
      "advice": "L’OPPO Reno 14 est intéressant pour la photo et la vidéo si vous ne cherchez pas l’autonomie maximum. En occasion, vérifiez la batterie ; pour l’endurance, comparez-le à l’OPPO Reno 15.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/2787425_test-de-loppo-reno-14-5g-un-smartphone-polyvalent-solide-et-pas-sans-defauts"
        },
        {
          "name": "FoneArena",
          "url": "https://www.fonearena.com/blog/457380/oppo-reno-14-review.html"
        }
      ]
    }
  ],
  [
    "oppo-reno14-f",
    {
      "summary": "Un milieu de gamme de 2025 équilibré dont l’endurance est plus attractive que les fonctions photo avancées.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechNave trouve le capteur principal compétent en bonne lumière avec des couleurs vives et des contrastes bien gérés. Il n’a pas le téléobjectif du Reno 14 classique."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s arrière permet des clips détaillés, la façade se limite à la Full HD à 30 i/s. TechNave précise que l’ultra grand-angle ne filme pas."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure plus de 18 h selon son protocole ; TechNave confirme une journée confortable avec 6 000 mAh, davantage en usage léger."
        }
      ],
      "advice": "L’OPPO Reno 14 F est un appareil endurant de tous les jours. Pour les portraits éloignés et le tournage plus flexible, l’OPPO Reno 14 classique est mieux équipé.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/659355-test-labo-du-oppo-reno14-f-5g-un-milieu-de-gamme-presque-parfait/"
        },
        {
          "name": "TechNave",
          "url": "https://technave.com/gadget/OPPO-Reno14-F-review-Beautiful-phone-but-minimal-upgrades-43569.html"
        }
      ]
    }
  ],
  [
    "oppo-reno14-fs-5g",
    {
      "summary": "Un milieu de gamme équilibré de 2025 avec un écran agréable et une endurance appréciable, moins spécialisé dans le zoom que le Reno 14 classique.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac relève une bonne qualité optique des modules principaux. Le FS convient aux photos du quotidien, mais ne propose pas le téléobjectif du Reno 14."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture arrière 4K à 30 i/s ou Full HD à 60 i/s est utile pour des souvenirs et des contenus simples. Les créateurs qui filment souvent apprécieront de comparer les modes plus avancés."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac obtient plus de 17 h selon son test, un résultat favorable. La durée sur un appareil reconditionné dépendra de l’état de sa batterie."
        }
      ],
      "advice": "L’OPPO Reno 14 FS 5G est adapté à la photo courante et aux longs déplacements. Pour davantage de cadrages et des vidéos plus ambitieuses, comparez-le à l’OPPO Reno 14 classique.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/664716-test-labo-du-oppo-reno14-fs-5g-un-milieu-de-gamme-tres-performant/"
        },
        {
          "name": "Journal du Geek",
          "url": "https://www.journaldugeek.com/test/test-oppo-reno14-fs-5g-quelles-evolutions-si-tot-apres-son-predecesseur/"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-reno/reno14-fs-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno15",
    {
      "summary": "Un milieu de gamme équilibré de 2026 qui associe autonomie et véritable zoom, à comparer au Reno 16 avant de payer plus.",
      "sections": [
        {
          "label": "Photo",
          "text": "Hardware Upgrade confirme le téléobjectif optique 3,5x, utile pour les portraits et les sujets distants. L’ultra grand-angle de 8 MP est moins précis, principalement sur les bords."
        },
        {
          "label": "Capture vidéo",
          "text": "L’essai Hardware Upgrade apprécie les séquences 4K stabilisées avec la caméra frontale, jusqu’à 60 i/s, pratiques pour les vlogs. Le zoom optique offre aussi davantage de cadrages en photo."
        },
        {
          "label": "Autonomie",
          "text": "La version européenne décrite par Hardware Upgrade dispose de 6 500 mAh et de la charge 80 W. 91mobiles mesure plus de 17 h dans PCMark sur le modèle de même capacité."
        }
      ],
      "advice": "L’OPPO Reno 15 est à considérer pour une bonne endurance et du zoom sans viser les appareils photo les plus chers. L’OPPO Reno 16 améliore surtout le grand-angle.",
      "sources": [
        {
          "name": "91mobiles",
          "url": "https://www.91mobiles.com/reviews/oppo-reno-15-review/"
        },
        {
          "name": "Hardware Upgrade",
          "url": "https://www.hwupgrade.it/news/telefonia/provati-reno15-e-reno15-fs-analisi-completa-della-nuova-fascia-media-di-oppo_149804.html"
        }
      ]
    }
  ],
  [
    "oppo-reno15-f",
    {
      "summary": "Un modèle orienté réseaux sociaux et autonomie, notamment intéressant pour les selfies et la prise de vue courante.",
      "sections": [
        {
          "label": "Photo",
          "text": "Megabites apprécie les détails des visages et les couleurs de peau en lumière favorable. L’équipement ne comporte pas le téléobjectif optique des Reno 15 et Pro."
        },
        {
          "label": "Capture vidéo",
          "text": "Le test philippin obtient des séquences 4K à 30 i/s à l’avant et à l’arrière avec une stabilisation correcte. Chaque variante doit être comparée selon ses modes disponibles."
        },
        {
          "label": "Autonomie",
          "text": "La version internationale testée possède 7 000 mAh, mais le modèle européen est annoncé à 6 500 mAh. Les autonomies mesurées à l’étranger ne sont pas directement transposables."
        }
      ],
      "advice": "L’OPPO Reno 15 F est adapté aux photos de groupe, aux réseaux sociaux et à la navigation. Pour les sujets éloignés, l’OPPO Reno 15 classique a l’avantage du zoom optique.",
      "sources": [
        {
          "name": "Megabites",
          "url": "https://www.megabites.com.ph/review-oppo-reno15-f-5g-refining-a-good-mid-range-phone-to-be-better/"
        },
        {
          "name": "Oppo Belgique",
          "url": "https://www.oppo.com/befr/smartphones/series-reno/reno15-f/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno15-fs",
    {
      "summary": "Le FS est une alternative plus abordable au Reno 15 qui conserve le confort au quotidien et surtout une très bonne endurance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Hardware Upgrade relève que le capteur principal et le grand-angle sont utiles au quotidien. Le macro de 2 MP n’a pas la polyvalence du zoom optique du Reno 15."
        },
        {
          "label": "Capture vidéo",
          "text": "L’essai italien apprécie la caméra frontale avec autofocus et sa vidéo 4K stabilisée électroniquement. Le Reno 15 standard offre davantage de marge avec la 4K à 60 i/s frontale."
        },
        {
          "label": "Autonomie",
          "text": "La batterie européenne de 6 500 mAh dépasse confortablement une journée intense selon Hardware Upgrade. Le FS se distingue dans leur classement et se recharge jusqu’à 80 W."
        }
      ],
      "advice": "Choisissez l’OPPO Reno 15 FS si le prix et la batterie priment sur les portraits au téléobjectif. Pour le jeu et les prises de vue à distance, l’OPPO Reno 15 est plus complet.",
      "sources": [
        {
          "name": "Hardware Upgrade",
          "url": "https://www.hwupgrade.it/news/telefonia/provati-reno15-e-reno15-fs-analisi-completa-della-nuova-fascia-media-di-oppo_149804.html"
        }
      ]
    }
  ],
  [
    "oppo-reno15-pro",
    {
      "summary": "Un modèle compact de milieu de gamme supérieur qui privilégie la polyvalence photo et l’autonomie plutôt que les fonctions haut de gamme exhaustives.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie le capteur principal 200 MP et le zoom optique, mais relève parfois des reflets et un grand-angle moins net sur les bords."
        },
        {
          "label": "Capture vidéo",
          "text": "Le module principal filme en 4K 60 i/s avec une stabilisation jugée efficace par Notebookcheck. Cela en fait un compagnon intéressant pour des clips détaillés au quotidien."
        },
        {
          "label": "Autonomie",
          "text": "La version française est annoncée à 6 200 mAh ; 01net mesure environ 61 minutes pour la charge complète. La variante de Notebookcheck est différente (6 500 mAh), donc son endurance ne peut être transposée directement."
        }
      ],
      "advice": "À retenir pour la compacité, les portraits et les vidéos. Si la recharge sans fil ou les gros jeux comptent davantage, regardez aussi les flagships en promotion.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Polished-looks-powerhouse-battery-a-few-trade-offs-Oppo-Reno15-Pro-5G-review.1259708.0.html"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-reno/reno15-pro/specs/"
        },
        {
          "name": "01net",
          "url": "https://www.01net.com/tests/test-oppo-reno-15-pro-avis.html"
        }
      ]
    }
  ],
  [
    "oppo-reno16",
    {
      "summary": "Un modèle compact et endurant au positionnement tarifaire ambitieux. Son meilleur ultra grand-angle le distingue surtout du Reno 15.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le nouveau module ultra grand-angle de 50 MP et les clichés diurnes détaillés du capteur principal et du zoom 3,5x. Le zoom numérique et l’ultra grand-angle peinent davantage la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K est disponible à l’avant comme à l’arrière, avec une compensation limitée de l’inclinaison de l’horizon qui facilite les plans en déplacement."
        },
        {
          "label": "Autonomie",
          "text": "La batterie européenne de 6 000 mAh obtient 18 h 45 sous PCMark chez Frandroid. En usage courant, deux jours sont possibles selon le test ; recharge complète mesurée en environ une heure."
        }
      ],
      "advice": "L’OPPO Reno 16 est intéressant pour un téléphone maniable avec un vrai zoom et une bonne autonomie. Pour du jeu exigeant ou si l’OPPO Reno 15 coûte bien moins cher, comparez les alternatives.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3182267_test-de-loppo-reno-16-250-euros-de-plus-que-le-reno-15-pour-des-evolutions-minimes"
        }
      ]
    }
  ],
  [
    "oppo-reno16-f",
    {
      "summary": "Un milieu de gamme pensé pour l’usage quotidien, les selfies et l’endurance, plutôt que pour maximiser la puissance de jeu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les deux essais apprécient le nouveau téléobjectif 3,5x stabilisé et les couleurs agréables du capteur principal. Le grand-angle de 8 MP est nettement moins détaillé, surtout en faible lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "YugaTech obtient des plans stables dans le mode Ultra Steady jusqu’en 4K à 30 i/s, mais note une perte de netteté en zoomant dans ce mode. La fiche de la variante exacte doit être vérifiée."
        },
        {
          "label": "Autonomie",
          "text": "Oppo annonce 6 500 mAh et la recharge 45 W en France. L’essai australien de même capacité obtient près de deux jours d’usage courant ; le modèle philippin à 7 000 mAh a des résultats distincts."
        }
      ],
      "advice": "Vérifiez la capacité et la référence exacte du modèle vendu en France. Ce Reno est adapté au quotidien, mais les jeux exigeants justifient un appareil plus puissant.",
      "sources": [
        {
          "name": "YugaTech",
          "url": "https://www.yugatech.com/gadget-reviews/oppo-reno16-f-review/"
        },
        {
          "name": "CyberShack",
          "url": "https://cybershack.com.au/phones/oppo-reno16-f-review/"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-reno/reno16-f/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno16-fs",
    {
      "summary": "Un milieu de gamme qui fait de la photo et de l’endurance ses priorités, au prix d’une puissance modeste pour sa catégorie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck obtient des clichés détaillés et une bonne gestion des contrastes en lumière favorable. Le zoom numérique reste exploitable de jour, mais la qualité décline dans l’obscurité."
        },
        {
          "label": "Capture vidéo",
          "text": "Oppo annonce une capture 4K à 30 i/s sur le modèle FS. Un choix suffisant pour les souvenirs courants ; les mesures disponibles ne permettent pas de le placer au niveau des meilleurs en vidéo de nuit."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 500 mAh tient 23 h 21 en navigation Wi-Fi chez Notebookcheck. La recharge 45 W complète prend moins de deux heures."
        }
      ],
      "advice": "Choisissez-le pour les photos quotidiennes et les déplacements prolongés si son tarif est raisonnable. Pour le jeu intensif, un POCO de série X Pro pourra être plus adapté.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Camera-star-with-performance-issues-Oppo-Reno-16-FS-smartphone-review.1407300.0.html"
        },
        {
          "name": "Oppo UK",
          "url": "https://www.oppo.com/uk/smartphones/series-reno/reno16-fs/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno16-pro",
    {
      "summary": "Un smartphone compact convaincant en photo, mais dont l’endurance et les performances méritent d’être comparées aux meilleurs de sa gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le système 200 MP principal, les portraits et le téléobjectif 3,5x. Les quatre caméras offrent une vraie souplesse de cadrage y compris pour les selfies."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s à l’arrière comme à l’avant, un atout pour les créateurs qui alternent plans face caméra et scènes filmées."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève seulement 8 h 47 dans PCMark en fréquence adaptative et 11 h 55 à 60 Hz. Notebookcheck juge son endurance favorable selon son protocole ; sans les confondre, le premier essai invite à la prudence."
        }
      ],
      "advice": "L’OPPO Reno 16 Pro est à privilégier pour le format maniable et la photo polyvalente. Si l’autonomie passe avant l’image, comparez-le à l’OPPO Reno 16 classique et aux concurrents plus endurants.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3141109_test-oppo-reno-16-pro-3d-ia-fonctions-fun-et-teleobjectif-comptent-parmi-les-atouts-de-ce-smartphone-haut-de-gamme"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Oppo-Reno-16-Pro-review-Compact-premium-smartphone-with-200-MP-camera-and-huge-battery.1382957.0.html"
        }
      ]
    }
  ],
  [
    "poco-f9-pro",
    {
      "summary": "Un smartphone rapide et endurant, qui réserve les meilleures performances graphiques et la partie sonore au F9 Ultra.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck salue le niveau de détail en journée, mais relève des couleurs peu fidèles et une qualité moindre de nuit. Le téléobjectif 2,5x est utile pour cadrer un portrait."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur principal filme en 4K à 60 i/s et la caméra avant en 4K à 30 i/s. La résolution est intéressante, sans garantir la constance des couleurs des meilleurs vidéophones."
        },
        {
          "label": "Autonomie",
          "text": "Le modèle testé embarque 6 330 mAh et a été rechargé de 0 à 100 % en environ 50 minutes. L’endurance est bonne, mais inférieure à celle du F9 Ultra dans le même laboratoire."
        }
      ],
      "advice": "Le POCO F9 Pro est un bon choix pour une utilisation rapide et polyvalente s’il est sensiblement moins cher que le POCO F9 Ultra. Pour la photo naturelle, comparez aussi des modèles spécialisés.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Almost-an-ultra-but-not-quite-Xiaomi-Poco-F9-Pro-review.1448179.0.html"
        }
      ]
    }
  ],
  [
    "poco-f9-ultra",
    {
      "summary": "Un flagship 2026 avant tout destiné aux amateurs de puissance, de grand écran, de son et de très longue autonomie. Le bloc photo n’est pas sa seule raison d’être.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck constate que le capteur principal de 200 MP n’améliore pas tous les clichés face au F8 Ultra. Le zoom optique 5x donne en revanche plus de souplesse à distance."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 8K à 30 i/s ou en 4K à 60 i/s. Smartzone apprécie la mise au point plus stable que sur le F9 Pro et le rendu même à contre-jour. Il reste à comparer aux vidéophones spécialisés pour la nuit."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 8 050 mAh du modèle testé offre une endurance exceptionnelle ; recharge complète mesurée en 53 min. Le jeu soutenu peut toutefois faire sensiblement chauffer l’appareil."
        }
      ],
      "advice": "Très pertinent pour les longs trajets, le jeu et les médias si son gabarit et son prix conviennent. Préférez un photophone dédié si les prises de vue difficiles sont votre priorité.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Poco-F9-Ultra-Review-The-battery-giant-with-high-end-ambitions.1413644.0.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/poco-f9-ultra-review_id8022"
        },
        {
          "name": "Smartzone",
          "url": "https://www.smartzone.de/poco-f9-ultra-test/"
        }
      ]
    }
  ],
  [
    "poco-m8",
    {
      "summary": "Un milieu de gamme fin et abordable aux qualités utiles : écran lumineux, batterie endurante et performances correctes pour les applications ordinaires.",
      "sections": [
        {
          "label": "Photo",
          "text": "YugaTech obtient de bonnes photos et selfies sous un éclairage favorable. Le capteur auxiliaire ne remplace ni ultra grand-angle ni téléobjectif, limitant les cadrages variés."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 30 i/s à l’arrière, le test relève des secousses lorsque l’on filme à main levée. Un appui fixe convient mieux pour les contenus longs."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 520 mAh tient 20 h 40 sous PCMark selon YugaTech ; Notebookcheck juge aussi son autonomie supérieure à la moyenne."
        }
      ],
      "advice": "Le POCO M8 est très pertinent en promotion pour les contenus, messages et déplacements. Le POCO M8 Pro ajoute un vrai grand-angle et une réserve encore supérieure.",
      "sources": [
        {
          "name": "YugaTech",
          "url": "https://www.yugatech.com/gadget-reviews/poco-m8-5g-review/"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Battery-and-display-are-better-but-the-Samsung-Galaxy-A36-remains-our-favorite-Xiaomi-Poco-M8-5G-review.1230385.0.html"
        }
      ]
    }
  ],
  [
    "poco-m8-pro",
    {
      "summary": "Un grand smartphone de milieu de gamme aux solides performances quotidiennes, surtout séduisant par son écran, l’endurance et la recharge rapide.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les tests obtiennent de bonnes images avec le capteur principal en lumière favorable. TechAdvisor relève du bruit en baisse de lumière et un ultra grand-angle de qualité inférieure."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s permet des clips détaillés selon Notebookcheck. La caméra frontale est plus modeste ; pour des vidéos très exigeantes de nuit, comparez un modèle spécialisé."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 500 mAh tient 23 h 30 en navigation Wi-Fi chez Notebookcheck. L’usage modéré peut dépasser deux jours ; la charge annoncée atteint 100 W."
        }
      ],
      "advice": "Une bonne option pour écran, autonomie et usage polyvalent. Si vous privilégiez les photos de nuit ou le zoom, le choix dépendra davantage du bloc caméra que de la taille de batterie.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/This-mid-range-smartphone-often-makes-Samsung-Co-look-old-Xiaomi-Poco-M8-Pro-5G-review.1227137.0.html"
        },
        {
          "name": "Tech Advisor",
          "url": "https://www.techadvisor.com/article/3066025/xiaomi-poco-m8-pro-review.html"
        }
      ]
    }
  ],
  [
    "poco-x8",
    {
      "summary": "Un milieu de gamme 2026 pensé pour rester longtemps hors chargeur, avec un bel écran, mais un équipement photo volontairement simple.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur principal stabilisé convient aux clichés du quotidien ; Notebookcheck observe une nette dégradation quand la lumière baisse. Ce X8 n’a pas d’ultra grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle testé se limite à la Full HD à 30 i/s. En voyage, les séquences courtes et bien éclairées seront plus adaptées que les plans exigeants de nuit ou en mouvement."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 8 340 mAh du modèle testé offre une autonomie très supérieure à de nombreux concurrents de son prix dans le protocole de Notebookcheck."
        }
      ],
      "advice": "Le POCO X8 est à choisir pour l’écran et l’autonomie à prix contenu. Si vous filmez beaucoup en vacances ou jouez en 3D exigeante, regardez plutôt le POCO X8 Pro, le POCO X8 Pro Max ou un concurrent mieux équipé.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Poco-X8-smartphone-review-Probably-the-best-phone-deal-of-2026-for-battery-life-and-display.1426213.0.html"
        }
      ]
    }
  ],
  [
    "poco-x8s",
    {
      "summary": "Le X8s vise un public différent des X8 Pro : il tient mieux en main et mise sur l’endurance et un vrai téléobjectif plutôt que la puissance graphique.",
      "sections": [
        {
          "label": "Photo",
          "text": "Smartzone relève de bons détails de jour et des portraits convaincants grâce au module 2,5x. Le grand-angle de 8 MP perd en netteté sur les bords, surtout la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 30 i/s, le test relève des pompages de mise au point et une stabilisation insuffisante sur le capteur principal en mouvement. Le téléobjectif s’en sort mieux lors de cet essai."
        },
        {
          "label": "Autonomie",
          "text": "Les 6 330 mAh du modèle testé tiennent plus de 24 h sous PCMark à 60 Hz. La recharge complète a pris 46 min avec le chargeur 100 W."
        }
      ],
      "advice": "Choisissez le POCO X8s pour un format compact avec du zoom et de la réserve. Préférez un POCO X8 Pro pour le jeu, ou un modèle vidéo mieux stabilisé si vous filmez souvent en marchant.",
      "sources": [
        {
          "name": "Smartzone",
          "url": "https://www.smartzone.de/poco-x8s-test/"
        }
      ]
    }
  ],
  [
    "realme-12-plus-5g",
    {
      "summary": "Un milieu de gamme de 2024 au design soigné et à la bonne autonomie à neuf, intéressant aujourd’hui surtout si le prix est sensiblement réduit.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le capteur principal en conditions faciles, mais critique les résultats du grand-angle et de nuit. Il ne faut pas attendre le zoom du 12 Pro+."
        },
        {
          "label": "Capture vidéo",
          "text": "Android Central confirme la capture 4K à 30 i/s, sans stabilisation dans ce mode. Pour les prises en mouvement, préférez des modes plus stables et un support si nécessaire."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 13 h 21 sous son protocole 2024, un résultat alors favorable. En seconde main, l’usure de la batterie et la durée de mises à jour restantes comptent davantage."
        }
      ],
      "advice": "À envisager si son tarif est très intéressant et la batterie en bon état. Avec un budget proche, comparez des milieux de gamme plus récents pour les mises à jour.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/2039784_test-realme-12-5g-tout-ce-qui-brille-nest-pas-dor"
        },
        {
          "name": "Android Central",
          "url": "https://www.androidcentral.com/phones/realme-12-plus-5g-review"
        }
      ]
    }
  ],
  [
    "realme-14-5g",
    {
      "summary": "Un milieu de gamme de 2025 pensé pour le jeu accessible et l’endurance, en sacrifiant une partie de la polyvalence photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "01net juge la photo en retrait face aux meilleurs de sa catégorie. Le capteur principal peut convenir aux scènes éclairées, mais aucun zoom optique ou ultra grand-angle ne complète l’équipement."
        },
        {
          "label": "Capture vidéo",
          "text": "Il enregistre en 4K à 30 i/s ; Pinoy Techno Guide relève que la stabilisation vidéo est limitée à 1080p. Privilégiez ce dernier mode si vous filmez en marchant."
        },
        {
          "label": "Autonomie",
          "text": "01net mesure 16 h 55 en usage mixte avec 6 000 mAh ; jusqu’à deux jours avec modération, plutôt une journée en usage gaming régulier. Charge complète mesurée en 1 h 17."
        }
      ],
      "advice": "Bon candidat pour jouer avec un budget raisonnable et limiter les recharges. Si vous privilégiez les photos de voyage et l’ultra grand-angle, regardez un modèle plus polyvalent.",
      "sources": [
        {
          "name": "01net",
          "url": "https://www.01net.com/tests/test-realme-14-smartphone.html"
        },
        {
          "name": "Pinoy Techno Guide",
          "url": "https://www.pinoytechnoguide.com/reviews/realme-14-5g"
        }
      ]
    }
  ],
  [
    "realme-16-5g",
    {
      "summary": "Un appareil relativement compact dont la principale promesse est l’endurance ; le bloc photo reste plus simple que celui du 16 Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac relève des clichés parfois très réussis, avec des couleurs inégales. Sans téléobjectif ni ultra grand-angle, la souplesse de cadrage reste limitée ; les selfies sont une priorité de conception."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche française annonce des séquences Full HD, y compris un mode cinéma stabilisé à 30 i/s. Pas de 4K indiquée : privilégiez les clips ordinaires."
        },
        {
          "label": "Autonomie",
          "text": "L’analyse du Labo Fnac confirme la très bonne autonomie. La batterie annoncée en France est de 6 550 mAh ; ne pas lui attribuer la capacité des autres marchés."
        }
      ],
      "advice": "Une proposition pertinente pour les utilisateurs qui apprécient la simplicité et veulent moins recharger. Pour des souvenirs plus ambitieux, comparez un modèle avec ultra grand-angle et 4K.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/681538-test-labo-du-realme-16-5g-un-smartphone-ambitieux-dote-dune-formidable-autonomie/"
        },
        {
          "name": "Realme France",
          "url": "https://www.realme.com/fr/realme-16-5g/specs"
        }
      ]
    }
  ],
  [
    "realme-16-pro-5g",
    {
      "summary": "Un milieu de gamme 2026 convaincant pour la photo principale, l’écran et les journées loin d’une prise, moins spécialisé dans le jeu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie la polyvalence du capteur principal 200 MP, notamment les cadrages recadrés dans le capteur. Il ne faut toutefois pas attendre la souplesse d’un téléobjectif optique dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K HDR à 30 i/s selon Frandroid avec cadrage variable. La définition est adaptée à des souvenirs détaillés, mais les 60 i/s en 4K des modèles plus ambitieux manquent."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 500 mAh autorise deux jours d’usage courant selon Frandroid ; le Labo Fnac mesure près de 22 h selon son protocole. La recharge 45 W est plus modeste."
        }
      ],
      "advice": "Le realme 16 Pro 5G est très intéressant si vous privilégiez la batterie, les photos et l’écran. Pour les longues focales ou davantage de puissance, comparez-le au realme 16 Pro+ 5G.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2983241_test-realme-16-pro-endurant-et-bourre-de-fonctions-originales-ce-smartphone-de-milieu-de-gamme-a-de-quoi-convaincre"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/679694-test-labo-du-realme-16-pro-5g-une-autonomie-remarquable-pour-un-smartphone-abordable/?origin=fa_labofnac_voirletest"
        }
      ]
    }
  ],
  [
    "realme-16-pro-plus-5g",
    {
      "summary": "Un milieu de gamme supérieur très endurant et doté d’un vrai téléobjectif, plus polyvalent que le 16 Pro standard.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le capteur principal et le zoom 3,5x même lorsque la lumière baisse. L’ultra grand-angle nocturne et les grossissements au-delà de 7x montrent les limites du système."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K jusqu’à 60 i/s à l’arrière comme à l’avant apporte de la souplesse pour filmer un voyage ou des contenus face caméra. Les très hauts zooms restent à réserver aux bonnes conditions."
        },
        {
          "label": "Autonomie",
          "text": "Avec ses 7 000 mAh, il fait partie des appareils particulièrement endurants testés par Frandroid en 2026 ; Les Numériques confirme la bonne autonomie."
        }
      ],
      "advice": "Très pertinent si l’on cherche un grand écran, de la réserve et de bons portraits sans payer un flagship. Si le jeu exigeant est prioritaire, comparez un modèle à puce plus puissante.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/3027871_test-realme-16-pro-plus"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-16-pro-p77981/test.html"
        }
      ]
    }
  ],
  [
    "redmi-15-5g",
    {
      "summary": "Un grand écran et une batterie particulièrement endurante pour le segment abordable de 2025. Les performances sont calibrées pour les usages simples.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge les résultats photo honorables pour le prix. Le seul véritable capteur arrière limite les cadrages et la qualité de nuit par rapport aux modèles mieux équipés."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture Full HD à 30 i/s permet les souvenirs du quotidien, mais le Redmi ne vise pas le tournage de vidéos complexes ou la stabilisation haut de gamme."
        },
        {
          "label": "Autonomie",
          "text": "Avec 7 000 mAh, Frandroid observe jusqu’à deux jours en usage courant et Notebookcheck confirme la grande endurance. La recharge 33 W prend du temps pour cette capacité."
        }
      ],
      "advice": "À privilégier si le grand écran et l’autonomie comptent plus que la photo et la puissance. En reconditionné, vérifiez la capacité résiduelle de la batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2816537_test-du-xiaomi-redmi-15-la-meilleure-autonmie-pour-200-euros"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Redmi-15-5G-smartphone-review-A-hot-candidate-for-the-runtime-throne.1144382.0.html"
        }
      ]
    }
  ],
  [
    "redmi-15c-5g",
    {
      "summary": "Une entrée de gamme 5G adaptée à la messagerie et au multimédia simple, dont les points forts sont l’autonomie et le prix plutôt que les détails photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie les couleurs du capteur principal mais relève une netteté inégale. Il n’est pas destiné aux gros plans lointains ni aux souvenirs exigeants en faible lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle 5G filme en Full HD à 30 i/s. Notebookcheck note que l’exposition et la mise au point réagissent lentement aux changements de scène."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 000 mAh tient 18 h 35 en Wi-Fi dans le test de Notebookcheck. Une bonne marge pour les usages légers."
        }
      ],
      "advice": "Un choix économique pour communiquer et naviguer sans recharger trop souvent. Si la capture des enfants en mouvement compte, regardez un appareil mieux équipé.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Up-to-speed-with-5G-Xiaomi-Redmi-15C-5G-keeps-the-classic-headphone-jack.1126350.0.html"
        }
      ]
    }
  ],
  [
    "redmi-17-5g",
    {
      "summary": "Un grand smartphone économique dont la batterie est le principal argument, avec des compromis perceptibles sur la fluidité et la photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur unique de 50 MP donne des souvenirs acceptables sous un bon éclairage. Notebookcheck note des hautes lumières écrêtées, des détails perdus et de faibles résultats dans l’obscurité."
        },
        {
          "label": "Capture vidéo",
          "text": "Les clips se limitent à 1080p à 30 i/s et peuvent manquer de lumière et de précision. Ce n’est pas un téléphone conçu pour filmer régulièrement en haute qualité."
        },
        {
          "label": "Autonomie",
          "text": "Avec 7 500 mAh, l’exemplaire testé a tenu 25 h 44 en navigation Wi-Fi chez Notebookcheck. La recharge de cette grosse batterie est moins rapide que ne le suggère sa capacité."
        }
      ],
      "advice": "Intéressant pour les appels, les messages et une longue journée sans prise, si le poids et la réactivité modeste ne vous gênent pas. Évitez-le pour la photo de nuit.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Redmi-17-5G-smartphone-review-The-affordable-mobile-phone-with-a-monster-battery.1436146.0.html"
        }
      ]
    }
  ],
  [
    "redmi-17c-5g",
    {
      "summary": "Un téléphone d’entrée de gamme 2026 adapté aux tâches ordinaires et aux petits budgets, mais nettement moins séduisant pour les prises de vue.",
      "sections": [
        {
          "label": "Photo",
          "text": "Gadgets 360 relève des couleurs tirant vers le vert, des ombres peu lisibles et du bruit marqué dès que la lumière baisse. Les selfies de jour sont plus convenables."
        },
        {
          "label": "Capture vidéo",
          "text": "Le test indien constate des clips Full HD à 30 i/s très sensibles aux mouvements de la main. Le détail baisse encore en faible lumière."
        },
        {
          "label": "Autonomie",
          "text": "Le modèle indien à 6 000 mAh, capacité aussi annoncée en France, a dépassé 27 heures sous PCMark dans cet essai. La durée réelle et la recharge peuvent varier selon les appareils."
        }
      ],
      "advice": "À retenir pour communiquer, naviguer et regarder des contenus avec une bonne réserve. Si les photos des enfants ou les vidéos de vacances sont importantes, prévoyez un budget supérieur.",
      "sources": [
        {
          "name": "Gadgets 360",
          "url": "https://www.gadgets360.com/mobiles/reviews/xiaomi-redmi-17c-review-12293325"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-17c-5g/specs/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip7-fe",
    {
      "summary": "Un clapet plus accessible que le Flip7 standard, proche du Flip6 sur plusieurs points, avec des compromis sur l’équipement et les performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les Numériques apprécie les photos détaillées de jour et les couleurs fidèles. Le bruit augmente la nuit ; le double module extérieur est préférable à la caméra interne pour les selfies."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 60 i/s à l’arrière et à 30 i/s sur le capteur interne. Pour les plans en mouvement, utilisez plutôt le module principal doté de stabilisation optique."
        },
        {
          "label": "Autonomie",
          "text": "Les Numériques observe une amélioration de l’autonomie sur le Flip6 malgré des batteries de même capacité, 4 000 mAh. Les grands smartphones classiques restent mieux adaptés aux journées très intenses."
        }
      ],
      "advice": "Choisissez le Galaxy Z Flip7 FE si le format pliable prime sur le rapport caractéristiques-prix. Comparez son prix au Galaxy Z Flip6 et aux Motorola Razr avant l’achat.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-7-fe-p76855/test.html"
        },
        {
          "name": "Alza",
          "url": "https://m.alza.de/samsung-galaxy-z-flip7-fe-test"
        }
      ]
    }
  ],
  [
    "sony-xperia-1-vii",
    {
      "summary": "Un haut de gamme 2025 destiné surtout aux passionnés de contrôle manuel, moins convaincant si l’on veut une photo automatique toujours réussie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid déplore des résultats automatiques inconstants, notamment en basse lumière et au téléobjectif, malgré la richesse des réglages manuels. Les utilisateurs avertis pourront davantage exploiter son matériel."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 120 i/s et les outils manuels offrent un vrai intérêt créatif. Frandroid relève toutefois une chauffe importante en montage vidéo ou jeu soutenu et une interface exigeante."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 000 mAh permettent une journée complète avec de la marge dans l’essai de Frandroid, jusqu’à deux jours en usage modéré. Cette mesure concerne un appareil neuf de 2025."
        }
      ],
      "advice": "À retenir pour un photographe qui aime intervenir sur les réglages. Pour filmer ou photographier immédiatement sans ajustements, comparez plutôt les iPhone Pro ou Galaxy équivalents.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/sony/2828237_test-sony-xperia-1-vii"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/sony-xperia-1-vii-p76622/test.html"
        }
      ]
    }
  ],
  [
    "sony-xperia-1-viii",
    {
      "summary": "Un flagship pensé pour les amateurs de photo naturelle et de réglages créatifs, avec des compromis en autonomie et une expérience différente des smartphones très automatisés.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie la philosophie de rendu naturel et l’évolution du téléobjectif. Ce Sony convient particulièrement à ceux qui veulent maîtriser leur image au lieu de privilégier le traitement algorithmique."
        },
        {
          "label": "Capture vidéo",
          "text": "Les trois caméras arrière filment en 4K HDR jusqu’à 120 i/s. Frandroid apprécie la stabilisation en marchant, mais elle se désactive à cette cadence et les changements d’objectif présentent de légères saccades."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 000 mAh offrent 13 h 37 au test PCMark de Frandroid. En usage courant, une journée est possible ; une utilisation photo ou vidéo intensive peut nécessiter un appoint."
        }
      ],
      "advice": "À choisir pour le contrôle créatif, le rendu naturel et les cadences élevées. Pour filmer sans réglage ou gagner plusieurs heures d’autonomie, comparez les concurrents premium.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/sony/3161579_test-du-sony-xperia-1-viii-le-roi-de-la-photo-a-lancienne-est-de-retour-et-il-bouscule-enfin-ses-codes"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/sony-xperia-1-viii-p78262/test.html"
        }
      ]
    }
  ],
  [
    "sony-xperia-10-vii",
    {
      "summary": "Un compact de 2025 qui conserve les atouts Sony, prise casque et extension microSD, avec une endurance agréable pour sa taille.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les Numériques apprécie les portraits et les selfies plutôt détaillés, mais relève l’impact du traitement nocturne sur le piqué. Le zoom ne remplace pas un téléobjectif dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 30 i/s stabilisée optiquement avec le capteur principal, tandis que la caméra frontale se limite à la Full HD à 30 i/s sans stabilisation."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 000 mAh offrent une bonne autonomie selon Les Numériques et Notebookcheck, qui apprécie particulièrement le résultat pour un compact. En occasion, vérifiez l’usure réelle."
        }
      ],
      "advice": "À choisir pour un téléphone maniable avec écouteurs filaires et carte mémoire. Pour la photo automatique nocturne ou le jeu, comparez les concurrents plus spécialisés.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/sony-xperia-10-vii-p77118/test.html"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Small-light-smartphone-changes-identity-Sony-Xperia-10-VII-review.1189984.0.html"
        }
      ]
    }
  ],
  [
    "sony-xperia-10-viii",
    {
      "summary": "Un smartphone compact de milieu de gamme 2026 atypique grâce à sa prise casque et sa carte microSD. Il faut apprécier ces avantages pour justifier son tarif.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck retrouve le système du 10 VII : le capteur principal peut produire des images correctes de nuit avec une pose longue. Le grand-angle perd en netteté sur les bords ; zoom numérique exclusivement."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur principal permet d’enregistrer en Ultra HD à 30 i/s selon Notebookcheck ; la caméra avant reste en HD ou Full HD à 30 i/s. Une configuration adaptée aux clips courants."
        },
        {
          "label": "Autonomie",
          "text": "Notebookcheck mesure 19,8 h en navigation Wi-Fi à luminosité fixée, un bon résultat mais inférieur à celui du Xperia 10 VII dans le même test. Recharge complète en 69 min."
        }
      ],
      "advice": "À considérer pour le format maniable et les fonctions audio/stockage rares, plutôt que pour les meilleures performances ou une autonomie record.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Sony-s-mid-range-lineup-remains-unique-and-is-getting-expensive-Sony-Xperia-10-VIII-Review.1408419.0.html"
        },
        {
          "name": "CHIP",
          "url": "https://www.chip.de/test-kaufberatung/handy-zubehoer/sony-xperia-10-viii-im-test_a7aadfac-77f2-4f96-8193-98d6877d6ab0.html"
        }
      ]
    }
  ],
  [
    "asus-rog-phone-8",
    {
      "summary": "Un flagship gaming de 2024 de conception plus classique que ses prédécesseurs, offrant puissance, endurance et une partie photo utilisable.",
      "sections": [
        {
          "label": "Photo",
          "text": "Android Authority estime son bloc photo plus convaincant que celui de nombreux téléphones gaming, sans égaler pour autant les meilleurs photophones de son prix à sa sortie."
        },
        {
          "label": "Capture vidéo",
          "text": "La stabilisation de type gimbal donne des clips 4K stables en mode adaptatif selon Android Authority. Le mode Hypersteady est limité à la Full HD."
        },
        {
          "label": "Autonomie",
          "text": "Avec 5 500 mAh, Android Authority mesure environ 23 h de lecture vidéo 4K ou au moins 3 h de jeu très exigeant. Charge complète 65 W en 51 min lors du test."
        }
      ],
      "advice": "À privilégier si le gaming est votre activité principale. Si vous privilégiez les photos et vidéos dans toutes les conditions, comparez les haut de gamme photo de même génération.",
      "sources": [
        {
          "name": "Android Authority",
          "url": "https://www.androidauthority.com/asus-rog-phone-8-review-3399464/"
        },
        {
          "name": "TechRadar",
          "url": "https://www.techradar.com/phones/asus-phones/asus-rog-phone-8-review"
        }
      ]
    }
  ],
  [
    "asus-rog-phone-9",
    {
      "summary": "Un smartphone gaming haut de gamme lancé fin 2024, qui privilégie la performance soutenue, les réglages de jeu et l’autonomie plutôt que les meilleurs capteurs photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "CGMagazine apprécie le nouveau capteur principal en faible lumière et la réactivité de la mise au point. Le vrai téléobjectif du ROG Phone 8 a disparu sur le 9 standard, remplacé par un macro ; il est réservé au 9 Pro."
        },
        {
          "label": "Capture vidéo",
          "text": "CGMagazine relève une amélioration de la stabilisation à haute définition et la 8K à 30 i/s, en progrès sur le 8. Il distingue les fonctions de capture des parties du tournage avec les caméras."
        },
        {
          "label": "Autonomie",
          "text": "Avec 5 800 mAh, CGMagazine a terminé des journées de travail avec environ la moitié de charge en réserve ; Gizmodo apprécie aussi la durée même en jouant régulièrement."
        }
      ],
      "advice": "Recommandé si le gaming et l’endurance sont en tête de liste. Pour les portraits avec zoom optique et les vidéos nocturnes, regardez plutôt des flagships photo.",
      "sources": [
        {
          "name": "CGMagazine",
          "url": "https://www.cgmagonline.com/review/hardware/rog-phone-9-smartphone-review/"
        },
        {
          "name": "Gizmodo",
          "url": "https://gizmodo.com/asus-rog-phone-9-review-2000526406"
        }
      ]
    }
  ],
  [
    "asus-rog-phone-9-pro",
    {
      "summary": "Un modèle gaming lancé fin 2024 qui privilégie la puissance, les contrôles de jeu et une réserve d’énergie conséquente. Il n’est pas destiné en premier lieu aux passionnés de photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge la qualité photo comparable à celle de modèles de milieu de gamme, malgré la présence d’un téléobjectif. Le bloc photo n’est pas à la hauteur des meilleurs photophones au même prix."
        },
        {
          "label": "Capture vidéo",
          "text": "Asus annonce la 8K à 30 i/s et la 4K à 60 i/s sur le capteur principal. La haute définition est intéressante, mais ne garantit pas une supériorité sur les vidéophones spécialisés."
        },
        {
          "label": "Autonomie",
          "text": "Sa batterie de 5 800 mAh offre une bonne endurance dans les tests de Frandroid et Les Numériques. Le jeu soutenu et les réglages de puissance restent déterminants."
        }
      ],
      "advice": "À choisir si vous souhaitez jouer longtemps avec des contrôles dédiés. Si les portraits et la vidéo priment, comparez un flagship spécialisé de la même année.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/asus/2400930_test-du-asus-rog-phone-9-pro-lalliance-de-la-puissance-et-du-fun"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/asus-rog-phone-9-pro-p75905/test.html"
        },
        {
          "name": "Asus France",
          "url": "https://rog.asus.com/fr/phones/rog-phone-9-pro/spec/"
        }
      ]
    }
  ],
  [
    "asus-zenfone-12-ultra",
    {
      "summary": "Un flagship de 2025 puissant et endurant, qui privilégie la fluidité et le multimédia sans prétendre surpasser tous les spécialistes photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge la partie photo encore perfectible face aux autres flagships, malgré la bonne polyvalence matérielle. Les écarts de traitement se voient surtout dans les situations délicates."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid obtient de bonnes séquences 4K à 60 i/s même si la précision varie. Le suivi automatique aide à garder le sujet cadré ; l’effet flou du mode portrait vidéo est parfois imparfait."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid situe la batterie de 5 500 mAh dans la moyenne supérieure : 14 % consommés en 2 h 30 de streaming et 13 % en 30 min de Genshin Impact dans ses conditions d’essai."
        }
      ],
      "advice": "Pertinent pour les usages exigeants et le grand écran. Si la vidéo ou les photos nocturnes passent avant la puissance, comparez les flagships spécialisés de la même année.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/asus/2494208_test-de-lasus-zenfone-12-ultra-un-smartphone-brillant-mais-qui-doit-encore-sameliorer-en-photo"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Fast-smartphone-with-plenty-of-AI-power-Asus-Zenfone-12-Ultra-review.998630.0.html"
        }
      ]
    }
  ],
  [
    "honor-400-pro",
    {
      "summary": "Un smartphone haut de gamme abordable de 2025 qui associe performances, portraits et autonomie, avec un grand-angle moins convaincant.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechAdvisor apprécie les portraits Harcourt et le téléobjectif. L’ultra grand-angle et la caméra avant sont les éléments moins impressionnants du bloc photo."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s sur le capteur principal et le zoom est un avantage face au Honor 400 standard ; les caméras avant et ultra grand-angle sont limitées à 30 i/s en 4K."
        },
        {
          "label": "Autonomie",
          "text": "TechAdvisor constate une bonne endurance sur son modèle européen de 5 300 mAh ; ne pas lui attribuer les batteries plus grosses de certaines variantes étrangères."
        }
      ],
      "advice": "À envisager pour le portrait, la vidéo quotidienne et la puissance si le tarif est intéressant. Pour les paysages ultra grand-angle, comparez les autres flagships.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.biz/Test-du-Honor-400-Pro-presque-en-tete-du-peloton.1049321.0.html"
        },
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/2789778/honor-400-pro-review.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-50",
    {
      "summary": "Un milieu de gamme supérieur de 2024 au design soigné et à l’équipement polyvalent, avec une endurance moins convaincante que certains concurrents.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac apprécie la qualité des images dans sa catégorie. Notebookcheck confirme un appareil complet, dont le téléobjectif donne davantage de souplesse que sur les modèles sans zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck indique la 4K à 30 i/s sur le capteur principal. Adaptée aux séquences détaillées du quotidien, elle ne permet pas la fluidité de la 4K à 60 i/s."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh offre une autonomie jugée simplement correcte par le Labo Fnac. Recharge filaire 68 W et sans fil 15 W selon Notebookcheck."
        }
      ],
      "advice": "Le Motorola Edge 50 se distingue par l’écran, la finition et les photos du quotidien. Pour l’endurance, le Motorola Edge 60 Pro et le Motorola Edge 70 Max plus récents méritent comparaison.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/638970-test-labo-du-motorola-edge-50-une-claque-sur-le-milieu-de-gamme/"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Edge-50-smartphone-review-When-luxury-features-meet-a-mid-range-price.903364.0.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-50-fusion",
    {
      "summary": "Un milieu de gamme de 2024 séduisant par son écran et ses fonctions du quotidien, moins par son endurance effective.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid trouve les clichés et selfies agréables, même si les teintes ne sont pas toujours naturelles. Le capteur principal convient surtout aux photos usuelles."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s permet des clips détaillés. Il ne dispose pas de téléobjectif dédié : pour les prises de vue lointaines, comparez un appareil mieux équipé."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 10 h 33 dans son test SmartViser et juge l’endurance décevante malgré 5 000 mAh. Attendez-vous à des recharges quotidiennes en usage actif."
        }
      ],
      "advice": "À considérer à bon prix pour l’écran et les photos simples. Si vous êtes loin d’une prise toute la journée, regardez plutôt un modèle plus endurant.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2386040_test-du-motorola-edge-50-fusion-larchetype-du-bon-milieu-de-gamme"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-edge-50-fusion-p74852/test.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-50-neo",
    {
      "summary": "Un compact de 2024 doté d’un téléobjectif et d’une recharge rapide, séduisant pour ceux qui n’aiment pas les grands téléphones.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les images plutôt précises et plaisantes en journée. Les photos de nuit restent en retrait face aux concurrents spécialisés, malgré un vrai équipement polyvalent."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s est disponible. La cadence est moins flexible que sur les flagships en 4K 60 i/s et le choix de ce modèle repose davantage sur sa compacité."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 4 310 mAh offre une endurance jugée moyenne par Frandroid. En revanche la charge 68 W facilite les petits appoints."
        }
      ],
      "advice": "Le Motorola Edge 50 Neo est à envisager pour le format compact et le zoom ; comparez-le au Motorola Edge 60 Neo pour la batterie. En occasion, vérifiez l’usure réelle.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2345366_test-motorola-edge-50-neo-un-seduisant-milieu-de-gamme-plutot-moyen"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-edge-50-neo-p75468/test.html"
        }
      ]
    }
  ],
  [
    "motorola-edge-60-pro",
    {
      "summary": "Un milieu de gamme supérieur de 2025 qui associe une excellente autonomie à un bloc photo complet, mais dont la vidéo en déplacement mérite prudence.",
      "sections": [
        {
          "label": "Photo",
          "text": "PhoneArena apprécie le zoom 3x et le traitement des contrastes. Le grand-angle 50 MP conserve moins de détail que ne le suggère sa définition."
        },
        {
          "label": "Capture vidéo",
          "text": "PhoneArena juge la vidéo correcte lorsqu’on reste immobile avec le capteur principal et le téléobjectif, mais relève une stabilisation faible dès qu’on se déplace."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 000 mAh obtient d’excellents résultats dans les mesures PhoneArena ; Notebookcheck confirme la grande endurance. Une bonne raison de considérer ce modèle."
        }
      ],
      "advice": "À choisir pour la batterie et les photos polyvalentes, plutôt que pour filmer constamment à main levée. Pour ce dernier usage, comparez des essais vidéo dédiés.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.biz/Test-du-Motorola-Edge-60-Pro-leger-incurve-endurant-au-bon-rapport-qualite-prix.1052318.0.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/motorola-edge-60-pro-review_id7281"
        }
      ]
    }
  ],
  [
    "motorola-moto-g35-5g",
    {
      "summary": "Un appareil abordable de 2024 avec 5G, grand écran et autonomie correcte, mais dont la puce est limitée.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck remarque que les clichés manquent de finesse dans les détails. Le capteur principal reste utilisable de jour pour des souvenirs simples sans grand zoom."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 30 i/s, rare dans son segment à sa sortie. Notebookcheck juge toutefois la mise au point et l’adaptation de la luminosité assez lentes."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh tient 16 h 42 en navigation Wi-Fi chez Notebookcheck. La recharge est modeste à 18 W."
        }
      ],
      "advice": "Le Motorola Moto G35 5G est pertinent à petit prix pour communiquer, naviguer et filmer occasionnellement. Comparez-le au Motorola Moto G56 5G pour plus de fluidité au quotidien.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G35-smartphone-review-Yes-the-processor-is-slow-but-it-s-still-a-fun-device.902643.0.html"
        },
        {
          "name": "Tech Advisor",
          "url": "https://www.techadvisor.com/article/2504324/motorola-moto-g35-5g-review.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g56-5g",
    {
      "summary": "Un smartphone abordable de 2025 qui conjugue robustesse, autonomie et équipement polyvalent pour les tâches quotidiennes.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck obtient des images assez nettes et des couleurs équilibrées de jour, mais moins de détail avec de forts contrastes ou en faible lumière. Le grand-angle sert surtout aux souvenirs."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture arrière Full HD à 60 i/s et avant Full HD à 30 i/s convient aux visios et aux réseaux sociaux. Le laboratoire note que d’autres modèles font mieux en précision et luminosité des séquences."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh obtient 18 h 30 dans le test Wi-Fi de Notebookcheck. La charge peut atteindre 30 W."
        }
      ],
      "advice": "Bon choix pour le quotidien et les balades si son prix est raisonnable. Pour filmer en 4K ou jouer davantage, comparez une gamme supérieure.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Affordable-mid-range-with-solid-selling-points-Motorola-Moto-G56-smartphone-review.1064628.0.html"
        },
        {
          "name": "Amateur Photographer",
          "url": "https://amateurphotographer.com/review/motorola-g56-review/"
        }
      ]
    }
  ],
  [
    "motorola-moto-g75-5g",
    {
      "summary": "Un milieu de gamme de 2024 bien équilibré entre robustesse, écran, performances et appareil photo, avec un équipement inhabituel à ce niveau de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck obtient de bons clichés avec le capteur principal Sony et relève que le grand-angle 8 MP manque de détails. Le bloc caméra convient avant tout aux scènes courantes."
        },
        {
          "label": "Capture vidéo",
          "text": "Les séquences 4K à 30 i/s sont correctement exposées en bonne lumière avec une mise au point rapide selon Notebookcheck."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh obtient une bonne endurance durant les essais et la charge 30 W ou sans fil 15 W apporte davantage de flexibilité au quotidien."
        }
      ],
      "advice": "Choix intéressant si vous privilégiez la solidité, les tâches quotidiennes et les mises à jour. Pour le jeu intensif ou le zoom, comparez les modèles plus spécialisés.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G75-smartphone-review-Fast-waterproof-and-with-long-update-promises.945896.0.html"
        },
        {
          "name": "TechRadar",
          "url": "https://www.techradar.com/pro/motorola-moto-g75-5g-rugged-phone-review"
        }
      ]
    }
  ],
  [
    "motorola-razr-60",
    {
      "summary": "Le Razr 60 de 2025 rend le format clapet plus accessible, avec un bon confort en usage simple mais une endurance modeste.",
      "sections": [
        {
          "label": "Photo",
          "text": "91mobiles relève un bloc photo globalement satisfaisant y compris de nuit pour un pliant de ce segment. Le grand-angle peut décaler les couleurs ; évitez les gros zooms numériques."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck indique la 4K à 30 i/s à l’arrière comme à l’avant. La position entrouverte facilite les plans fixes ; pour les vidéos complexes en mouvement, comparez les modèles premium."
        },
        {
          "label": "Autonomie",
          "text": "91mobiles mesure un peu plus de 9 h sous PCMark avec 4 500 mAh et 46 minutes pour passer de 20 à 100 % ; l’endurance est l’un des compromis du clapet."
        }
      ],
      "advice": "Le Motorola Razr 60 est à choisir pour le format et le plaisir d’utilisation. Pour une grosse journée sans prise, regardez le Motorola Razr 60 Ultra ou un smartphone classique.",
      "sources": [
        {
          "name": "91mobiles",
          "url": "https://www.91mobiles.com/reviews/motorola-razr-60-review/"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Flip-phone-for-design-enthusiasts-and-the-budget-conscious-Motorola-Razr-60-smartphone-review.1036857.0.html"
        }
      ]
    }
  ],
  [
    "motorola-razr-60-ultra",
    {
      "summary": "Un clapet haut de gamme de 2025 qui améliore nettement l’endurance et offre un écran externe pratique, mais abandonne le téléobjectif de son prédécesseur.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le capteur principal en journée comme de nuit, et juge l’ultra grand-angle correct de jour. Le zoom numérique perd beaucoup de précision au-delà de 4x."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Numériques recense la 8K à 30 i/s et la 4K à 120 i/s à l’arrière. La charnière et l’écran externe facilitent les prises de vue créatives et les selfies avec le module principal."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid constate une endurance supérieure au Razr 50 Ultra et aux autres clapets de son essai 2025, grâce aux 4 700 mAh. La recharge passe à 68 W."
        }
      ],
      "advice": "Le Motorola Razr 60 Ultra est à choisir pour le confort pliable et la réserve d’énergie. Si le prix suffit à acheter une nouvelle génération, comparez-le au Motorola Razr 70 Ultra.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/motorola/2605027_test-du-motorola-razr-60-ultra-une-vraie-reponse-a-samsung-mais-des-erreurs-grossieres"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/motorola-razr-60-ultra-p76452/test.html"
        }
      ]
    }
  ],
  [
    "nothing-phone-3a",
    {
      "summary": "Un milieu de gamme de 2025 qui se distingue par son design, une interface agréable et un vrai zoom optique à un tarif contenu.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le système à trois modules et l’intérêt du zoom 2x pour la polyvalence, en particulier face aux concurrents dotés seulement d’un macro. La qualité baisse la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 30 i/s à l’arrière ou Full HD à 30 i/s en façade, il convient aux souvenirs. Les 60 i/s en 4K n’y sont pas disponibles."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge l’autonomie perfectible malgré la batterie de 5 000 mAh. Elle dépend de l’usage, et l’état de la batterie est à vérifier en reconditionné."
        }
      ],
      "advice": "Le Nothing Phone (3a) est un bon choix pour le design Nothing et un zoom à prix modéré. Pour des portraits plus éloignés, regardez le Nothing Phone (3a) Pro.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/nothing/2513299_test-nothing-phone-3a-la-force-tranquille-dun-smartphone-que-rien-neffraie"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/nothing-phone-3a-p76339/test.html"
        }
      ]
    }
  ],
  [
    "nothing-phone-3a-lite",
    {
      "summary": "Un milieu de gamme abordable de 2025 orienté design, écran et simplicité du logiciel, moins polyvalent en photo que le 3a standard.",
      "sections": [
        {
          "label": "Photo",
          "text": "Gadgets 360 trouve les clichés corrects au grand-angle avec des couleurs parfois chaudes ou délavées. Il manque le téléobjectif des 3a et 3a Pro."
        },
        {
          "label": "Capture vidéo",
          "text": "Il peut filmer en 4K à 30 i/s à l’arrière, ce qui convient aux clips détaillés du quotidien sans offrir la cadence des modèles supérieurs."
        },
        {
          "label": "Autonomie",
          "text": "Gadgets 360 mesure 18 h 21 sous PCMark avec 5 000 mAh et 1 h 10 pour une recharge complète avec un chargeur compatible."
        }
      ],
      "advice": "Le Nothing Phone (3a) Lite est à choisir pour l’expérience Nothing à petit prix. Si les portraits et le zoom importent, le Nothing Phone (3a) est plus complet.",
      "sources": [
        {
          "name": "Gadgets 360",
          "url": "https://www.gadgets360.com/mobiles/reviews/nothing-phone-3a-lite-review-9825351"
        },
        {
          "name": "Android Central",
          "url": "https://www.androidcentral.com/phones/nothing-phones/which-nothing-phone-3-model-should-you-buy"
        },
        {
          "name": "Nothing",
          "url": "https://nothing.community/d/45822/4"
        }
      ]
    }
  ],
  [
    "nothing-phone-3a-pro",
    {
      "summary": "Un milieu de gamme de 2025 qui mise sur un téléobjectif périscopique inédit dans cette famille de prix, plus pertinent en photo que le 3a standard.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le capteur principal et la souplesse du zoom périscopique. Le grand-angle reste moins précis et les très faibles lumières font apparaître bruit et perte de détails."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid juge la 4K à 30 i/s stabilisée correcte jusqu’au zoom 3x, mais très bruitée à 8x. Les 60 i/s nécessitent de passer en Full HD."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh est identique à celle du 3a standard ; Frandroid la trouve suffisante pour l’usage quotidien, sans faire de l’autonomie un argument aussi important que la photo. Vérifiez l’état en reconditionné."
        }
      ],
      "advice": "Le Nothing Phone (3a) Pro est à retenir pour les portraits et le zoom à prix contenu, si le bloc photo plus imposant ne vous gêne pas. Sinon, le Nothing Phone (3a) est plus économique.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/nothing/2521355_test-du-nothing-phone-3a-pro-gros-coup-de-pression-sur-les-champions-du-milieu-de-gamme"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/nothing-phone-3a-pro-review_id7037"
        }
      ]
    }
  ],
  [
    "oppo-a5-pro",
    {
      "summary": "Un téléphone économique de 2025 à la construction robuste, différent de la version 5G par sa puce. Priorité aux usages simples.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac juge les photos très correctes pour le segment abordable. Le bloc photo repose sur le capteur principal et un capteur de profondeur plutôt que sur un vrai zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche France annonce la Full HD à 30 i/s. Les séquences simples conviennent à son équipement, sans capture 4K."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure environ neuf heures dans son protocole malgré une batterie annoncée à 5 800 mAh. D’autres usages peuvent donner des durées différentes : ce résultat appelle à la prudence."
        }
      ],
      "advice": "À envisager pour des tâches légères et la robustesse, si la 4G suffit. Si l’autonomie prime sur tout, comparez des modèles testés plus endurants.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/660696-test-labo-du-oppo-a5-pro-une-entree-de-gamme-equilibree/?origin=fa_labofnac_voirletest"
        },
        {
          "name": "ITC",
          "url": "https://itc.ua/en/articles/oppo-a5-pro-smartphone-review-a-budget-novelty-with-unexpected-features/"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a5-pro/specs/"
        }
      ]
    }
  ],
  [
    "oppo-find-n5",
    {
      "summary": "Un pliant façon livre de 2025 particulièrement fin et endurant pour son format, dont la compacité impose des compromis aux caméras.",
      "sections": [
        {
          "label": "Photo",
          "text": "ZDNet apprécie les portraits et le zoom 3x, notamment en pleine lumière. Les petits capteurs montrent davantage leurs limites avec les sujets en intérieur peu éclairé."
        },
        {
          "label": "Capture vidéo",
          "text": "Oppo annonce la capture stabilisée jusqu’en 4K à 60 i/s. Le grand écran est pratique pour le cadrage et le montage, mais pour les scènes sombres comparez des essais vidéo dédiés."
        },
        {
          "label": "Autonomie",
          "text": "ZDNet obtient une journée avec au moins 15 % restants dans son usage courant avec 5 600 mAh. Les charges 80 W filaire et 50 W sans fil sont un atout."
        }
      ],
      "advice": "À considérer si vous recherchez surtout finesse et écran tablette. Comme le modèle a été distribué hors de certains marchés, vérifiez la variante, la compatibilité et le SAV en France.",
      "sources": [
        {
          "name": "ZDNet",
          "url": "https://www.zdnet.fr/guide-achat/test-oppo-find-n5-le-pliable-superfin-et-quasi-parfait-406702.htm"
        },
        {
          "name": "ComputerBase",
          "url": "https://www.computerbase.de/artikel/smartphones/oppo-find-n5-test.92304/"
        },
        {
          "name": "Oppo Global",
          "url": "https://www.oppo.com/en/smartphones/series-find-n/find-n5/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno13",
    {
      "summary": "Un milieu de gamme de 2025 équilibré, avec un design soigné, une bonne endurance et des fonctions photo et vidéo adaptées aux réseaux sociaux.",
      "sections": [
        {
          "label": "Photo",
          "text": "Root Nation apprécie les images détaillées de jour et les selfies naturels avec un champ large. L’ultra grand-angle est moins précis et le traitement de nuit lisse les textures."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture 4K à 60 i/s est proposée à l’avant et à l’arrière avec des modes stabilisés ; un équipement polyvalent pour les clips et les vlogs de son année."
        },
        {
          "label": "Autonomie",
          "text": "Le modèle testé de 5 600 mAh tient une journée chargée selon Root Nation, avec photos, vidéos et réseaux sociaux. La recharge 80 W limite le temps passé près d’une prise."
        }
      ],
      "advice": "L’OPPO Reno 13 est à choisir pour une bonne polyvalence sans atteindre le prix de l’OPPO Reno 13 Pro. Pour le zoom optique et les portraits plus éloignés, l’OPPO Reno 13 Pro est plus adapté.",
      "sources": [
        {
          "name": "Root Nation",
          "url": "https://root-nation.com/fr/gadgets-fr/smartphones-fr/fr-oppo-reno13-5g-review/"
        }
      ]
    }
  ],
  [
    "oppo-reno13-f",
    {
      "summary": "Un milieu de gamme de 2025 orienté confort quotidien, avec une grande batterie et des fonctions photo utiles, moins ambitieux que le Reno 13.",
      "sections": [
        {
          "label": "Photo",
          "text": "YugaTech trouve le capteur principal détaillé pour les sujets immobiles bien éclairés, mais relève du flou lorsque l’on bouge ou que la lumière baisse. Le grand-angle est modeste."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 30 i/s arrière et la Full HD à 30 i/s avant conviennent pour partager des souvenirs. La stabilisation en situations difficiles reste un point à comparer."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 800 mAh tient plus de 17 h sous PCMark chez YugaTech ; la recharge 45 W est plus lente que sur le Reno 13 classique."
        }
      ],
      "advice": "À choisir si l’autonomie et le prix sont prioritaires. Pour la photo plus exigeante ou le jeu soutenu, comparez les versions Reno supérieures.",
      "sources": [
        {
          "name": "EFTM",
          "url": "https://eftm.com/2025/04/review-oppo-reno13-f-5g-a-premium-user-experience-for-under-600-261268"
        },
        {
          "name": "YugaTech",
          "url": "https://www.yugatech.com/gadget-reviews/oppo-reno13-f-5g-review/"
        }
      ]
    }
  ],
  [
    "oppo-reno13-fs-5g",
    {
      "summary": "Un milieu de gamme de 2025 avec beaucoup de stockage selon variante, un appareil photo convaincant, mais une endurance moins impressionnante que certains concurrents.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac trouve les modules photo modernes et détaillés. Le FS n’a pas le téléobjectif des versions plus ambitieuses de la série."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K arrière à 30 i/s est proposée ; les modes de stabilisation annoncés sont en Full HD ou HD jusqu’à 60 i/s. Pratique pour les clips du quotidien."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure 14 h 25, résultat correct mais moins impressionnant que les meilleurs milieux de gamme testés. Sur un modèle d’occasion, vérifiez l’état de batterie."
        }
      ],
      "advice": "L’OPPO Reno 13 FS 5G est un bon choix si le stockage, l’écran et les photos quotidiennes comptent. Comparez-le à l’OPPO Reno 14 FS 5G si vous privilégiez l’autonomie.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/674311-test-labo-du-oppo-reno13-fs-5g-un-milieu-de-gamme-performant-mais-qui-sessoufle-vite/"
        },
        {
          "name": "Jeuxvideo.com",
          "url": "https://www.jeuxvideo.com/high-tech/tests/test-1984238.htm"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-reno/reno13-fs-5g/specs/"
        }
      ]
    }
  ],
  [
    "oppo-reno13-pro",
    {
      "summary": "Un milieu de gamme supérieur de 2025 à l’aise en portraits et en autonomie, avec un équipement vidéo intéressant pour sa catégorie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le téléobjectif 3,5x et les portraits détaillés. Le rendu du capteur principal et du zoom en faible lumière est plus variable."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s offre davantage de souplesse pour les séquences du quotidien que les 4K 30 i/s des téléphones moins chers. Pour les mouvements nocturnes, comparez aux flagships spécialisés."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient 17 h 10 sous PCMark avec 5 800 mAh et estime environ 26 h en streaming Wi-Fi. Ces mesures à neuf sont propres au protocole ; charge 80 W."
        }
      ],
      "advice": "Choisissez-le pour les portraits, vidéos et endurance si son prix en 2026 est raisonnable. En occasion, vérifiez l’usure de batterie.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/2506905_test-oppo-reno-13-pro-des-prestations-et-un-prix-revus-a-la-hausse"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Is-this-the-new-flagship-killer-Oppo-Reno-13-Pro-5G-smartphone-review.1042371.0.html"
        }
      ]
    }
  ],
  [
    "poco-x7",
    {
      "summary": "Un milieu de gamme 2025 polyvalent et à prix contenu, qui propose davantage de confort que l’entrée de gamme sans être un photophone.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le capteur principal en bonne lumière avec des images nettes, mais note des zones claires parfois brûlées et une qualité nettement plus faible de nuit en zoom."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 30 i/s ou Full HD à 60 i/s, le rendu des plans simples est correct. Frandroid juge l’exposition perfectible ; comparez la stabilisation si vous filmez en déplacement."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 110 mAh permettent une journée même intensive selon Notebookcheck et Frandroid souligne une bonne durée d’usage. Recharge 45 W avec un bloc compatible."
        }
      ],
      "advice": "Le POCO X7 est à considérer pour l’écran, la navigation et un peu de jeu. Pour les gros jeux, le POCO X7 Pro est plus puissant ; pour la photo nocturne, comparez un modèle spécialisé.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2472824_test-du-xiaomi-poco-x7-sans-doute-le-meilleur-smartphone-a-moins-de-300-euros"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Poco-X7-smartphone-review-Top-display-and-great-suitability-for-everyday-use-at-a-fair-price.962164.0.html"
        }
      ]
    }
  ],
  [
    "poco-x7-pro",
    {
      "summary": "Un smartphone 2025 destiné surtout aux joueurs à budget contenu, avec une puce particulièrement performante pour son segment, mais pas de photo premium.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le capteur principal satisfaisant de jour et beaucoup moins convaincant de nuit. L’équipement photo est en retrait face aux concurrents spécialisés."
        },
        {
          "label": "Capture vidéo",
          "text": "Xiaomi annonce la 4K à 60 i/s avec stabilisation optique et électronique. C’est utile pour les clips en mouvement, sans faire oublier le rendu photo et les limites en faible lumière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève près de 15 à 16 h en usage classique et 9 à 11 h en intensif sur le modèle de 6 000 mAh. La recharge rapide est un bon complément."
        }
      ],
      "advice": "À privilégier si le gaming et l’écran sont vos premiers critères. Pour immortaliser régulièrement des soirées ou voyages, comparez des modèles plus orientés image.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2482314_test-xiaomi-poco-x7-pro-un-champion-du-gaming-mais-pas-de-la-photographie"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/poco-x7-pro-p76052/test.html"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/poco-x7-pro/specs/"
        }
      ]
    }
  ],
  [
    "realme-12-pro-plus-5g",
    {
      "summary": "Un milieu de gamme de 2024 orienté portraits et zoom, dont le téléobjectif est plus ambitieux que celui de nombreux concurrents de son année.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie la polyvalence du zoom périscopique et juge l’ultra grand-angle de 8 MP acceptable, malgré des détails fins moins lisibles."
        },
        {
          "label": "Capture vidéo",
          "text": "En 4K à 30 i/s, le laboratoire juge la qualité globale bonne, avec des changements de mise au point et de luminosité rapides."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh tient 15 h 19 dans le test Wi-Fi de Notebookcheck. La charge 67 W complète prend environ une heure."
        }
      ],
      "advice": "Intéressant à prix réduit pour les portraits et le zoom. Vérifiez la batterie et les années de mises à jour restantes avant d’acheter un exemplaire reconditionné.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Realme-12-Pro-review-Periscope-zoom-camera-on-a-mid-range-phone.855785.0.html"
        }
      ]
    }
  ],
  [
    "realme-14-pro-5g",
    {
      "summary": "Un milieu de gamme de 2025 à bel écran OLED, endurant et capable de bons clichés usuels, sans la souplesse photo du Pro+.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac juge le rendu photo convaincant pour la catégorie. L’équipement repose sur un capteur principal, sans téléobjectif dédié ni ultra grand-angle de la version Pro+."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche française annonce la 4K à 30 i/s à l’arrière, avec mode stabilisé en Full HD à 60 i/s. Utilisez ce dernier en mouvement."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure environ 18 h selon son protocole. Avec son autonomie à neuf, une utilisation modérée peut s’étendre sur deux jours ; la batterie d’occasion doit être contrôlée."
        }
      ],
      "advice": "Le realme 14 Pro 5G est à envisager pour l’écran et les journées loin d’une prise. Pour les portraits avec zoom optique, le realme 14 Pro+ 5G est plus adapté.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/616455-test-labo-du-realme-14-pro-un-milieu-de-gamme-qui-en-veut/?origin=fa_labofnac_voirletest"
        },
        {
          "name": "Connect",
          "url": "https://www.connect.de/testbericht/realme-14-pro-test-3210155.html"
        },
        {
          "name": "Realme France",
          "url": "https://www.realme.com/fr/realme-14-pro-5g/specs"
        }
      ]
    }
  ],
  [
    "realme-14-pro-plus-5g",
    {
      "summary": "Un milieu de gamme supérieur de 2025 particulièrement polyvalent grâce à son téléobjectif, avec une autonomie convaincante et un grand écran.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie le piqué de jour comme de nuit et les possibilités du zoom périscopique. Les couleurs et retouches peuvent parfois donner un effet artificiel."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture jusqu’en 4K à 30 i/s est disponible à l’avant et à l’arrière selon Les Numériques. Très utile pour des souvenirs variés, sans la fluidité 4K 60 i/s des flagships."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient près de 18 h d’usage classique et environ 15 h intensif lors de son essai avec 6 000 mAh, la charge rapide aide en cas de besoin."
        }
      ],
      "advice": "À privilégier pour les portraits et la photo polyvalente à prix modéré. Pour jouer aux titres les plus gourmands, comparez une puce plus puissante.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/realme/2519471_test-du-realme-14-pro-plus-le-milieu-de-gamme-reussi-que-lon-nattendait-pas"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-14-pro-5g-p76368/test.html"
        }
      ]
    }
  ],
  [
    "realme-14t-5g",
    {
      "summary": "Un milieu de gamme de 2025 qui mise sur le multimédia et la robustesse, avec une bonne réserve de batterie mais des performances modestes.",
      "sections": [
        {
          "label": "Photo",
          "text": "91mobiles apprécie le capteur principal en journée, avec des couleurs vives. La qualité se dégrade en faible lumière et Les Mobiles regrette le manque d’ultra grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "Les Mobiles juge la stabilisation et la mise au point convenables dans les modes Full HD. La définition maximale est 1080p à 60 i/s, pas de 4K."
        },
        {
          "label": "Autonomie",
          "text": "Les 6 000 mAh offrent une bonne endurance dans le test 91mobiles, qui a constaté une baisse de 20 % après deux heures de jeu et vidéo cumulés. La recharge est annoncée à 45 W."
        }
      ],
      "advice": "À choisir si l’autonomie et le confort multimédia priment sur la photo nocturne et le jeu exigeant.",
      "sources": [
        {
          "name": "91mobiles",
          "url": "https://www.91mobiles.com/reviews/realme-14t-review/"
        },
        {
          "name": "LesMobiles",
          "url": "https://www.lesmobiles.com/test/test-du-realme-14t-polyvalence-endurance-et-design-etudie"
        }
      ]
    }
  ],
  [
    "realme-gt-6t",
    {
      "summary": "Un modèle de 2024 qui privilégie les performances, le grand écran et la recharge, avec une partie photo moins convaincante que le GT 6.",
      "sections": [
        {
          "label": "Photo",
          "text": "Gadgets 360 apprécie les détails et la dynamique du capteur principal de jour, mais les couleurs sont parfois accentuées. Le zoom numérique perd en qualité et la nuit lisse les textures."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K est plus détaillée que la Full HD dans cet essai, mais certaines textures scintillent et les ombres présentent du bruit. Les clips nocturnes restent modestes."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 500 mAh tient 24 h 32 en lecture vidéo en boucle chez Gadgets 360 ; charge complète en 38 min. Ce chiffre ne prédit pas une durée identique en jeu."
        }
      ],
      "advice": "Bon choix pour le gaming avec un prix réduit, si la batterie est en bon état. Si l’image prime, choisissez un modèle avec davantage de polyvalence photo.",
      "sources": [
        {
          "name": "Gadgets 360",
          "url": "https://www.gadgets360.com/mobiles/reviews/realme-gt-6t-review-6268252"
        },
        {
          "name": "Charles Tech",
          "url": "https://charlestech.fr/test-realme-gt-6t"
        }
      ]
    }
  ],
  [
    "redmi-a5",
    {
      "summary": "Un smartphone premier prix de 2025 conçu pour les tâches essentielles, avec un grand écran à définition modeste et des performances limitées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le capteur de 32 MP annoncé par Xiaomi et les observations de Comment Ça Marche décrivent un équipement adapté aux instantanés simples, pas aux conditions difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en Full HD à 30 i/s selon Xiaomi. Les appels vidéo et petites séquences sont plus adaptés que la création de contenus exigeants."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure 11 h 11 dans son protocole, une endurance jugée moyenne malgré 5 200 mAh ; ne pas confondre avec l’autonomie annoncée par le fabricant sur un seul usage."
        }
      ],
      "advice": "Pour appeler et envoyer des messages au prix le plus bas. Si vous utilisez beaucoup de médias, de photos ou de jeux, un Redmi Note ou équivalent sera plus adapté.",
      "sources": [
        {
          "name": "Comment Ça Marche",
          "url": "https://www.commentcamarche.net/mobile/telephones/37037-test-du-xiaomi-redmi-a5-4g/"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/659353-test-labo-du-xiaomi-redmi-a5-un-smartphone-a-petit-prix-pour-des-usages-reduits/?origin=fa_labofnac_voirletest"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/support/faq/details/KA-942435/"
        }
      ]
    }
  ],
  [
    "redmi-note-14",
    {
      "summary": "Un appareil abordable de 2025 qui privilégie le grand écran OLED, l’endurance et les usages classiques sans 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "01net juge les photos de jour réussies. Le capteur principal de 108 MP offre un bon cadrage standard, mais ce modèle 4G ne dispose pas d’un véritable ultra grand-angle, contrairement à la version 5G."
        },
        {
          "label": "Capture vidéo",
          "text": "Il enregistre en Full HD jusqu’à 60 i/s sans mode 4K. Suffisant pour les clips simples et les réseaux sociaux, moins pour les vidéos exigeantes."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient 17 à 18 h d’usage classique et 12 à 15 h en intensif lors de son essai à neuf, avec 5 500 mAh."
        }
      ],
      "advice": "Le Redmi Note 14 4G est à choisir si la 4G et les tâches simples vous suffisent. Pour davantage de cadrages photo, comparez le Redmi Note 14 5G et les Redmi Note 14 Pro, en distinguant leurs variantes.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2505261_test-du-redmi-note-14-4g-un-smartphone-pas-cher-equilibre-et-efficace"
        },
        {
          "name": "01net",
          "url": "https://www.01net.com/tests/test-xiaomi-redmi-note-14-avis-smartphone.html"
        }
      ]
    }
  ],
  [
    "redmi-note-14-5g",
    {
      "summary": "Un smartphone abordable de 2025 doté de la 5G, d’un écran AMOLED et d’un capteur principal capable, sans prétentions vidéo élevées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les clichés de 108 MP et les zooms numériques modérés de jour. L’ultra grand-angle de nuit est moins convaincant, et le module macro peu utile."
        },
        {
          "label": "Capture vidéo",
          "text": "La vidéo arrière et avant se limite à la Full HD à 30 i/s selon Les Numériques. Le modèle convient aux petits clips, mais pas aux utilisateurs exigeant la 4K."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 12 h 11 sous PCMark à luminosité fixée et estime environ 18 h de streaming Wi-Fi. La batterie de 5 110 mAh se distingue davantage dans ce dernier usage."
        }
      ],
      "advice": "Le Redmi Note 14 5G offre une expérience équilibrée et la 5G à petit prix. Comparez-le au Redmi Note 14 Pro 5G si la 4K et davantage de polyvalence photo vous importent.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2498838_test-du-xiaomi-redmi-note-14-5g-une-tres-bonne-recette-pour-le-prix-demande"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-14-5g-p76128/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-14-pro",
    {
      "summary": "Un milieu de gamme de 2025 distinct du Pro 5G, doté d’un bel écran et d’un capteur de 200 MP, mais pas de la même puissance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck relève que le modèle se différencie surtout par le capteur principal et la présence d’un grand-angle. La définition élevée n'est pas à elle seule une garantie de qualité comparable à un flagship."
        },
        {
          "label": "Capture vidéo",
          "text": "Xiaomi annonce une capture 1080p jusqu’à 60 i/s, pas de 4K sur la version 4G. Si vous filmez souvent, la variante Pro 5G est mieux équipée."
        },
        {
          "label": "Autonomie",
          "text": "01net mesure 12 h 20 en usage mixte malgré 5 500 mAh, et 1 h 19 de recharge avec un équipement compatible 45 W."
        }
      ],
      "advice": "Le Redmi Note 14 Pro 4G est à considérer si l’écran et les photos du quotidien comptent sans besoin de 5G. Ne surpayez pas cette version 4G par rapport au Redmi Note 14 Pro 5G.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Redmi-Note-14-Pro-LTE-smartphone-review-Is-this-already-a-Pro.966090.0.html"
        },
        {
          "name": "01net",
          "url": "https://www.01net.com/tests/test-redmi-note-14-pro-4g-smartphones-avis.html"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-note-14-pro/specs/"
        }
      ]
    }
  ],
  [
    "redmi-note-14-pro-5g",
    {
      "summary": "Un milieu de gamme de 2025 qui privilégie l’écran et les possibilités du capteur de 200 MP, distinct du modèle 4G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie la photo de jour malgré un lissage parfois perceptible. Les mégapixels ne garantissent pas le rendu des meilleurs capteurs, surtout en conditions difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en 4K à 30 i/s ; les 60 i/s imposent le passage en Full HD selon Frandroid. Un mode double caméra permet de filmer les deux côtés simultanément."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid mesure 13 h 18 sous PCMark à luminosité fixée sur les 5 110 mAh, et estime environ 15 h de streaming. Bonne autonomie courante mais pas record."
        }
      ],
      "advice": "Intéressant si vous cherchez un écran de qualité et un capteur principal polyvalent. Pour l’endurance ou la recharge, comparez les modèles plus récents.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2475256_test-xiaomi-redmi-note-14-pro-5g-ce-smartphone-de-milieu-de-gamme-fait-peau-neuve"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-redmi-note-14-pro-5g-p76129/test.html"
        }
      ]
    }
  ],
  [
    "redmi-note-14-pro-plus-5g",
    {
      "summary": "Un milieu de gamme supérieur de 2025 dont les atouts sont le capteur principal, le confort et surtout la recharge rapide, plutôt qu’une autonomie record.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid obtient des clichés lumineux au rendu assez naturel en 1x, 2x et 4x. Le grand-angle se montre en retrait de jour et de nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche française annonce la 4K à 24 ou 30 i/s et la Full HD jusqu’à 60 i/s. Les 60 i/s en 4K restent l’apanage de modèles plus ambitieux."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid relève presque 18 h en usage classique et moins de 14 h en usage intensif avec 5 110 mAh. La charge 120 W complète réussie en une trentaine de minutes compense en partie."
        }
      ],
      "advice": "Un bon choix si vous voulez éviter les longues attentes près du chargeur : une demi-heure suffit pour refaire le plein avec le chargeur compatible. Si vous passez régulièrement plus d’une journée sans pouvoir recharger, choisissez plutôt un smartphone plus endurant.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/test/2477510_test-du-redmi-note-14-pro-5g-le-nouveau-champion-des-smartphones-a-500-euros"
        },
        {
          "name": "DXOMARK",
          "url": "https://www.dxomark.com/xiaomi-redmi-note-14-pro-plus-5g-camera-test/"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-note-14-pro-plus-5g/specs/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a05s",
    {
      "summary": "Un Samsung 4G économique de 2024 qui offre un affichage 90 Hz et une autonomie satisfaisante, mais de modestes performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid relève une qualité photo variable, en particulier de nuit où le mode dédié peut donner un rendu artificiellement lumineux. Les sujets en mouvement restent difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "L’enregistrement atteint 1080p à 60 i/s. Cela rend les clips simples assez fluides, sans les détails ni la stabilisation d’un vidéophone haut de gamme."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge favorable l’autonomie de la batterie de 5 000 mAh. La recharge 25 W nécessite un bloc compatible ; vérifiez l’état en occasion."
        }
      ],
      "advice": "Le Galaxy A05s convient à un budget restreint et à des attentes modestes. Si la photo et la fluidité sont importantes, compare les Galaxy A16 et Galaxy A17 dans leurs variantes exactes.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2022080_test-samsung-galaxy-a05s"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-A05s-review-Bargain-smartphone-with-90-Hz-screen.862088.0.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a06",
    {
      "summary": "Un téléphone économique de 2024 conçu pour les appels, les messages et une utilisation simple plutôt que pour les applications exigeantes.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck trouve la caméra principale suffisante pour les instantanés. Les prises de vue difficiles ne sont pas son point fort, et il n’a pas d’ultra grand-angle dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "Le test recense des clips Full HD à 30 i/s avec une mise au point parfois débordée. Il convient davantage aux sujets immobiles sous une bonne lumière."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh tient 15 h 33 en navigation Wi-Fi chez Notebookcheck. La recharge jusqu’à 25 W prend moins de deux heures."
        }
      ],
      "advice": "À retenir pour un petit budget et un usage basique, pas si la photo, le jeu ou la fluidité constituent vos premiers critères.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Affordable-Galaxy-makes-the-most-of-its-budget-Samsung-Galaxy-A06-smartphone-review.1096613.0.html"
        },
        {
          "name": "Samsung",
          "url": "https://www.samsung.com/levant/smartphones/galaxy-a/galaxy-a06-black-64gb-sm-a065fzkdmea/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a14",
    {
      "summary": "Un modèle de 2023 particulièrement basique, doté d’une prise casque et d’une batterie alors convaincante, qui convient aujourd’hui à un usage léger.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge les images correctes pour le prix de l’époque, sans attendre la polyvalence ou les détails des appareils plus coûteux."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle 4G filme en Full HD, un équipement suffisant pour de courts clips sans prétentions. Ne pas lui attribuer la fiche du A14 5G."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid souligne la bonne endurance de 5 000 mAh grâce à une puce peu gourmande. Ces résultats datent de 2023 ; l’usure de la batterie est déterminante aujourd’hui."
        }
      ],
      "advice": "À envisager seulement à tarif très bas pour les tâches légères. Vérifiez le support logiciel restant et le coût d’un modèle plus récent.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1748739_samsung-galaxy-a14-4g-bon-plan-ou-plan-galere-on-a-teste-ce-smartphone-basique"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-A14-LTE-smartphone-review-Is-this-an-update.735590.0.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a15",
    {
      "summary": "Un Samsung économique de 2024 dont l’écran et l’autonomie constituent de meilleurs arguments que les performances ou la photo de nuit.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge les photos de nuit peu convaincantes et relève plusieurs ratés de jour. Le grand-angle de 5 MP donne un cadrage différent mais peu de détails."
        },
        {
          "label": "Capture vidéo",
          "text": "La caméra filme jusqu’en Full HD à 30 i/s. Ce format est adapté aux souvenirs simples bien éclairés, sans ambition de vidéo 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh est jugée correcte par Frandroid et compatible charge 25 W. Sur un modèle d’occasion, vérifiez l’usure avant achat."
        }
      ],
      "advice": "Intéressant à prix réduit pour les applications légères et l’écran. Un modèle plus récent peut offrir davantage de fluidité et de suivi logiciel.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1988104_test-du-samsung-galaxy-a15-4g-il-muscle-son-jeu-mais-manque-de-biceps-pour-mettre-redmi-au-tapis"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-A15-4G-smartphone-review-A-lot-of-capabilities-for-daily-use-at-a-low-cost.821617.0.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a16",
    {
      "summary": "Un Samsung abordable lancé en 2024 qui attire par son écran OLED et son suivi logiciel, mais reste limité en performance.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck trouve le grand-angle 5 MP pratique pour les clichés d’appoint sans réelle finesse, et les selfies assez nets lorsqu’il y a assez de lumière."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en Full HD à 30 i/s. Vous pouvez choisir le capteur principal ou l’ultra grand-angle avant de lancer une séquence ; pas de capture 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 000 mAh et la recharge 25 W sont adaptées aux usages simples. Le Labo Fnac retient l’autonomie comme un point favorable, mais les performances restent modestes."
        }
      ],
      "advice": "Le Galaxy A16 4G est recommandé pour la messagerie et la lecture si vous n’avez pas besoin de 5G. Comparez au Galaxy A17 4G ou à un Redmi équivalent si vous souhaitez davantage de fluidité.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-A16-4G-Review-OLED-display-smartphone-for-under-180-Euros.1002095.0.html"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/600745-test-labo-du-samsung-galaxy-a16-des-performances-insuffisantes/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-xcover7",
    {
      "summary": "Un téléphone renforcé de 2024 destiné au travail de terrain, plus intéressant pour sa construction et sa batterie amovible que pour la photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck relève une netteté correcte en éclairage contrôlé, mais la perte des détails en très faible lumière est importante. Les selfies sont peu précis."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture Full HD à 30 i/s permet de documenter des situations et partager des clips simples. Pour la 4K ou les scènes de nuit, le XCover7 Pro ou un modèle classique est plus adapté."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 4 050 mAh suffit à une journée moyenne selon Notebookcheck et peut être remplacée facilement par une seconde batterie compatible."
        }
      ],
      "advice": "À choisir pour la robustesse et l’usage professionnel. Pour regarder des films, jouer ou faire des photos, un téléphone classique offre souvent un meilleur équipement à prix égal.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-XCover7-Smartphone-Review-An-economical-rugged-phone-with-a-removable-battery.817077.0.html"
        },
        {
          "name": "PC-WELT",
          "url": "https://www.pcwelt.de/article/2572898/samsung-galaxy-xcover7-testbericht.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-xcover7-pro",
    {
      "summary": "Un smartphone professionnel renforcé de 2025, pensé pour le terrain, les gants et une batterie remplaçable plutôt que le meilleur rapport puissance-prix.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie l’ajout d’un grand-angle, absent sur le XCover7, pour varier les cadrages. Les selfies sont corrects mais les zones sombres perdent du détail."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle Pro peut filmer en 4K à 30 i/s. Pratique pour documenter un chantier ou un déplacement, sans viser la qualité des Galaxy S haut de gamme."
        },
        {
          "label": "Autonomie",
          "text": "La batterie amovible de 4 350 mAh offre un avantage particulier sur le terrain : une seconde batterie compatible peut prolonger l’utilisation. TechRadar aurait néanmoins souhaité une meilleure endurance par charge."
        }
      ],
      "advice": "À retenir pour le travail en extérieur et la réparabilité de la batterie. Pour la photo, le jeu et les médias, un modèle classique à tarif comparable reste souvent plus adapté.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/The-all-round-improved-outdoor-phone-with-a-removable-battery-Samsung-Galaxy-XCover7-Pro-review.1031126.0.html"
        },
        {
          "name": "TechRadar",
          "url": "https://www.techradar.com/pro/samsung-galaxy-xcover7-pro-rugged-phone-review"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip4",
    {
      "summary": "Un clapet 2022 qui avait corrigé une partie des défauts du Flip3, mais dont l’autonomie reste modeste face aux modèles plus récents.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les portraits, les couleurs flatteuses et le mode nuit. Le grand-angle nocturne et l’absence de téléobjectif limitent la polyvalence."
        },
        {
          "label": "Capture vidéo",
          "text": "Possibilité de filmer en 4K à 60 i/s avec le capteur principal, et de se cadrer avec l’écran externe à 30 i/s selon l’essai Frandroid."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient environ 11 h lors de son essai de 2022, en progrès sur le Flip3 mais dans la moyenne basse. La batterie d’un appareil d’occasion peut être plus faible."
        }
      ],
      "advice": "Le format est attachant, mais à choisir seulement à prix réduit et après vérification de la batterie, de l’écran pliable et de la charnière.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1435649_test-samsung-galaxy-z-flip-4"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-4-p69661/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip5",
    {
      "summary": "Un clapet haut de gamme 2023 dont l’écran externe amélioré est le principal intérêt, avec des compromis en photo et autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les images colorées et les portraits réussis. L’ultra grand-angle perd des détails, particulièrement la nuit, et l’absence de téléobjectif limite les cadrages lointains."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur principal filme en 4K à 60 i/s. Utilisez l’écran externe pour cadrer vos selfies avec la meilleure caméra, ou posez le téléphone entrouvert pour des plans fixes."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge les 3 700 mAh un peu justes après une journée relativement active. La batterie d’un exemplaire de 2023 peut avoir perdu de la capacité."
        }
      ],
      "advice": "Le Galaxy Z Flip5 est à considérer uniquement si vous appréciez vraiment le clapet et si son prix est intéressant. Comparez-le au Galaxy Z Flip6 pour l’autonomie et le capteur principal.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1758157_test-samsung-galaxy-z-flip-5"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-5-p73382/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-flip6",
    {
      "summary": "Un clapet haut de gamme de 2024 qui améliore nettement le capteur principal et l’autonomie face aux Flip précédents sans abolir les compromis du format.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie la dynamique et le capteur principal 50 MP issu des S24, avec zoom numérique exploitable de jour. Les couleurs peuvent être saturées et les photos très sombres peu naturelles."
        },
        {
          "label": "Capture vidéo",
          "text": "La 4K à 60 i/s et le cadrage via écran externe facilitent les prises de vue, notamment avec le module arrière principal. Pas de téléobjectif dédié."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid constate un progrès sensible en autonomie avec 4 000 mAh, sans atteindre les smartphones classiques. La charge 25 W reste lente."
        }
      ],
      "advice": "À choisir si le format pliable de poche prime. Si l’autonomie et le zoom passent avant le format, choisissez plutôt un Galaxy S de même gamme.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2077250_test-samsung-galaxy-z-flip-6-il-plie-mais-ne-rompt-pas"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-flip-6-p74920/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold4",
    {
      "summary": "Un pliable façon livre de 2022 dont le grand écran et le multitâche restent les atouts, plus que la photo ou l’autonomie face aux modèles actuels.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le capteur principal 50 MP et le nouveau zoom optique 3x de bon niveau pour 2022. Les couleurs sont vives et les détails nocturnes se dégradent."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid apprécie la stabilité de la 4K à 60 i/s ; la 8K à 24 i/s est aussi disponible mais moins pratique. L’écran externe permet de se filmer avec les caméras arrière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid obtient une journée en alternant les deux écrans sur 4 400 mAh à neuf. Utiliser uniquement le grand écran augmente la consommation ; recharge 25 W."
        }
      ],
      "advice": "À envisager si le grand écran est indispensable et le prix très réduit. En reconditionné, vérifiez batterie, charnière, film et support logiciel.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1437589_test-samsung-galaxy-z-fold-4"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-4-p69663/test.html"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold5",
    {
      "summary": "Un pliant façon livre de 2023 toujours adapté à la lecture et au multitâche, à condition d’accepter ses dimensions et les compromis d’autonomie.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le triple module arrière avec téléobjectif permet des portraits et des cadrages variés. Frandroid apprécie globalement l’expérience photo, sans en faire l’équivalent d’un Galaxy S Ultra."
        },
        {
          "label": "Capture vidéo",
          "text": "Samsung annonce la 8K à 30 i/s ; le capteur principal filme également en 4K à 60 i/s. Le format entrouvert facilite les plans fixes et la caméra sous écran vise surtout les appels vidéo."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid juge l’autonomie un peu légère avec 4 400 mAh, surtout si le grand écran est beaucoup utilisé. En occasion, vérifiez l’usure et le comportement de la charnière."
        }
      ],
      "advice": "À choisir si les usages tablette et multitâche sont incontournables. Pour la photo ou la batterie seules, d’autres téléphones de même prix sont plus rationnels.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/1758849_test-samsung-galaxy-z-fold-5"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-5-p73383/test.html"
        },
        {
          "name": "Samsung France",
          "url": "https://www.samsung.com/fr/business/smartphones/galaxy-z/galaxy-z-fold5-phantom-black-256gb-sm-f946bzkbeub/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-z-fold6",
    {
      "summary": "Un pliant façon livre de 2024 adapté au multitâche, à la lecture et au travail en déplacement, avec un bloc photo moins ambitieux que le S24 Ultra.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid trouve le système arrière adapté au quotidien, mais la caméra sous l’écran interne est surtout utile pour les visios, pas pour de beaux selfies. Les meilleurs flagships classiques offrent plus de marge."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur principal propose la 8K à 30 i/s et la 4K à 60 i/s. La position ouverte aide à cadrer et monter des clips, mais le grand écran consomme davantage."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 4 400 mAh offre une endurance correcte en alternant les deux écrans selon Frandroid. L’usage prolongé de la dalle interne la réduit ; recharge 25 W."
        }
      ],
      "advice": "À choisir pour la grande surface de travail une fois ouvert. Si la priorité est seulement la photo ou la batterie, un modèle classique plein écran est plus rationnel.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/2081048_test-samsung-galaxy-z-fold-6"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-z-fold-6-p74919/test.html"
        }
      ]
    }
  ],
  [
    "xiaomi-mix-flip",
    {
      "summary": "Un premier clapet Xiaomi de 2024 qui séduit par ses deux écrans et sa caméra polyvalente, mais dont l’endurance reste perfectible.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid apprécie les portraits Leica et le téléobjectif 2x, rare sur les clapets de cette génération. Le smartphone ne possède pas d’ultra grand-angle et le traitement a tendance à lisser les textures hors portraits."
        },
        {
          "label": "Capture vidéo",
          "text": "La 8K à 24 i/s est annoncée, mais la qualité vidéo dépend aussi de la stabilisation et du traitement. Le clapet est pratique pour les autoportraits avec les modules arrière."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid constate qu’avec 4 780 mAh, il tient la journée à condition de rester raisonnable. L’écran externe aide à réduire la consommation ; pas de recharge sans fil."
        }
      ],
      "advice": "Intéressant si vous voulez un grand écran externe et des portraits au zoom sur un appareil pliable. Vérifiez la charnière et l’état de batterie en occasion.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2365868_test-du-xiaomi-mix-flip-un-smartphone-pliable-de-qualite-mais-grele-de-defauts"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/xiaomi-mix-flip-p75333/test.html"
        }
      ]
    }
  ],
  [
    "honor-magic9-pro-max",
    {
      "summary": "Un flagship 2026 conçu pour l’image et le multimédia grâce à sa collaboration ARRI et à sa grande batterie. À distinguer de la version Magic9 Pro.",
      "sections": [
        {
          "label": "Photo",
          "text": "Digital Camera World apprécie le capteur principal et le zoom, mais le grand-angle reste moins précis. PhoneArena relève également un écart de qualité entre les différents modules."
        },
        {
          "label": "Capture vidéo",
          "text": "Digital Camera World apprécie les fonctions cinéma ARRI et la capture jusqu’en 4K 120 i/s, ARRI jusqu’à 60 i/s. PhoneArena souligne néanmoins des problèmes de qualité vidéo dans son essai : comparez les résultats, pas seulement la fiche."
        },
        {
          "label": "Autonomie",
          "text": "PhoneArena teste la version 8 000 mAh et mesure 28 h 50 de navigation. Digital Camera World indique 7 030 mAh pour la version européenne : ne pas transposer ce résultat sans vérifier la variante."
        }
      ],
      "advice": "Vous filmez en réglant vos couleurs et en montant vos séquences ? Les modes ARRI sont un vrai argument. Si vous voulez plutôt filmer immédiatement sans réglage, comparez aux meilleurs vidéophones de 2026, notamment l’iPhone 18 Pro Max.",
      "sources": [
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/honor-magic-9-pro-max-review_id8097"
        },
        {
          "name": "Digital Camera World",
          "url": "https://www.digitalcameraworld.com/tech/android-phones/honor-magic-9-pro-max-review"
        }
      ]
    }
  ],
  [
    "motorola-moto-e15",
    {
      "summary": "Un smartphone 4G premier prix de 2025 prévu pour les tâches basiques, avec un grand écran et des haut-parleurs stéréo.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechAdvisor trouve le capteur principal de 32 MP suffisant pour un appareil aussi peu coûteux. Il ne faut toutefois pas attendre la souplesse ou la précision d’un téléphone plus onéreux."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche Motorola indique la Full HD à 30 i/s devant comme derrière. Il suffit pour partager un court souvenir ou se filmer en bonne lumière sans exiger la 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh tient 15 h 15 sous PCMark dans le test TechAdvisor. L’usage léger peut durer davantage ; la recharge est à comparer selon le bloc utilisé."
        }
      ],
      "advice": "Un bon choix à très petit prix pour communiquer, écouter des contenus et naviguer légèrement. Ne le choisissez pas pour jouer ou faire du montage.",
      "sources": [
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/2823464/motorola-moto-e15-review.html"
        },
        {
          "name": "PC-WELT",
          "url": "https://www.pcwelt.de/article/3036583/motorola-moto-e15-test.html"
        },
        {
          "name": "Motorola – fiche technique",
          "url": "https://motorola-global-en-uk--uat.custhelp.com/app/answers/detail/a_id/184469"
        }
      ]
    }
  ],
  [
    "motorola-moto-g05",
    {
      "summary": "Un téléphone 4G de 2025 à prix minimal dont la durée de batterie est convaincante, avec un écran moins défini et de modestes performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "CHIP juge les photos diurnes utilisables, mais la caméra reste moyenne. Le capteur principal de 50 MP est adapté à la prise de vue simple, pas aux gros plans ou à la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "Il enregistre en Full HD à 30 i/s selon CHIP et Notebookcheck ; il suffit pour de petits souvenirs bien éclairés."
        },
        {
          "label": "Autonomie",
          "text": "CHIP obtient plus de 21 h d’utilisation continue avec 5 200 mAh. L’endurance est intéressante à son prix ; vérifiez l’usure en occasion."
        }
      ],
      "advice": "À envisager si le budget est serré et la batterie essentielle. Vérifiez le suivi logiciel restant, car le modèle est déjà ancien.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G05-smartphone-review-The-most-attractive-budget-phone-now-with-a-50-MP-camera.978351.0.html"
        },
        {
          "name": "CHIP",
          "url": "https://www.chip.de/test/Motorola-Moto-G05-im-Test_186025394.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g06",
    {
      "summary": "Un téléphone 4G économique de 2025 qui privilégie la simplicité, un grand écran lumineux et l’endurance, plutôt que la réactivité.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck obtient des clichés utilisables du capteur principal en bonne lumière ; en mode haute résolution il devient moins sensible. Les selfies ont un rendu un peu froid."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle limite ses clips à la Full HD à 30 i/s à l’avant comme à l’arrière, ce qui correspond à un usage de souvenirs simples."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh tient 16 h 42 en navigation Wi-Fi chez Notebookcheck. La recharge 10 W reste très lente."
        }
      ],
      "advice": "Le Motorola Moto G06 est adapté aux tâches essentielles à tarif très bas. Si la batterie est votre priorité, comparez-le au Motorola Moto G06 Power ; pour plus de fluidité, envisagez un autre modèle.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Motorola-Moto-G06-smartphone-test-Large-discount-phone-with-a-premium-look.1164713.0.html"
        },
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/2940159/motorola-moto-g06-review.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g06-power",
    {
      "summary": "Une version abordable de 2025 axée sur la batterie, bien qu’elle ne domine pas tous les essais d’autonomie et reste peu puissante.",
      "sections": [
        {
          "label": "Photo",
          "text": "TechAdvisor trouve le rendu du capteur principal naturel en lumière favorable, mais il manque de contraste et de détail dans les lieux sombres. Pas de zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "Les vidéos Full HD à 30 i/s conviennent à des clips simples lorsqu’il y a assez de lumière. Pas de mode 4K."
        },
        {
          "label": "Autonomie",
          "text": "Avec 7 000 mAh, TechAdvisor trouve l’endurance remarquable en usage courant ; le Labo Fnac juge son résultat seulement correct dans son protocole plus exigeant. Ne pas confondre les scénarios."
        }
      ],
      "advice": "Le Motorola Moto G06 Power convient si votre usage est léger et la batterie prioritaire. Comparez-le au Motorola Moto G37 Power ou au Redmi 15 4G pour des mesures d’endurance adaptées à votre usage.",
      "sources": [
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/2957377/motorola-moto-g06-power-review.html"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/672606-test-labo-du-motorola-moto-g06-power-ni-tres-performant-ni-tres-endurant-une-reference-entre-deux-eaux/"
        }
      ]
    }
  ],
  [
    "motorola-moto-g15",
    {
      "summary": "Un smartphone 4G économique de 2025 qui se distingue par la présence d’un grand-angle et une endurance correcte pour le prix.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie les images pour une consultation sur écran de téléphone, mais observe des zones sombres pauvres en détails. Le grand-angle donne un cadrage différent et les selfies restent modestes."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme en Full HD à 30 i/s et ne peut pas changer d’objectif pendant un enregistrement selon le laboratoire."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 200 mAh tiennent près de 17 h en Wi-Fi chez Notebookcheck et peuvent durer deux jours en usage normal. Charge 18 W."
        }
      ],
      "advice": "À choisir pour un appareil simple et polyvalent à petit prix. Pour le jeu ou les vidéos 4K, comparez des modèles plus puissants.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/A-stylish-bargain-Motorola-Moto-G15-smartphone-review.997054.0.html"
        },
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/2602426/motorola-moto-g15-review.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g15-power",
    {
      "summary": "Un téléphone 4G abordable de 2025 conçu pour une réserve de batterie plutôt que des performances fluides et des fonctions photo avancées.",
      "sections": [
        {
          "label": "Photo",
          "text": "Android Planet trouve les photos du capteur principal de 50 MP correctes mais un peu ternes de jour. Le grand-angle de 5 MP se montre peu détaillé et parfois surexposé ; utile seulement pour gagner du recul."
        },
        {
          "label": "Capture vidéo",
          "text": "Frandroid indique la Full HD à 30 i/s. Ce format est bon pour de petits clips bien éclairés, mais si vous voulez filmer en mouvement ou en haute définition, comparez un appareil mieux équipé."
        },
        {
          "label": "Autonomie",
          "text": "Android Planet constate environ deux jours d’usage avec les 6 000 mAh et un matériel peu gourmand. Ce résultat était obtenu sur un exemplaire neuf."
        }
      ],
      "advice": "Choisissez-le si vous voulez surtout éviter de recharger tous les soirs. Si vous basculez constamment entre les applications, sa lenteur risque de vous agacer : un Moto G plus puissant conviendra mieux.",
      "sources": [
        {
          "name": "Android Planet",
          "url": "https://www.androidplanet.nl/reviews/motorola-moto-g15-power-review/"
        },
        {
          "name": "Tweakers",
          "url": "https://tweakers.net/reviews/12924/motorola-moto-g-veel-telefoons-voor-weinig.html"
        },
        {
          "name": "Frandroid – fiche technique",
          "url": "https://www.frandroid.com/produits/smartphones/motorola/2445998-motorola-moto-g15-power"
        }
      ]
    }
  ],
  [
    "motorola-moto-g17",
    {
      "summary": "Une entrée de gamme 4G de 2026 dotée d’un écran Full HD mais qui reste modeste en réactivité et en captation vidéo.",
      "sections": [
        {
          "label": "Photo",
          "text": "Expert Reviews trouve les couleurs agréables et l’exposition généralement correcte, mais constate un manque de détails et du bruit dans les ciels. Le capteur 50 MP ne suffit pas à en faire un photophone."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD à 30 i/s à l’avant et à l’arrière donne des clips un peu saccadés avec peu de stabilisation dans l’essai."
        },
        {
          "label": "Autonomie",
          "text": "Les 5 200 mAh obtiennent 21 h 59 dans le test de lecture vidéo d’Expert Reviews. L’endurance est correcte mais pas exceptionnelle pour le secteur."
        }
      ],
      "advice": "Le Motorola Moto G17 est adapté aux tâches légères à tarif très bas. Comparez-le au Motorola Moto G56 5G ou au Motorola Moto G57 pour plus de fluidité ou de meilleures vidéos.",
      "sources": [
        {
          "name": "Expert Reviews",
          "url": "https://www.expertreviews.co.uk/technology/phones/motorola-moto-g17-review"
        },
        {
          "name": "Motorola",
          "url": "https://motorola-global-en-uk--moli.custhelp.com/app/answers/detail/a_id/191003/~/specifications---moto-g17%2Fg17-power"
        }
      ]
    }
  ],
  [
    "motorola-moto-g17-power",
    {
      "summary": "Une déclinaison économique de 2026 qui mise surtout sur sa batterie et son design, plutôt que sur les performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "CHIP juge les photos du capteur principal correctes en journée, tandis que le grand-angle et le zoom perdent nettement en qualité. COMPUTER BILD apprécie les selfies."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD à 30 i/s est le maximum recensé par Frandroid. Un format suffisant pour de petits souvenirs ; pour les vidéos détaillées, les modèles 2K ou 4K sont plus adaptés."
        },
        {
          "label": "Autonomie",
          "text": "CHIP et COMPUTER BILD jugent l’endurance de la batterie de 6 000 mAh favorable, malgré des performances et un suivi logiciel modestes. La charge rapide est annoncée à 30 W."
        }
      ],
      "advice": "Le Motorola Moto G17 Power est à privilégier pour des usages simples et une bonne autonomie si le prix est très bas. Regardez le Motorola Moto G37 Power pour davantage de réserve.",
      "sources": [
        {
          "name": "COMPUTER BILD",
          "url": "https://www.computerbild.de/artikel/Tests-Handy-Test-Motorola-Moto-G17-Power-Schick-aber-nicht-empfehlenswert-559d502-41012311.html"
        },
        {
          "name": "CHIP",
          "url": "https://www.chip.de/test-kaufberatung/handy-zubehoer/motorola-moto-g17-power-im-test_af6e7f53-056e-4e7f-997e-9ee17d4dcba8.html"
        },
        {
          "name": "Frandroid – fiche technique",
          "url": "https://www.frandroid.com/produits/smartphones/motorola/2960413-motorola-moto-g17-power"
        }
      ]
    }
  ],
  [
    "motorola-moto-g37",
    {
      "summary": "Un smartphone 5G économique de 2026 plutôt bien construit, mais qui abandonne certaines fonctions utiles du Moto G35.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck estime le rendu photo suffisant pour les besoins de base. Le grand-angle a disparu et les selfies ne supportent pas bien un agrandissement important."
        },
        {
          "label": "Capture vidéo",
          "text": "Le G37 a perdu la capture 4K de son prédécesseur G35. Pour les clips courants, les formats inférieurs suffisent, mais ce recul est important si vous filmez régulièrement."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh obtient environ une heure de plus que le G35 dans le test Wi-Fi de Notebookcheck. La recharge 20 W dépasse deux heures dans ce même essai."
        }
      ],
      "advice": "Le Motorola Moto G37 est intéressant à petit prix pour la 5G et la messagerie. Un Motorola Moto G35 5G moins cher peut être plus complet, notamment pour l’écran et les possibilités vidéo.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/The-predecessor-might-actually-be-the-better-choice-Motorola-Moto-G37-Smartphone-Review.1355595.0.html"
        },
        {
          "name": "TechAdvisor",
          "url": "https://www.techadvisor.com/article/3166568/motorola-moto-g37-review.html"
        }
      ]
    }
  ],
  [
    "motorola-moto-g37-power",
    {
      "summary": "Une version du G37 pensée pour ceux qui restent plusieurs jours loin d’un chargeur, avec un écran et un bloc photo simplifiés.",
      "sections": [
        {
          "label": "Photo",
          "text": "91mobiles regrette le grand-angle supprimé et les couleurs ternes dans certaines conditions. Le zoom numérique est à limiter aux cadrages modestes."
        },
        {
          "label": "Capture vidéo",
          "text": "L’essai Smartprix indique jusqu’en 2K à 30 i/s : assez pour de courtes séquences, mais sans la souplesse de la 4K. Vérifiez le mode selon la référence et préférez un appui stable."
        },
        {
          "label": "Autonomie",
          "text": "Gadgets 360 mesure 22 h 24 sous PCMark avec 7 000 mAh ; 91mobiles relève trois jours dans son usage avec quelque dix heures de temps d’écran cumulé. La France annonce également 7 000 mAh."
        }
      ],
      "advice": "Le Motorola Moto G37 Power est à privilégier pour les déplacements prolongés et les appels. Pour un écran plus précis ou davantage de possibilités photo, comparez-le au Motorola Moto G57 Power.",
      "sources": [
        {
          "name": "Gadgets 360",
          "url": "https://www.gadgets360.com/mobiles/reviews/moto-g37-power-review-11575932"
        },
        {
          "name": "91mobiles",
          "url": "https://www.91mobiles.com/reviews/moto-g37-power-review/"
        },
        {
          "name": "Smartprix",
          "url": "https://www.smartprix.com/bytes/moto-g37-power-5g-review-6-things-i-like-4-things-i-wish-were-better/"
        }
      ]
    }
  ],
  [
    "motorola-moto-g47",
    {
      "summary": "Un smartphone 5G de 2026 qui se distingue du G37 par son stockage plus rapide et son capteur de 108 MP, sans devenir un modèle premium.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck juge les clichés suffisants pour un usage courant, mais la netteté et l’exposition restent moyennes. Pas d’ultra grand-angle, ni véritable zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "Notebookcheck recense la vidéo 1 440p à 30 i/s. C’est utile pour des souvenirs simples, mais la définition de 108 MP en photo ne signifie pas que ce téléphone filme en 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 5 200 mAh tient un peu moins de 18 h en navigation Wi-Fi chez Notebookcheck. La recharge 20 W prend jusqu’à environ deux heures."
        }
      ],
      "advice": "À considérer en promotion si vous privilégiez les usages ordinaires. Pour la photo polyvalente ou un écran de haute définition, regardez un modèle mieux équipé.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Disappointment-at-full-price-but-worth-it-as-a-bargain-Motorola-Moto-G47-Smartphone-Review.1361348.0.html"
        },
        {
          "name": "Motorola France",
          "url": "https://www.motorola.com/fr/fr/p/phones/moto-g/47/pmipmjs44mz"
        }
      ]
    }
  ],
  [
    "motorola-moto-g57",
    {
      "summary": "Un smartphone 5G de 2025 à ne pas confondre avec le Power, pensé pour une utilisation quotidienne à prix modéré.",
      "sections": [
        {
          "label": "Photo",
          "text": "GadgetGuy rappelle la présence d’un capteur principal Sony et d’un grand-angle, mais souligne l’absence de stabilisation optique. Il s’agit du G57 standard, pas du Power."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle 5G de 5 200 mAh est documenté jusqu’en 2K à 30 i/s ou en Full HD 60 i/s. L’absence de stabilisation optique signalée par GadgetGuy invite à tenir le téléphone stable."
        },
        {
          "label": "Autonomie",
          "text": "Motorola annonce 5 200 mAh et GadgetGuy estime qu’une journée est facilement possible en usage sans forte sollicitation. La version Power dispose de 7 000 mAh."
        }
      ],
      "advice": "Le Motorola Moto G57 est à choisir si le grand écran et la 5G vous suffisent. Pour une autonomie supérieure, comparez-le au Motorola Moto G57 Power.",
      "sources": [
        {
          "name": "GadgetGuy",
          "url": "https://www.gadgetguy.com.au/motorola-moto-g57-review-a-step-backwards/"
        },
        {
          "name": "Motorola",
          "url": "https://motorolanews.com/motorola-unveils-the-motorola-edge-70-with-an-impossibly-thin-and-incredibly-tough-design-new-moto-g-devices-and-the-moto-buds-bass/"
        },
        {
          "name": "JB Hi-Fi – fiche technique",
          "url": "https://www.jbhifi.com.au/products/moto-g57-5g-128gb-fluidity-cyan"
        }
      ]
    }
  ],
  [
    "oppo-a6k",
    {
      "summary": "Un appareil 4G économique de 2026 qui privilégie la capacité de batterie et la simplicité, avec des compromis sur l’écran et les performances.",
      "sections": [
        {
          "label": "Photo",
          "text": "ITC constate que les caméras restent basiques. Le capteur principal de 50 MP est adapté aux prises de vue ordinaires, le module monochrome ne remplace ni ultra grand-angle ni zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche France et ITC indiquent la Full HD à 30 i/s à l’avant comme à l’arrière. Pas de mode 4K pour les vidéos détaillées."
        },
        {
          "label": "Autonomie",
          "text": "ITC considère l’autonomie comme un point fort du modèle testé de 6 100 mAh ; la recharge reste relativement lente. L’endurance exacte dépend des usages."
        }
      ],
      "advice": "À privilégier si la batterie et le budget importent plus que la photo et la fluidité. Pour des applications gourmandes, comparez une gamme supérieure.",
      "sources": [
        {
          "name": "ITC",
          "url": "https://itc.ua/articles/obzor-oppo-a6k-byudzhetnyj-smartfon-s-kompromyssamy/"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a6k/specs/"
        }
      ]
    }
  ],
  [
    "oppo-a6x",
    {
      "summary": "Un modèle économique destiné aux tâches simples, distinct de la version 5G qui dispose d’une autre puce et d’un équipement photo différent.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le Labo Fnac juge le capteur principal étonnamment convaincant pour le segment. La version 4G française dispose d’un capteur de 13 MP très simple : pas de véritable zoom optique."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche Oppo France annonce des clips jusqu’en Full HD à 30 i/s à l’avant et à l’arrière. Adapté aux souvenirs courants, pas à la 4K."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure 16 h 45 dans son protocole sur le A6x, un résultat correct pour les usages simples."
        }
      ],
      "advice": "L’OPPO A6x est à retenir pour les messages, appels et usages légers. Si la 5G ou la puissance est importante, comparez-le à l’OPPO A6x 5G et aux concurrents.",
      "sources": [
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/673074-test-labo-du-oppo-a6x-une-entree-de-gamme-propre-sur-elle/?origin=fa_labofnac_voirletest"
        },
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a6x/specs/"
        }
      ]
    }
  ],
  [
    "oppo-a6x-5g",
    {
      "summary": "Une entrée de gamme 5G pour les usages quotidiens, à distinguer du A6x 4G et des appareils étrangers de capacité de batterie différente.",
      "sections": [
        {
          "label": "Photo",
          "text": "Le site taïwanais SOGI trouve le module de 50 MP adapté aux souvenirs habituels, mais le traitement devient visible dans les forts contrastes et les scènes de nuit. Pas de zoom optique dédié."
        },
        {
          "label": "Capture vidéo",
          "text": "Oppo France annonce la 1080p jusqu’à 60 i/s seulement hors version 4 Go de RAM et 30 i/s en façade. L’essai taïwanais souligne la nécessité de tenir le téléphone stable sans stabilisation optique."
        },
        {
          "label": "Autonomie",
          "text": "La batterie française est annoncée à 6 100 mAh, celle testée à Taïwan à 6 500 mAh. Les autonomies mesurées à l’étranger ne sont pas directement transposables."
        }
      ],
      "advice": "À choisir pour la 5G et les usages simples si le prix est raisonnable. Vérifiez la variante de mémoire et de batterie avant achat.",
      "sources": [
        {
          "name": "Oppo France",
          "url": "https://www.oppo.com/fr/smartphones/series-a/a6x-5g/specs/"
        },
        {
          "name": "SOGI",
          "url": "https://www.sogi.com.tw/articles/reviews-oppo-a6x-5g/6268516"
        }
      ]
    }
  ],
  [
    "oppo-find-n6",
    {
      "summary": "Un pliant 2026 particulièrement abouti par son écran aux plis peu visibles, ses performances et le bloc photo. Frandroid indiquait qu’il n’était pas prévu pour le marché français à son essai.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid met en avant la configuration principale de 200 MP et le zoom optique 3x. Notebookcheck juge ces deux modules parmi les meilleurs du segment pliable ; grand-angle en retrait."
        },
        {
          "label": "Capture vidéo",
          "text": "Les trois caméras arrière proposent la 4K à 60 i/s Dolby Vision, très intéressante pour la polyvalence sur un pliant. La stabilité et la constance restent à comparer avec les meilleurs vidéophones classiques."
        },
        {
          "label": "Autonomie",
          "text": "Frandroid observe une journée entière avec la batterie 6 000 mAh et Notebookcheck mesure une charge complète en 50 min. L’écran interne plus utilisé réduit naturellement l’autonomie."
        }
      ],
      "advice": "Choisissez-le pour travailler sur un grand écran pliable sans transporter de tablette, si la provenance et le SAV sont clairement garantis. Frandroid indiquait qu’il ne serait pas commercialisé officiellement en France à son essai.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/oppo/3031055_voici-pourquoi-il-ne-faut-pas-acheter-loppo-find-n6"
        },
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Oppo-Find-N6-review-finally-crease-free.1318522.0.html"
        }
      ]
    }
  ],
  [
    "poco-c81-pro",
    {
      "summary": "Un smartphone premier prix de 2026 destiné aux usages essentiels, avec un grand écran et une batterie généreuse, mais un équipement photo simplifié.",
      "sections": [
        {
          "label": "Photo",
          "text": "Carisinyal relève un capteur principal de 13 MP convenable pour la journée, mais du bruit dès que la lumière baisse. Pas d’ultra grand-angle ou de macro véritable."
        },
        {
          "label": "Capture vidéo",
          "text": "Les caméras avant et arrière sont limitées à la Full HD à 30 i/s selon l’essai et la fiche constructeur, sans 4K."
        },
        {
          "label": "Autonomie",
          "text": "Le modèle testé de 6 000 mAh atteint 19 h 20 dans PCMark Battery 3.0. La recharge est modeste à 15 W ; vérifier le bloc compatible."
        }
      ],
      "advice": "À envisager pour les appels, les messages et une journée loin du chargeur. Pour des photos riches en détails ou des jeux exigeants, comparez une gamme supérieure.",
      "sources": [
        {
          "name": "Carisinyal",
          "url": "https://carisinyal.com/review-poco-c81-pro/"
        },
        {
          "name": "POCO",
          "url": "https://www.po.co/global/product/poco-c81-pro/specs/"
        }
      ]
    }
  ],
  [
    "poco-c85",
    {
      "summary": "Un appareil premier prix de 2025 axé sur l’autonomie et les usages essentiels, à ne pas confondre avec son homonyme 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "AnalisaTech et iXBT obtiennent des images correctes de jour avec le capteur de 50 MP, mais la netteté chute et du bruit apparaît la nuit. Pas de grand-angle ou de téléobjectif dédiés."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche France annonce la Full HD à 30 i/s avant et arrière. Ce mode convient aux clips simples et aux visios, pas à une captation 4K."
        },
        {
          "label": "Autonomie",
          "text": "Avec 6 000 mAh, AnalisaTech dépasse une journée en usage modéré, mais relève environ huit heures de temps d’écran en usage lourd avec vidéos et jeux. Charge annoncée à 33 W."
        }
      ],
      "advice": "Choisissez le POCO C85 si le prix et la batterie priment sur la connectivité 5G ou la photographie. Comparez-le au Redmi 15C 4G, qui vise des usages très proches.",
      "sources": [
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/poco-c85/specs/"
        },
        {
          "name": "AnalisaTech",
          "url": "https://analisatech.com.br/pococ85/"
        },
        {
          "name": "iXBT",
          "url": "https://www.ixbt.com/live/mobile/obzor-byudzhetnogo-smartfona-poco-c85-c-bolshim-ekranom-69-dyuyma-i-akkumulyatorom-na-6000-mah.html"
        }
      ]
    }
  ],
  [
    "poco-c95-pro",
    {
      "summary": "Un smartphone 4G économique de 2026 conçu pour l’endurance et les tâches simples. Les caractéristiques sont documentées, mais aucun essai indépendant complet du modèle exact n’a pu être confirmé.",
      "sections": [
        {
          "label": "Photo",
          "text": "Xiaomi indique un capteur principal de 50 MP et un module auxiliaire. L’équipement vise les souvenirs usuels ; la qualité nocturne ou la rapidité de mise au point ne sont pas établies par un test indépendant."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche France indique une capture Full HD à 30 i/s à l’avant comme à l’arrière, sans 4K. La qualité réelle de stabilisation n’est pas vérifiée."
        },
        {
          "label": "Autonomie",
          "text": "La batterie annoncée de 7 500 mAh et la charge 45 W sont prometteuses à ce prix. Faute de mesures indépendantes, aucune durée d’utilisation précise n’est garantie."
        }
      ],
      "advice": "Si vous cherchez surtout un téléphone abordable à recharger moins souvent, la batterie de grande capacité du POCO C95 Pro mérite votre attention. Si vous voulez une autonomie réellement mesurée, le Redmi 17 4G dispose déjà d’un essai indépendant.",
      "sources": [
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/poco-c95-pro/specs/"
        }
      ]
    }
  ],
  [
    "realme-c100",
    {
      "summary": "Une entrée de gamme 5G de 2026 à la conception renforcée, axée sur l’endurance plus que la qualité de l’écran ou des caméras.",
      "sections": [
        {
          "label": "Photo",
          "text": "Les Numériques trouve les couleurs globalement fidèles de jour, mais relève une légère surexposition, des artefacts et des détails moins fins en bord d’image. Le bloc photo est très simple."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD à 30 i/s à l’avant comme à l’arrière suffit aux petites vidéos. Les Numériques la juge modeste, ce qui correspond à son segment."
        },
        {
          "label": "Autonomie",
          "text": "La version 5G européenne de 6 600 mAh tient 20 h 15 en usage mixte viSer chez Les Numériques. Ne pas confondre avec la variante 4G étrangère de 8 000 mAh."
        }
      ],
      "advice": "Le realme C100 convient aux déplacements, aux appels et aux longues durées sans prise. Pour un meilleur écran et davantage de possibilités photo, comparez-le au Redmi Note 15 5G.",
      "sources": [
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/realme-c100-5g-p78374/test.html"
        },
        {
          "name": "Realme Europe",
          "url": "https://www.realme.com/eu/realme-c100-5g/specs"
        }
      ]
    }
  ],
  [
    "realme-note-50",
    {
      "summary": "Un modèle 4G premier prix de 2024 conçu pour la messagerie et les appels, avec un matériel simple et un écran de grande taille.",
      "sections": [
        {
          "label": "Photo",
          "text": "Canaltech obtient des clichés raisonnables dans les endroits bien éclairés. L’équipement est basique et ne vise pas le zoom ou la nuit."
        },
        {
          "label": "Capture vidéo",
          "text": "Le capteur arrière enregistre en Full HD à 30 i/s, mais Canaltech relève une stabilisation faible et des pertes de mise au point en mouvement. Le capteur avant est limité à 720p selon Realme."
        },
        {
          "label": "Autonomie",
          "text": "La batterie est de 5 000 mAh, mais Canaltech se dit déçu de l’autonomie dans son essai d’usage mixte. Ne pas déduire une durée garantie de la seule capacité."
        }
      ],
      "advice": "À considérer uniquement pour un budget très réduit et des usages essentiels. Vérifiez l’état de batterie et les mises à jour restantes, notamment en occasion.",
      "sources": [
        {
          "name": "Canaltech",
          "url": "https://canaltech.com.br/produto/realme/note-50/analise/"
        },
        {
          "name": "Realme France",
          "url": "https://www.realme.com/fr/realme-note50/specs"
        }
      ]
    }
  ],
  [
    "redmi-15",
    {
      "summary": "Un appareil économique de 2025 axé sur l’autonomie et le grand écran, avec une puce différente de celle du Redmi 15 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck trouve les couleurs assez naturelles en bonne lumière avec le capteur principal, mais les selfies peu détaillés et fortement accentués. Pas d’ultra grand-angle."
        },
        {
          "label": "Capture vidéo",
          "text": "Le modèle 4G se limite à la Full HD à 30 i/s, devant comme derrière. Il convient aux petits clips, pas au tournage professionnel."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 7 000 mAh est le point fort des essais Notebookcheck, qui place son autonomie parmi les meilleures pour un petit budget. La recharge est annoncée à 33 W."
        }
      ],
      "advice": "Le Redmi 15 4G est conseillé pour une grande réserve de batterie et un usage simple. Vérifiez le poids et la connectivité : si la 5G compte, choisissez plutôt le Redmi 15 5G.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Outstanding-battery-life-for-EUR150-Xiaomi-Redmi-15-4G-review.1212514.0.html"
        },
        {
          "name": "Xiaomi Global",
          "url": "https://www.mi.com/global/product/redmi-15/specs/"
        }
      ]
    }
  ],
  [
    "redmi-15c",
    {
      "summary": "Un appareil d’entrée de gamme de 2025 conçu pour un petit budget, un grand écran et une bonne autonomie, distinct du modèle 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck juge le capteur principal adapté aux clichés simples plutôt qu’à la photographie spécialisée. Le bloc photo manque de cadrages variés et de détail en conditions difficiles."
        },
        {
          "label": "Capture vidéo",
          "text": "Il filme jusqu’en 1080p à 30 i/s, devant comme derrière. Pour des souvenirs plus ambitieux et la stabilisation en mouvement, envisagez une gamme supérieure."
        },
        {
          "label": "Autonomie",
          "text": "La batterie de 6 000 mAh est jugée très endurante par Notebookcheck et la charge 33 W constitue un atout à prix modéré."
        }
      ],
      "advice": "Bon choix pour lire, appeler et regarder des vidéos à petit prix, à condition que la 4G vous suffise. Si vous photographiez souvent vos enfants en mouvement, préférez un modèle plus réactif.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Redmi-15C-4G-smartphone-review-Ideal-second-phone-with-120-Hz-display-audio-jack.1147375.0.html"
        }
      ]
    }
  ],
  [
    "redmi-17",
    {
      "summary": "Une entrée de gamme grand format qui privilégie sa gigantesque batterie et un tarif contenu plutôt que la réactivité ou la 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Stuff trouve le capteur principal utilisable pour les photos ordinaires, mais le rendu des selfies trop lumineux et peu fidèle. Le mode Pro peut aider à maîtriser certains réglages."
        },
        {
          "label": "Capture vidéo",
          "text": "La fiche Xiaomi annonce 1080p à 30 i/s à l’avant et à l’arrière ; il s’agit d’un téléphone pour des séquences simples, sans ambition de vidéo 4K."
        },
        {
          "label": "Autonomie",
          "text": "La batterie 7 500 mAh tient largement la journée durant l’essai Stuff, avec une recharge complète en environ 1 h 20. Ce résultat porte sur le modèle 4G testé."
        }
      ],
      "advice": "Le Redmi 17 4G est à privilégier si la batterie et le prix comptent plus que la fluidité ou les photos. Pour la 5G, comparez-le au Redmi 17 5G, dont la puce est différente.",
      "sources": [
        {
          "name": "Stuff",
          "url": "https://stuff.co.za/2026/10/20/xiaomi-redmi-17-4g-review-chunky-champ-4k/"
        },
        {
          "name": "Xiaomi Global",
          "url": "https://www.mi.com/global/product/redmi-17/specs/"
        }
      ]
    }
  ],
  [
    "redmi-a7-pro",
    {
      "summary": "Un grand smartphone 4G premier prix de 2026 dont la batterie et les fonctions essentielles sont plus importantes que les caméras.",
      "sections": [
        {
          "label": "Photo",
          "text": "Lowyat relève une qualité photo modeste, surtout lors des agrandissements. Le capteur principal est prévu pour les souvenirs simples, pas les prises de vue exigeantes."
        },
        {
          "label": "Capture vidéo",
          "text": "Xiaomi France indique la Full HD à 30 i/s devant comme derrière. Ce modèle est adapté aux petites séquences et visios, pas à l’enregistrement 4K."
        },
        {
          "label": "Autonomie",
          "text": "Lowyat a obtenu près de 28 heures de lecture vidéo continue, mais guère plus d’une journée avec un usage modéré à intense. Le partage de connexion consomme beaucoup et la recharge se révèle lente dans cet essai."
        }
      ],
      "advice": "Intéressant pour un premier smartphone à budget minimal. Si vous privilégiez des photos détaillées ou une haute réactivité, comparez les Redmi Note.",
      "sources": [
        {
          "name": "Lowyat",
          "url": "https://www.lowyat.net/2026/389573/redmi-a7-pro-review/"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-a7-pro/specs/"
        }
      ]
    }
  ],
  [
    "redmi-note-15",
    {
      "summary": "Un smartphone économique de 2026 qui met l’accent sur un bel écran OLED et le streaming. Il ne faut pas lui attribuer les performances du Note 15 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le capteur principal adapté aux usages sans exigence particulière, mais l’équipement est très simple : le bloc ne permet pas de varier facilement les cadrages."
        },
        {
          "label": "Capture vidéo",
          "text": "Xiaomi France annonce la Full HD jusqu’à 60 i/s sur le capteur arrière. Pas de mode 4K : adapté aux clips courants, pas aux vidéos demandant une forte définition."
        },
        {
          "label": "Autonomie",
          "text": "Malgré 6 000 mAh, Frandroid mesure 12 h 51 sous PCMark, résultat correct mais moyen parmi les smartphones testés. La capacité ne fait donc pas tout."
        }
      ],
      "advice": "Le Redmi Note 15 4G est adapté à la lecture, aux réseaux sociaux et aux petits budgets. Si vous privilégiez l’autonomie ou la photo, comparez-le au Redmi Note 15 5G et aux Redmi Note 15 Pro en distinguant leurs variantes.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/xiaomi/2969643_jai-teste-un-smartphone-4g-en-2026-et-il-est-loin-detre-ridicule-xiaomi-redmi-note-15-4g"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/xiaomi-redmi-note-15-4g-review_id7820"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-note-15/specs/"
        }
      ]
    }
  ],
  [
    "redmi-note-15-pro",
    {
      "summary": "Un milieu de gamme de 2026 sans 5G, mais doté d’un bel écran, d’une forte autonomie et d’un capteur de 200 MP. À distinguer du 15 Pro 5G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck obtient des clichés corrects en journée mais observe une perte de finesse et des couleurs un peu ternes. Le grand-angle de 8 MP est un complément modeste."
        },
        {
          "label": "Capture vidéo",
          "text": "Xiaomi annonce une capture Full HD jusqu’à 60 i/s sur le capteur arrière. Notebookcheck juge ses séquences stabilisées correctes, mais relevait une cadence maximale de 30 i/s dans son essai ; pas de 4K."
        },
        {
          "label": "Autonomie",
          "text": "Les 6 500 mAh donnent une autonomie supérieure à la moyenne : Notebookcheck relève 20,3 h de navigation Wi-Fi et une charge complète en 1 h 20 avec 45 W."
        }
      ],
      "advice": "Le Redmi Note 15 Pro 4G est à considérer pour l’écran et la batterie, si la 4G suffit. Si les vidéos 4K et la puissance sont importantes, comparez-le au Redmi Note 15 Pro 5G.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Xiaomi-Redmi-Note-15-Pro-smartphone-review-Pro-even-without-5G.1243402.0.html"
        },
        {
          "name": "PhoneArena",
          "url": "https://www.phonearena.com/reviews/redmi-note-15-pro-4g-review_id7813"
        },
        {
          "name": "Xiaomi France",
          "url": "https://www.mi.com/fr/product/redmi-note-15-pro/specs/"
        }
      ]
    }
  ],
  [
    "redmi-note-17",
    {
      "summary": "Une entrée de gamme 2026 spectaculaire par la taille de l’écran OLED et de la batterie, mais qui recule sur la photo et la rapidité face au Note 15 4G.",
      "sections": [
        {
          "label": "Photo",
          "text": "Smartzone trouve le capteur principal de 50 MP convenable en journée et pour les portraits, mais beaucoup plus faible en basse lumière que ses prédécesseurs. Les selfies manquent de définition."
        },
        {
          "label": "Capture vidéo",
          "text": "Le test observe des tremblements marqués en Full HD 30 i/s dès que la main bouge, devant comme derrière. Il vaut mieux filmer avec le capteur principal et un appui stable."
        },
        {
          "label": "Autonomie",
          "text": "La version 4G testée de 7 700 mAh tient 26 h en PCMark à 60 Hz et 18 h 30 en réglage 120 Hz/adaptatif. Recharge 45 W."
        }
      ],
      "advice": "Le Redmi Note 17 4G est à choisir si l’écran et les journées loin d’une prise sont essentiels. Pour la photo et la vidéo, un Redmi Note 15 4G moins cher ou une version 5G mieux équipée peut être préférable.",
      "sources": [
        {
          "name": "Smartzone",
          "url": "https://www.smartzone.de/xiaomi-redmi-note-17-4g-test/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a07s",
    {
      "summary": "Un Samsung abordable 4G de 2026, prévu pour la messagerie et les usages classiques sans viser la puissance d’un modèle premium.",
      "sections": [
        {
          "label": "Photo",
          "text": "Allroundreview trouve les images agréables en extérieur avec suffisamment de lumière. Le capteur principal convient aux instantanés ; le zoom et les conditions difficiles restent limités."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture est limitée à 1080p à 30 i/s d’après le test, sans 60 i/s ni 4K. C’est suffisant pour de courts souvenirs bien éclairés."
        },
        {
          "label": "Autonomie",
          "text": "Samsung annonce 5 000 mAh et la charge 25 W ; Allroundreview estime la capacité adaptée aux usages simples, sans mesure d’autonomie standardisée vérifiée."
        }
      ],
      "advice": "Le Galaxy A07s est à choisir à petit prix pour l’interface Samsung et les tâches légères. Comparez-le au Galaxy A08 pour plus de réserve, si les modèles sont vendus dans votre marché.",
      "sources": [
        {
          "name": "Allroundreview",
          "url": "https://www.allroundreview.com/samsung-galaxy-a07s-review-price-performance-camera-and-battery-life"
        },
        {
          "name": "Samsung",
          "url": "https://www.samsung.com/pk/smartphones/galaxy-a/galaxy-a07s-black-64gb-sm-a077fzkdpkd/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a08",
    {
      "summary": "Un Samsung économique de 2026 qui améliore l’endurance et le confort multimédia face au A07, sans bouleverser la qualité photo.",
      "sections": [
        {
          "label": "Photo",
          "text": "GadgetByte Nepal préfère parfois ses couleurs plus vives, mais compare favorablement le A07 en contre-jour et en finesse des détails. Le nouveau modèle n’est donc pas supérieur dans toutes les situations."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture Full HD à 30 i/s se montre agréable si l’on tient le téléphone immobile. Le test relève un cadrage plus large et de meilleures couleurs pour les selfies vidéo face au A07."
        },
        {
          "label": "Autonomie",
          "text": "Les 6 000 mAh permettent environ un jour et demi à deux jours durant l’essai du modèle népalais. La puissance de recharge reste à 25 W."
        }
      ],
      "advice": "À envisager pour un premier smartphone ou les appels et réseaux sociaux. Vérifiez la variante locale avant achat ; pour la photo de nuit, ciblez une gamme supérieure.",
      "sources": [
        {
          "name": "GadgetByte Nepal",
          "url": "https://www.gadgetbytenepal.com/samsung-galaxy-a08-review/"
        },
        {
          "name": "Samsung",
          "url": "https://www.samsung.com/bd/smartphones/galaxy-a/galaxy-a08-green-64gb-sm-a085fzgdbkd/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a17",
    {
      "summary": "Un Samsung abordable de 2025 avec écran AMOLED et caméra stabilisée, mais dont la 4G et les modestes performances limitent l’intérêt pour les usages exigeants.",
      "sections": [
        {
          "label": "Photo",
          "text": "Notebookcheck apprécie la présence d’un capteur principal stabilisé et de plusieurs cadrages, rares à ce prix. L'ultra grand-angle et le macro ont une faible résolution."
        },
        {
          "label": "Capture vidéo",
          "text": "La capture vidéo reste limitée en Full HD à 30 i/s. La stabilisation optique sur le capteur principal aide au quotidien, sans transformer le modèle en vidéophone 4K."
        },
        {
          "label": "Autonomie",
          "text": "Le Labo Fnac mesure environ 12 h selon son protocole sur le A17 ; Notebookcheck juge l’endurance du modèle 4G moyenne face à ses concurrents. Sa batterie fait 5 000 mAh."
        }
      ],
      "advice": "À considérer si vous appréciez l’interface et le suivi Samsung. Pour jouer, filmer en 4K ou maximiser l’autonomie, comparez des modèles mieux adaptés.",
      "sources": [
        {
          "name": "Notebookcheck",
          "url": "https://www.notebookcheck.net/Samsung-Galaxy-A17-4G-smartphone-test-Unusually-well-equipped-budget-phone.1146414.0.html"
        },
        {
          "name": "Labo Fnac",
          "url": "https://leclaireur.fnac.com/test/658315-test-labo-du-samsung-galaxy-a17-une-entree-de-gamme-pleine-de-qualites/"
        }
      ]
    }
  ],
  [
    "samsung-galaxy-a18",
    {
      "summary": "Un Samsung de 2026 aux fondamentaux agréables, notamment écran OLED et suivi logiciel, mais dont la réactivité reste celle de l’entrée de gamme.",
      "sections": [
        {
          "label": "Photo",
          "text": "Frandroid juge le capteur principal acceptable de jour et observe une baisse du piqué la nuit. L’ultra grand-angle et les selfies sont surtout adaptés à un petit écran ou aux réseaux sociaux."
        },
        {
          "label": "Capture vidéo",
          "text": "La Full HD à 30 i/s est le maximum indiqué. Frandroid juge la capture limitée, donc ne le choisissez pas si vous filmez fréquemment en haute qualité."
        },
        {
          "label": "Autonomie",
          "text": "Avec 5 000 mAh, Frandroid obtient 13 h 30 sous PCMark à 250 nits et fréquence 60 Hz, un résultat satisfaisant pour un usage courant."
        }
      ],
      "advice": "Le Galaxy A18 4G convient aux contenus, aux messages et à une longue durée de suivi. Comparez-le au Galaxy A17 4G si ce dernier coûte sensiblement moins cher.",
      "sources": [
        {
          "name": "Frandroid",
          "url": "https://www.frandroid.com/marques/samsung/3321293_test-du-samsung-galaxy-a18-4g-a-la-fois-plus-cher-et-moins-bien-que-son-predecesseur"
        },
        {
          "name": "Les Numériques",
          "url": "https://www.lesnumeriques.com/telephone-portable/samsung-galaxy-a18-p79115/test.html"
        }
      ]
    }
  ]
]);

export function approvedReview(id: string) {
  return reviews.get(id);
}

