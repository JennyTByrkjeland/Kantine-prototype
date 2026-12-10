import Header from "@/src/frontend/components/skjerm/Header";
import Retter from "@/src/frontend/components/skjerm/Retter";
import Seksjon from "@/src/frontend/components/skjerm/Seksjon";
import Ukesmeny from "@/src/frontend/components/skjerm/Ukesmeny";
import AutoRefresh from "@/src/frontend/components/skjerm/AutoRefresh";
import { hentSkjermData } from "@/src/frontend/lib/hentMeny";
import { ukedager } from "@/src/frontend/lib/format";
import classes from "./page.module.css";

// Siden lages på nytt ved hver visning, ellers står dagen fast i produksjon
export const dynamic = "force-dynamic";

async function SkjermPage() {
  // Alt skjerm trenger kommer fra backend (/api). Backend har allerede funnet dagens retter.
  const data = await hentSkjermData();

  // ukens meny: bare dagene etter i dag (data.weekday = dagens ukedag fra backend, 1 = mandag)
  const ukeoversikt = [];
  for (let nummer = data.weekday + 1; nummer <= 5; nummer++) {
    ukeoversikt.push({
      dag: ukedager[nummer - 1],
      retter: data.weeklyDishes.filter((rett) => rett.weekday === nummer),
    });
  }

  return (
    <main className={classes.skjerm}>
      <AutoRefresh sekunder={60} />
      <Header />
      <div className={classes.kolonner}>
        <div className={classes.kolonne}>
          <Seksjon tittel="Dagens meny">
            <Retter retter={data.todaysDishes} />
          </Seksjon>
          <Seksjon tittel="Hot Snacks">
            <Retter
              retter={data.todaysSnacks}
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
