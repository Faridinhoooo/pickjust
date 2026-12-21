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
