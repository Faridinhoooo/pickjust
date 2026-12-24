"use client";

import { useState } from "react";
import s from "./travel.module.css";
import { SIMBYE_CODE } from "@/lib/esim";

// Confirmation écrite de Simbye. Aucun tarif déduit avant validation du flux.
export default function Voucher(){
  const [message,setMessage]=useState("");
  async function copy(){
    try {
      await navigator.clipboard.writeText(SIMBYE_CODE);
      setMessage("Code copié");
    } catch {
      setMessage("Sélectionne le code pour le copier.");
    }
  }
  return <aside id="conditions-simbye" className={s.voucher} aria-label="Code partenaire Simbye">
    <div>
      <small>Simbye · Partenaire affilié</small>
      <h2><strong className="simbye-promo-discount">−15 %</strong><span>sur toutes les eSIM Simbye</span></h2>
      <p>Hors numéros de téléphone et recharges de portefeuille. Non cumulable avec un autre code.</p>
      <p>GuidePhone peut toucher une commission si tu utilises ce code, même sans passer par un lien.</p>
    </div>
    <div>
      <button type="button" onClick={copy} aria-label={`Copier le code ${SIMBYE_CODE}`}><b>{SIMBYE_CODE}</b> Copier</button>
      <small role="status">{message}</small>
    </div>
  </aside>;
}
