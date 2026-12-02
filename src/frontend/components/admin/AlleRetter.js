import { formaterPris } from "@/src/frontend/lib/format";
import classes from "./AlleRetter.module.css";

function AlleRetter({ tittel, retter }) {
  // Kopi av lista, sortert alfabetisk ("nb" gjør at Æ, Ø og Å havner riktig)
  const sortert = [...retter].sort((rettA, rettB) =>
    rettA.name.localeCompare(rettB.name, "nb")
  );

  return (
    <section className={classes.boks}>
      <div className={classes.topp}>
        <h2>{tittel}</h2>
        <p className={classes.antall}>{retter.length} totalt</p>
      </div>
      {sortert.length === 0 && (
        <p className={classes.tom}>Ingen retter i databasen</p>
      )}
      <ul className={classes.liste}>
        {sortert.map((rett) => (
          <li key={rett.id} className={classes.rett}>
            <div className={classes.info}>
              <p className={classes.navn}>{rett.name}</p>
              {rett.allergens.length > 0 && (
                <p className={classes.allergener}>
                  Inneholder:{" "}
                  {rett.allergens.map((allergen) => allergen.name).join(", ")}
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
    </section>
  );
}

export default AlleRetter;
