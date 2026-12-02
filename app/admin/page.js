import NyRett from "@/src/frontend/components/admin/NyRett";
import MenyListe from "@/src/frontend/components/admin/MenyListe";
import AlleRetter from "@/src/frontend/components/admin/AlleRetter";
import { retter, retterPlan, hotSnacks, hotSnackPlan } from "@/src/frontend/lib/testdata";

function AdminPage() {
  return (
    <main>
      <h1>Rediger meny</h1>
      <NyRett />
      <MenyListe tittel="Menyen nå" retter={retter} plan={retterPlan} />
      <MenyListe tittel="Hot Snacks" retter={hotSnacks} plan={hotSnackPlan} />
      <AlleRetter tittel="Alle retter" retter={retter} />
    </main>
  );
}

export default AdminPage;
