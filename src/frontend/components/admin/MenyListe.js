import { ukedager, formaterPris } from "@/src/frontend/lib/format";
import classes from "./MenyListe.module.css";

function MenyListe({ tittel, retter, plan }) {
  // ukedag (1–5) med rettene som er satt opp den dagen
  const dager = [1, 2, 3, 4, 5].map((nummer) => ({
    nummer: nummer,
    navn: ukedager[nummer - 1],
    retter: plan
      .filter((rad) => rad.weekday === nummer)
      .map((rad) => retter.find((rett) => rett.id === rad.itemId)),
  }));

  return (
    <section className={classes.liste}>
      <h2>{tittel}</h2>
      {dager.map((dag) => (
        <div key={dag.nummer} className={classes.dag}>
          <h3 className={classes.dagNavn}>{dag.navn}</h3>
          {dag.retter.length === 0 && (
            <p className={classes.tom}>Ingen retter</p>
          )}
          <ul className={classes.retter}>
            {dag.retter.map((rett) => (
              <li key={rett.id} className={classes.rett}>
                <div className={classes.info}>
                  <p className={classes.navn}>{rett.name}</p>
                  {rett.allergens.length > 0 && (
                    <p className={classes.allergener}>
                      Inneholder:{" "}
                      {rett.allergens
                        .map((allergen) => allergen.name)
                        .join(", ")}
                    </p>
                  )}
                </div>
                <p className={classes.pris}>{formaterPris(rett.price)} kr</p>
                <div className={classes.knapper}>
                  <button type="button">Endre</button>
                  <button type="button">Slett</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default MenyListe;
