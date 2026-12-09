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
  
  const ukeoversikt = [1, 2, 3, 4, 5].map((nummer) => ({
    dag: ukedager[nummer - 1],
    retter: data.weeklyDishes.filter((rett) => rett.weekday === nummer),
  }));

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
