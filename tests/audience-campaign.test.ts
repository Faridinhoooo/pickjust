import { describe, expect, it } from "vitest";
import { audienceCampaign, campaignLandingLocation } from "../src/lib/audienceCampaign";
describe("Attribution GuidePhone limitée aux campagnes publiques", () => {
  it("reconnaît la campagne TikTok payante sans transmettre les autres paramètres", () => {
    expect(audienceCampaign("?utm_source=tiktok&utm_medium=paid_social&utm_campaign=guidephone_qa&test_private=excluded")).toEqual({
      campaign_source: "tiktok", campaign_medium: "paid_social", campaign_name: "guidephone_qa"
    });
  });
  it("reconstruit uniquement les trois valeurs de campagne dans une URL d'entrée", () => {
    const location = "https://guidephone.fr/";
    const campaign = audienceCampaign("?utm_source=tiktok&utm_medium=paid_social&utm_campaign=guidephone_qa&test_private=excluded");
    expect(campaignLandingLocation(location, campaign)).toBe(location+"?utm_source=tiktok&utm_medium=paid_social&utm_campaign=guidephone_qa");
    expect(campaignLandingLocation("https://guidephone.fr/catalogue", {})).toBe("https://guidephone.fr/catalogue");
  });
  it("reconnaît Snapchat organique", () => {
    expect(audienceCampaign("?utm_source=snapchat&utm_medium=organic_social&utm_campaign=guidephone_intro")).toEqual({
      campaign_source: "snapchat", campaign_medium: "organic_social", campaign_name: "guidephone_intro"
    });
  });
  it.each(["", "?utm_source=tiktok&utm_medium=paid_social&utm_campaign=arbitrary@example.com",
    "?utm_source=unknown&utm_medium=paid_social&utm_campaign=guidephone_qa",
    "?utm_source=tiktok&utm_medium=secret&utm_campaign=guidephone_qa",
    "?utm_source=tiktok&utm_source=snapchat&utm_medium=paid_social&utm_campaign=guidephone_qa",
    "?utm_source=tiktok&utm_medium=paid_social&utm_campaign=guidephone_qa&utm_campaign=other",
    "?utm_source=tiktok&utm_campaign=guidephone_qa"])("ignore les paramètres absents, ambigus ou non autorisés : %s", search => {
      expect(audienceCampaign(search)).toEqual({});
    });
});
