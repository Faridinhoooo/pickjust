// Ne transmet que des identifiants de campagne publics choisis par GuidePhone.
// Ne jamais copier la query string (elle peut contenir des données personnelles).
const campaigns = new Set(["guidephone_qa","guidephone_intro","guidephone_iphone","guidephone_daily","guidephone_comparateur","guidephone_esim"]);
export function audienceCampaign(search: string): {campaign_source?: string; campaign_medium?: string; campaign_name?: string} {
  const params = new URLSearchParams(search);
  const read = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  const source = read("utm_source");
  const medium = read("utm_medium");
  const name = read("utm_campaign");
  if (!(source === "tiktok" && (medium === "paid_social" || medium === "organic_social")) &&
      !(source === "snapchat" && (medium === "paid_social" || medium === "organic_social"))) return {};
  if (!campaigns.has(name)) return {};
  return {campaign_source: source, campaign_medium: medium, campaign_name: name};
}

// La balise GA4 lit également la provenance depuis page_location. Reconstruire
// la seule URL d'entrée à partir des trois valeurs vérifiées, sans modifier
// l'adresse affichée ni transmettre une query arbitraire.
export function campaignLandingLocation(pageLocation: string, campaign: ReturnType<typeof audienceCampaign>): string {
  const {campaign_source, campaign_medium, campaign_name} = campaign;
  if (!campaign_source || !campaign_medium || !campaign_name) return pageLocation;
  const query = new URLSearchParams({utm_source: campaign_source, utm_medium: campaign_medium, utm_campaign: campaign_name});
  return pageLocation + "?" + query.toString();
}
