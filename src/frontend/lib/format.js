// Ukedager database nummererer dem: 1 = mandag ... 7 = søndag
export const ukedager = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag"];

// Databasen sender prisen som tekst ("89.00").
export function formaterPris(Pris) {
    const tall = Number(Pris);
    return tall.toLocaleString("nb-NO", {
        minimumFractionDigits: Number.isInteger(tall) ? 0 : 2,
    });
}

export function lagAllergenTekst(allergener) {
    let tekst = "";
    for (let i = 0; i < allergener.length; i++) {
        if (i > 0) {
            tekst += ", ";
        }
        tekst += allergener[i];
    }
    return tekst;
}

