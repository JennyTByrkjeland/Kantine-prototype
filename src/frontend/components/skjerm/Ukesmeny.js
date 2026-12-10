import classes from "./Ukesmeny.module.css";
import { formaterPris, lagAllergenTekst } from "@/src/frontend/lib/format";

function Ukesmeny({ dager }) {
  // Fredag og helg: ingen flere dager igjen denne uka
  if (dager.length === 0) {
    return <p className={classes.tom}>Ny meny kommer mandag</p>;
  }
  return (
    <ul className={classes.uke}>
      {dager.map((rad) => (
        <li key={rad.dag} className={classes.dag}>
          <span className={classes.navn}>{rad.dag}</span>
          <div className={classes.retter}>
            {rad.retter.length === 0 && <p className={classes.tom}>-</p>}
            {rad.retter.map((rett) => (
              <div key={rett.id}>
                <p className={classes.linje}>
                  <span>{rett.name}</span>
                  <span>{formaterPris(rett.price)} kr</span>
                </p>
                {rett.allergens.length > 0 && (
                  <p className={classes.allergener}>
                    Inneholder: {lagAllergenTekst(rett.allergens)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Ukesmeny;
