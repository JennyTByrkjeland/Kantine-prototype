import NyRett from "@/src/frontend/components/admin/NyRett";
import MenyListe from "@/src/frontend/components/admin/MenyListe";
import AlleRetter from "@/src/frontend/components/admin/AlleRetter";
import { hentRetter, hentRetterPlan, hentHotSnacks, hentHotSnackPlan, hentAllergener } from "@/src/frontend/lib/hentMeny";

async function AdminPage() {
  const retter = await hentRetter();
  const retterPlan = await hentRetterPlan();
  const hotSnacks = await hentHotSnacks();
  const hotSnackPlan = await hentHotSnackPlan();
  // Allergenene til avkrysningsboksene i Ny rett (live fra databasen)
  const allergener = await hentAllergener();
  return (
    <main>
      <h1>Rediger meny</h1>
      <NyRett allergener={allergener} />
      <MenyListe tittel="Dagens meny" retter={retter} plan={retterPlan} />
      <MenyListe tittel="Hot Snacks" retter={hotSnacks} plan={hotSnackPlan} />
      <AlleRetter tittel="Alle retter" retter={retter} />
    </main>
  );
}
  // lista viser som det som ligger i databasen
export const dynamic = "force-dynamic";

export default AdminPage;
