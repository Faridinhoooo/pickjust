import { describe, expect, it } from "vitest";
import { HTML_LIMITED_BOT_UA_RE } from "next/dist/shared/lib/router/utils/html-bots";
import nextConfig from "../next.config";

const SNAP = "Snap URL Preview Service; bot; snapchat; https://developers.snap.com/robots";

describe("Aperçus des liens sociaux", () => {
  it("conserve exactement la liste limitée de Next et ajoute le robot Snapchat", () => {
    const bots = nextConfig.htmlLimitedBots!;
    expect(bots.source).toBe(HTML_LIMITED_BOT_UA_RE.source + "|\\bSnap URL Preview Service\\b");
    expect(bots.flags).toBe(HTML_LIMITED_BOT_UA_RE.flags);
    expect(bots.test(SNAP)).toBe(true);
    for (const ua of ["Twitterbot/1.0", "facebookexternalhit/1.1", "WhatsApp/2.24", "Google-InspectionTool/1.0", "Googlebot/2.1", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Snapchat/13.0", "Mozilla/5.0 Chrome/140.0 Safari/537.36"]) {
      expect(bots.test(ua)).toBe(HTML_LIMITED_BOT_UA_RE.test(ua));
    }
  });
});
