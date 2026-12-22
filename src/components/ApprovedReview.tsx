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
