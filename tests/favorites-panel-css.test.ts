import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Panneau Favoris : le dimensionnement du header exclut le dialogue", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  it("affecte les 36 px aux seuls boutons et conserve un panneau adapté au viewport", () => {
    expect(css).toMatch(/\.pj-header\s*>\s*div:last-child\s*>\s*button\s*\{[^}]*width:\s*36px;[^}]*height:\s*36px/);
    expect(css).not.toMatch(/\.pj-header\s*>\s*div:last-child\s*>\s*\*/);
    expect(css).toMatch(/\.pj-saved-panel\s*\{[^}]*width:min\(100vw,435px\);height:100vh;height:100dvh/);
  });
});
