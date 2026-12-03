// alt som henter menydata er samlet her.
// testdata. Når databasen kobles til, endres bare denne filen.

import { retter, retterPlan, ukensPlan, hotSnacks, hotSnackPlan } from "./testdata";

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