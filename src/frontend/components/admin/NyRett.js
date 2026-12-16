"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Rett from "@/src/frontend/components/skjerm/Rett";
import classes from "./NyRett.module.css";

function NyRett({ allergener }) {
  const [navn, setNavn] = useState("");
  const [pris, setPris] = useState("");
  const [beskrivelse, setBeskrivelse] = useState("");
  const [valgteAllergener, setValgteAllergener] = useState([]);
  const [feil, setFeil] = useState("");
  const router = useRouter();

  function endreNavnHandler(event) {
    setNavn(event.target.value);
  }

  function endrePrisHandler(event) {
    setPris(event.target.value);
  }

  function endreBeskrivelseHandler(event) {
    setBeskrivelse(event.target.value);
  }

  // Kryss av: legg id-en til lista. kryss bort: fjern id-en fra lista.
  function endreAllergenHandler(id) {
    if (valgteAllergener.includes(id)) {
      setValgteAllergener(valgteAllergener.filter((valgt) => valgt !== id));
    } else {
      setValgteAllergener([...valgteAllergener, id]);
    }
  }

  function avbrytHandler() {
    setNavn("");
    setPris("");
    setBeskrivelse("");
    setValgteAllergener([]);
  }

  async function lagreHandler(event) {
    event.preventDefault();
    setFeil("");

    //Sender den nye retten til backend. Prisen må være et tall, ikke tekst.
    const svar = await fetch("/api/admin/dishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: navn,
        description: beskrivelse,
        price: Number(pris),
        allergenIds: valgteAllergener,
      }),
    });

    if (!svar.ok) {
      setFeil("Kunne ikke lagre retten. Prøv igjen.");
      return;
    }

    // Tømmer skjemaet og henter siden på nytt
    avbrytHandler();
    router.refresh();
  }

  return (
    <div className={classes.nyRett}>
      <form className={classes.form} onSubmit={lagreHandler}>
        <p>
          <label htmlFor="navn">Navn på retten</label>
          <input
            type="text"
            id="navn"
            required
            value={navn}
            onChange={endreNavnHandler}
          />
        </p>
        <p>
          <label htmlFor="pris">Pris (kr)</label>
          <input
            type="number"
            id="pris"
            required
            min={0.01}
            step={0.01}
            value={pris}
            onChange={endrePrisHandler}
          />
        </p>
        <p>
          <label htmlFor="beskrivelse">Beskrivelse (valgfritt)</label>
          <textarea
            id="beskrivelse"
            value={beskrivelse}
            onChange={endreBeskrivelseHandler}
          />
        </p>
        <fieldset className={classes.allergener}>
          <legend>Allergener</legend>
          {allergener.map((allergen) => (
            <label key={allergen.id} className={classes.allergen}>
              <input
                type="checkbox"
                checked={valgteAllergener.includes(allergen.id)}
                onChange={() => endreAllergenHandler(allergen.id)}
              />
              {allergen.name}
            </label>
          ))}
        </fieldset>
        {feil && <p className={classes.feil}>{feil}</p>}
        <p className={classes.actions}>
          <button type="button" onClick={avbrytHandler}>
            Avbryt
          </button>
          <button type="submit">Lagre</button>
        </p>
      </form>

      <h2>Forhåndsvisning</h2>
      <ul className={classes.forhandsvisning}>
        <Rett
          navn={navn}
          pris={pris}
          allergener={allergener
            .filter((allergen) => valgteAllergener.includes(allergen.id))
            .map((allergen) => allergen.name)}
        />
      </ul>
    </div>
  );
}

export default NyRett;
