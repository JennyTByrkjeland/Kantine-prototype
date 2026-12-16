import { hentAllergener } from "@/src/frontend/lib/hentMeny";
import NyAllergen from "@/src/frontend/components/admin/NyAllergen";
import classes from "./page.module.css";

// Siden lages på nytt ved hver visning, så lista alltid viser det som ligger i databasen nå
export const dynamic = "force-dynamic";

async function AllergenerPage() {
    const allergener = await hentAllergener();

    return (
        <main className={classes.side}>
            <h1>Allergener</h1>
            <NyAllergen />
            <p>{allergener.length} totalt</p>
            <ul className={classes.liste}>
                {allergener.map((allergen) => (
                    <li key={allergen.id} className={classes.allergen}>
                        <span className={classes.navn}>{allergen.name}</span>
                        <span>{allergen.description}</span>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default AllergenerPage;
