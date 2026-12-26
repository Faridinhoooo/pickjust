import { admissibleEntries, datedEntries, type Answers, type CandidateModel } from "./engine";
import { approvedReview } from "./approvedReviews";
import { toParams } from "./answers";

// Six intentions éditoriales distinctes, pas de pages générées pour chaque combinaison de filtres.
export type GuideLink = { href: string; label: string };
export type EditorialGuide = {
  slug: string; title: string; label: string; description: string; intro: string;
  sections: readonly { title: string; text: string }[];
  checklist: readonly string[];
  links: readonly GuideLink[];
  budget?: number;
  criterion?: "Photo" | "Capture vidéo" | "Autonomie";
  examples?: readonly string[];
  priority?: "photo" | "video" | "autonomie";
};

export const EDITORIAL_GUIDES: readonly EditorialGuide[] = [
  {
    slug: "smartphone-photo-moins-400-euros", label: "Photo à moins de 400 €", title: "Quel smartphone choisir pour la photo à moins de 400 € ?",
    description: "Compare les photophones sous un plafond de 400 € : portraits, zoom, scènes nocturnes et tests publiés. Neuf ou reconditionné, selon les relevés disponibles.",
    intro: "À moins de 400 €, la qualité du capteur principal et la fiabilité en mode automatique comptent davantage que le nombre de mégapixels. Un ancien haut de gamme reconditionné peut aussi apporter un téléobjectif utile, à condition de vérifier l’état et le prix exact de l’exemplaire.",
    sections: [
      { title:"Photos de famille et sujets en mouvement", text:"Cherche des essais de mise au point, de netteté sur les visages et de rendu en intérieur. Un beau paysage en plein jour ne suffit pas pour départager les modèles quand tu photographies un enfant ou un animal." },
      { title:"Portraits, zoom et paysages", text:"Le téléobjectif est un objectif dédié pour cadrer à distance, contrairement au recadrage numérique. Si tu prends surtout des photos au grand-angle, un bon capteur principal peut être plus utile qu’un téléobjectif rarement utilisé." },
      { title:"Photos de nuit", text:"Compare des scènes proches : un rendu lumineux ne signifie pas toujours davantage de détails. Les halos, le bruit et le flou des sujets en mouvement sont à regarder dans les tests publiés." },
    ],
    checklist:["Vérifie les essais sur les scènes que tu photographies réellement.","Place la photo en première priorité si l’autonomie ou la fluidité sont secondaires.","En reconditionné, inspecte les objectifs, la mise au point et l’état de la batterie."],
    budget:400, criterion:"Photo", priority:"photo", examples:["google-pixel-8", "google-pixel-8a", "samsung-galaxy-s24-fe", "apple-iphone-13-pro"],
    links:[{href:"/meilleurs-smartphones/400",label:"Toute la sélection à 400 €"},{href:"/meilleurs-smartphones/300",label:"Si ton budget est plus serré"},{href:"/guides/neuf-ou-reconditionne",label:"Neuf ou reconditionné ?"}],
  },
  {
    slug:"samsung-galaxy-a-ou-s", label:"Samsung Galaxy A ou S", title:"Samsung Galaxy A ou Galaxy S : lequel choisir ?",
    description:"Comprends les différences entre les Galaxy A et Galaxy S : puissance, appareil photo, autonomie, suivi et prix. Compare les modèles exacts avant d’acheter.",
    intro:"Les Galaxy A et Galaxy S ne visent pas tous le même usage. La famille A couvre notamment les smartphones de prix accessible et de milieu de gamme ; la famille S regroupe des modèles orientés haut de gamme, dont les variantes FE, Plus et Ultra selon les générations. Le prix et la qualité réelle dépendent du modèle et de son âge.",
    sections:[
      {title:"Galaxy A : pour les besoins quotidiens",text:"Si tu utilises surtout les messages, le GPS et les réseaux sociaux, un Galaxy A peut suffire. Compare sa fluidité et son stockage, mais aussi la date de fin du suivi de sécurité. Les modèles A ne disposent pas tous des mêmes caractéristiques."},
      {title:"Galaxy S : lorsque les usages deviennent exigeants",text:"Pour des photos difficiles, une meilleure vidéo ou des jeux exigeants, compare les Galaxy S et leurs variantes précises. Ne suppose pas qu’un ancien S surpasse automatiquement un A récent : écran, batterie et suivi peuvent évoluer différemment."},
      {title:"Neuf A ou ancien S reconditionné ?",text:"À prix proche, compare le rendu photo et vidéo dans les tests et la capacité de stockage. Vérifie la batterie de l’exemplaire reconditionné : une durée mesurée sur un téléphone neuf n’est pas sa durée garantie. Regarde aussi l’échéance restante des correctifs."},
    ],
    checklist:["Compare la génération et le modèle exact, pas seulement la lettre A ou S.","Les variantes FE, Plus ou Ultra n’ont pas nécessairement les mêmes caméras ni le même format.","Vérifie le prix total et l’état de la variante proposée chez le vendeur."],
    links:[{href:"/catalogue?marque=samsung&gamme=samsung-a",label:"Explorer les Galaxy A"},{href:"/catalogue?marque=samsung&gamme=samsung-s",label:"Explorer les Galaxy S"},{href:"/meilleurs-smartphones/400",label:"Comparer les offres à 400 €"},{href:"/guides/neuf-ou-reconditionne",label:"Comparer les états d’achat"}],
  },
  {
    slug:"smartphone-autonomie-moins-500-euros", label:"Autonomie à moins de 500 €", title:"Quel smartphone tient longtemps à moins de 500 € ?",
    description:"Compare des smartphones endurants sous 500 € : autonomie mesurée, capacité de batterie, recharge et limites des tests en usage quotidien.",
    intro:"Une grosse batterie ne garantit pas la meilleure autonomie. L’écran, la puce, la connexion et les usages font aussi varier la consommation. Sous 500 €, distingue l’endurance mesurée, la capacité annoncée et la rapidité de recharge.",
    sections:[
      {title:"Comparer des mesures comparables",text:"Une durée selon l’étiquette énergie européenne repose sur un protocole précis. Elle n’est pas une promesse d’heures d’écran. Compare les mesures obtenues selon le même protocole et consulte les essais en situation réelle lorsqu’ils existent."},
      {title:"Choisir selon ton utilisation",text:"Le GPS, les jeux, les appels vidéo et le partage de connexion consomment davantage qu’une consultation occasionnelle des messages. Une recharge rapide peut réduire le temps passé près d’une prise, sans augmenter l’autonomie entre deux charges."},
      {title:"Attention en reconditionné",text:"Le résultat d’un test sur un exemplaire neuf ne renseigne pas sur la santé de l’exemplaire vendu. Demande si la batterie a été changée et quelles conditions sont prévues par le vendeur."},
    ],
    checklist:["Compare le même type de mesure, sans mélanger les protocoles.","Vérifie l’état de la batterie, le chargeur compatible et les conditions du vendeur.","Place l’autonomie en première priorité si tu passes de longues heures loin d’une prise."],
    budget:500,priority:"autonomie",links:[{href:"/meilleurs-smartphones/500",label:"Toutes les offres jusqu’à 500 €"},{href:"/meilleurs-smartphones/400",label:"Sélection jusqu’à 400 €"},{href:"/couverture",label:"Comment les données sont vérifiées"}],
  },
  {
    slug:"smartphone-compact", label:"Smartphone compact", title:"Comment choisir un smartphone compact et maniable ?",
    description:"Compare les smartphones faciles à utiliser à une main : largeur, poids, épaisseur et compromis sur la taille d’écran et l’autonomie.",
    intro:"La diagonale d’écran ne dit pas tout de la prise en main. La largeur et le poids du téléphone sont des repères importants, auxquels s’ajoutent la forme des bords, l’épaisseur et la coque. Un modèle moins large peut être plus agréable pour répondre à une main." ,
    sections:[
      {title:"Largeur du téléphone",text:"Regarde les dimensions extérieures sur la fiche, et pas seulement les pouces de l’écran. Pense à l’épaisseur supplémentaire d’une coque et à la facilité d’accès au bord opposé avec le pouce."},
      {title:"Poids et durée d’usage",text:"Le poids annoncé est utile si tu lis longtemps ou filmes à bout de bras. Un appareil compact peut pourtant être assez lourd selon sa construction."},
      {title:"Compromis sur l’écran et la batterie",text:"Un petit gabarit peut demander des compromis sur la surface d’affichage ou la capacité de batterie. Un format à clapet se replie pour rentrer en poche, mais l’appareil déplié n’est pas nécessairement compact à utiliser."},
    ],
    checklist:["Regarde largeur, poids et épaisseur avec la variante exacte.","Vérifie lisibilité et endurance si tu lis beaucoup sur ton téléphone.","Choisis le format compact dans le questionnaire complet si ce critère est indispensable."],
    links:[{href:"/trouver",label:"Choisir le format compact dans le questionnaire"},{href:"/catalogue/pliables",label:"Découvrir les formats pliables"},{href:"/meilleurs-smartphones",label:"Explorer les guides par budget"}],
  },
  {
    slug:"smartphone-video-moins-800-euros", label:"Vidéo à moins de 800 €", title:"Quel smartphone choisir pour filmer à moins de 800 € ?",
    description:"Compare les smartphones vidéo sous 800 € : stabilisation, mise au point, son, cadence et stockage, en tenant compte des essais et des prix relevés.",
    intro:"Filmer une scène immobile, marcher en enregistrant ou faire un vlog sont des besoins différents. Sous 800 €, compare les tests de vidéo dans les situations qui t’intéressent au lieu de choisir uniquement selon la définition 4K ou 8K." ,
    sections:[
      {title:"Stabilisation et mise au point",text:"Regarde les essais en marchant et en changeant de zoom. La stabilisation optique est une caractéristique utile, sans garantir le résultat de chaque mode d’enregistrement. La mise au point doit aussi suivre le sujet."},
      {title:"Caméras, cadence et son",text:"Vérifie les modes réellement disponibles à la définition et à la cadence choisies, caméra arrière et avant si tu fais des vlogs. Écoute également le rendu de la voix et des bruits ambiants."},
      {title:"Stockage et longues prises",text:"Les vidéos de haute définition peuvent prendre beaucoup de place et consommer de l’énergie. Un essai court en bonne lumière ne prouve pas l’absence de chauffe ou de limites lors d’une longue prise."},
    ],
    checklist:["Consulte des tests qui montrent les plans filmés et les conditions.","Vérifie le stockage de l’offre exacte, surtout si tu filmes souvent.","Place la vidéo en premier dans tes priorités et vérifie aussi la batterie."],
    budget:800,criterion:"Capture vidéo",priority:"video",examples:["apple-iphone-13-pro","apple-iphone-14-pro","apple-iphone-15-pro","google-pixel-8","samsung-galaxy-s24-fe"],
    links:[{href:"/meilleurs-smartphones/800",label:"Les offres jusqu’à 800 €"},{href:"/meilleurs-smartphones/400-800",label:"Comparer la tranche 400–800 €"},{href:"/guides/smartphone-photo-moins-400-euros",label:"Si tu privilégies plutôt la photo"}],
  },
  {
    slug:"neuf-ou-reconditionne", label:"Neuf ou reconditionné", title:"Smartphone neuf ou reconditionné : comment choisir ?",
    description:"Compare le neuf et le reconditionné sans mauvaise surprise : prix total, origine, état de batterie, stockage, garantie et suivi logiciel.",
    intro:"Un smartphone neuf et un smartphone reconditionné ne se comparent pas seulement par leur prix. Pour départager les offres, compare la même variante, l’état de l’appareil, la batterie et les garanties réellement proposées." ,
    sections:[
      {title:"Comparer le même appareil",text:"Note la capacité de stockage, le modèle et la variante régionale exacte. Compare ensuite le coût final, livraison et frais obligatoires inclus lorsqu’ils sont connus, ainsi que l’état indiqué par le vendeur."},
      {title:"Inspecter la batterie et les fonctions",text:"Un grade esthétique ne décrit pas nécessairement la santé de la batterie. Demande les informations et conditions écrites au vendeur. Vérifie les caméras avant et arrière, l’écran, la charge et la possibilité de passer un appel."},
      {title:"Vérifier le suivi, l’origine et les conditions",text:"Regarde la durée restante des correctifs de sécurité. En achat entre particuliers, demande la facture si disponible, vérifie la cohérence du numéro IMEI avec la boîte si elle est présentée comme d’origine, et assure-toi que les comptes et verrous d’activation précédents ont été retirés. Vérifie les conditions applicables au vendeur professionnel ou particulier."},
    ],
    checklist:["Compare à état, capacité et frais équivalents quand c’est possible.","Ne confonds pas reconditionnement professionnel et occasion entre particuliers.","Teste les fonctions essentielles avant l’achat si possible ; aucun contrôle unique ne garantit l’origine de l’appareil."],
    links:[{href:"/catalogue?offre=neuf",label:"Explorer les offres neuves"},{href:"/catalogue?offre=reconditionne",label:"Explorer les offres reconditionnées"},{href:"/meilleurs-smartphones",label:"Trouver un budget adapté"}],
  },
];

export const editorialGuideHref = (slug: string) => `/guides/${slug}`;
export const resolveEditorialGuide = (slug: string) => EDITORIAL_GUIDES.find(g => g.slug === slug) ?? null;

export const BUDGET_EDITORIAL: Readonly<Record<string, { description?: string; intro?: string; tips: readonly string[]; links: readonly GuideLink[] }>> = {
  "300": { description:"Quel smartphone choisir à 300 € ? Départage photo, fluidité, autonomie et suivi logiciel, puis compare les offres neuves et reconditionnées relevées en France.",intro:"À 300 €, tu peux comparer un appareil neuf pour les tâches quotidiennes avec un modèle plus ambitieux de génération précédente. Choisis selon la qualité photo utile, la batterie et le temps de suivi restant, sans forcément dépenser tout ton budget.",tips:["Pour des photos en intérieur, lis les essais sur le rendu et la mise au point plutôt que le nombre de mégapixels.","Si tu utilises souvent le GPS ou la vidéo, compare l’autonomie et la lisibilité de l’écran en extérieur.","Vérifie la capacité exacte, le montant final et l’état de la batterie en reconditionné."],links:[{href:"/guides/smartphone-photo-moins-400-euros",label:"Photo à budget contenu"},{href:"/guides/neuf-ou-reconditionne",label:"Neuf ou reconditionné ?"}]},
  "400": {description:"Meilleurs smartphones à 400 € : compare photo, vidéo, jeux et autonomie, en neuf ou reconditionné. Choisis selon les tests publiés et les prix relevés.",intro:"À 400 €, le choix entre milieu de gamme neuf et ancien haut de gamme reconditionné mérite une vraie comparaison. Un modèle peut être meilleur pour la photo, un autre pour l’autonomie ou la durée de suivi : le résultat dépend de ton usage.",tips:["Si la photo est prioritaire, compare le rendu de nuit, des sujets en mouvement et la présence d’un téléobjectif utile. Une grosse batterie ne suffit pas à départager les appareils photo.","Pour filmer, consulte les essais de stabilisation, de mise au point et de son, pas seulement la définition annoncée.","L’état de la batterie d’un appareil reconditionné peut être différent de l’exemplaire neuf testé. Vérifie le coût final et les conditions du vendeur."],links:[{href:"/guides/smartphone-photo-moins-400-euros",label:"Choisir un photophone sous 400 €"},{href:"/guides/samsung-galaxy-a-ou-s",label:"Galaxy A ou Galaxy S ?"},{href:"/guides/smartphone-autonomie-moins-500-euros",label:"Autonomie à budget contenu"}]},
  "400-800": {tips:["Prise en main : compare la largeur et le poids des téléphones si tu utilises souvent ton smartphone d’une seule main.","En vidéo, les essais de mise au point et de stabilité en mouvement aident à départager deux modèles de prix proche.","Si le format pliable t’intéresse, compare-le séparément : son ergonomie et son prix répondent à d’autres besoins."],links:[{href:"/guides/smartphone-video-moins-800-euros",label:"Choisir un smartphone pour filmer"},{href:"/guides/smartphone-compact",label:"Choisir un format maniable"},{href:"/guides/neuf-ou-reconditionne",label:"Vérifier une offre reconditionnée"}]},
};

/** Exemples éditoriaux non classés : données exactes, avis déjà relus, prix actuels ou datés selon les fonctions existantes.
 * Ce n'est pas un podium ni une modification de la logique de recommandation. Les exemples sans preuve sont masqués. */
export function editorialExamples(guide: EditorialGuide, models: CandidateModel[], today: Date) {
  if (!guide.budget || !guide.criterion || !guide.examples) return [];
  const answers: Answers = { budget: guide.budget, conditions: ["neuf","reconditionne"], priorities:[guide.priority ?? "prix"], os:"any" };
  return guide.examples.flatMap(id => {
    const model = models.find(m => m.id === id);
    const review = approvedReview(id);
    const section = review?.sections.find(s => s.label === guide.criterion);
    if (!model || !section || !review?.sources.length) return [];
    const fresh = admissibleEntries(answers, [model], today).filter(e=> e.config.storage_gb>0);
    const dated = datedEntries(answers,[model],today).filter(e=>e.config.storage_gb>0);
    const pool = fresh.length ? fresh : dated;
    const exact = [...pool].sort((a,b)=>a.total-b.total || a.config.storage_gb-b.config.storage_gb)[0];
    if (!exact) return [];
    return [{ entry:exact, observation:exact.dated?.observedAt ?? exact.offer.checked_at, text:section.text, sources:review.sources }];
  });
}
export function editorialResultHref(guide: EditorialGuide) {
  if (!guide.budget || !guide.priority) return null;
  return `/resultats?${toParams({ budget:guide.budget, conditions:["neuf","reconditionne"], priorities:[guide.priority], os:"any" }).toString()}`;
}
