"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import classes from "./NyAllergen.module.css";

// Skjema for å legge til et nytt allergen. Sender til backend (POST /api/admin/allergens.)
function NyAllergen() {
    const router = useRouter();
    const [navn, setNavn] = useState("");
    const [beskrivelse, setBeskrivelse] = useState("");
    const [feil, setFeil] = useState("");

    async function lagre(event) {
        // Hindrer at nettleseren laster hele siden på nytt 
        event.preventDefault();
        setFeil("");

        // I nettleseren finnes ikke API_URL, men vi er på samme server, så "/api/..." holder
        const svar = await fetch("/api/admin/allergens", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: navn, description: beskrivelse}),
        });

        if (!svar.ok) {
            setFeil("Kunne ikke lagre allergenet. Prøv igjen");
            return;
        }

        // Tømmer skjemaet og henter lista på nytt fra databasen
        setNavn("");
        setBeskrivelse("");
        router.refresh();
    }

    return (
        <form className={classes.skjema} onSubmit={lagre}>
            <h2>Nytt allergen</h2>
            <label className={classes.felt}>
                Navn
                <input value={navn} onChange={(event) => setNavn(event.target.value)} required />
            </label>
            <label className={classes.felt}>
                Beskrivelse
                <textarea value={beskrivelse} onChange={(event) => setBeskrivelse(event.target.value)} required />
            </label>
            {feil && <p className={classes.feil}>{feil}</p>}
            <button type="submit" className={classes.knapp}>Lagre</button>
        </form>
    );
}

export default NyAllergen;
