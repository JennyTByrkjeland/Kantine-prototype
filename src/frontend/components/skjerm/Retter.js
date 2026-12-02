import Rett from "./Rett";
import { formaterPris } from "@/src/frontend/lib/format";
import classes from "./Retter.module.css";

function Retter({ retter, tomTekst = "Ingen meny i dag" }) {
  //console.log("Henter meny", new Date().toLocaleTimeString("nb-NO"));

  if (retter.length === 0) {
    return <p className={classes.tom}>{tomTekst}</p>;
  }

  return (
    <ul className={classes.retter}>
      {retter.map((rett) => (
        <Rett
          key={rett.id}
          navn={rett.name}
          pris={formaterPris(rett.price)}
          allergener={rett.allergens.map((allergen) => allergen.name)}
        />
      ))}
    </ul>
  );
}

export default Retter;
