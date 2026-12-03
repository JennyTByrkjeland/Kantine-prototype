import Header from "@/src/frontend/components/skjerm/Header";
import Retter from "@/src/frontend/components/skjerm/Retter";
import Seksjon from "@/src/frontend/components/skjerm/Seksjon";
import Ukesmeny from "@/src/frontend/components/skjerm/Ukesmeny";
import AutoRefresh from "@/src/frontend/components/skjerm/AutoRefresh";
import { hentRetter, hentRetterPlan, hentHotSnacks, hentHotSnackPlan, hentUkensPlan } from "@/src/frontend/lib/hentMeny";
import { ukedager } from "@/src/frontend/lib/format";
import classes from "./page.module.css";

// Siden lages på nytt ved hver visning, ellers står dagen fast i produksjon
export const dynamic = "force-dynamic";

async function SkjermPage() {
  const retter = await hentRetter();
  const retterPlan = await hentRetterPlan();
  const hotSnacks = await hentHotSnacks();
  const hotSnackPlan = await hentHotSnackPlan();
  const ukensPlan = await hentUkensPlan();
  // Database: 1 = mandag ... 7 = søndag. getDay() gir 0 for søndag, derfor || 7
  const idag = new Date().getDay() || 7;

  const dagensMeny = retterPlan
    .filter((rad) => rad.weekday === idag)
    .map((rad) => retter.find((rett) => rett.id === rad.itemId));

  const dagensHotSnacks = hotSnackPlan
    .filter((rad) => rad.weekday === idag)
    .map((rad) => hotSnacks.find((snack) => snack.id === rad.itemId));

  const ukeoversikt = [1, 2, 3, 4, 5].map((nummer) => ({
    dag: ukedager[nummer - 1],
    retter:
      ukensPlan
        .filter((rad) => rad.weekday === nummer)
        .map((rad) => retter.find((rett) => rett.id === rad.itemId)),
  }));

  return (
    <main className={classes.skjerm}>
      <AutoRefresh sekunder={60} />
      <Header />
      <div className={classes.kolonner}>
        <div className={classes.kolonne}>
          <Seksjon tittel="Dagens meny">
            <Retter retter={dagensMeny} />
          </Seksjon>
          <Seksjon tittel="Hot Snacks">
            <Retter
              retter={dagensHotSnacks}
              tomTekst="Ingen Hot Snacks i dag"
            />
          </Seksjon>
        </div>
        <div className={classes.kolonne}>
          <Seksjon tittel="Ukens meny">
            <Ukesmeny dager={ukeoversikt} />
          </Seksjon>
        </div>
      </div>
    </main>
  );
}

export default SkjermPage;
