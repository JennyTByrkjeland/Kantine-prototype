// alt som henter menydata er samlet her.

import {
  retter,
  retterPlan,
  ukensPlan,
  hotSnacks,
  hotSnackPlan,
  lagSkjermTestdata,
  allergener,
} from "./testdata";

// True uten backend, false med backend (settes i .env)
const brukTestdata = process.env.BRUK_TESTDATA === "true";

export async function hentRetter() {
  return retter;
}

export async function hentRetterPlan() {
  return retterPlan;
}

export async function hentHotSnacks() {
  return hotSnacks;
}

export async function hentHotSnackPlan() {
  return hotSnackPlan;
}

export async function hentUkensPlan() {
  return ukensPlan;
}

// Skjermen: henter alt den trenger fra backend
export async function hentSkjermData() {
  //Uten database: bruk testdata i stedet for å hente fra backend
  if (brukTestdata) {
    return lagSkjermTestdata();
  }
  const svar = await fetch(`${process.env.API_URL}/api`, { cache: "no-store" });

  if (!svar.ok) {
    throw new Error("Kunne ikke hente menyen fra backend");
  }

  return svar.json();
}

// Admin: alle allergener fra backend
export async function hentAllergener() {
    // Uten database: bruk testallergener
    if (brukTestdata) {
        return allergener;
    }
  const svar = await fetch(`${process.env.API_URL}/api/admin/allergens`, {
    cache: "no-store",
  });
  if (!svar.ok) {
    throw new Error("Kunne ikke hente allergener fra backend");
  }
  return svar.json();
}
