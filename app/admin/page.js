import NyRett from "@/src/frontend/components/admin/NyRett";
import MenyListe from "@/src/frontend/components/admin/MenyListe";
import { retter, retterPlan } from "@/src/frontend/lib/testdata";

function AdminPage() {
  return (
    <main>
      <h1>Rediger meny</h1>
      <NyRett />
      <MenyListe retter={retter} plan={retterPlan} />
    </main>
  );
}

export default AdminPage;

