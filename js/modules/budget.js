/**
 * Räknar ut hur mycket pnegar som finns kvar 
 * efter att utgifterna har dragits bort.
 * @param {number} manadsinkomst - Pengar användaren får in.
 * @param {number} totalaUtgifter - Pengar användaren spenderar.
 * @returns {number} Pengar som finns kvar.
 */

export function beraknaPengarKvar (manadsinkomst, totalaUtgifter) {
    let pengarKvar = manadsinkomst - totalaUtgifter;

    return pengarKvar;
}

/**
 * Kontrollerar att inkomsten är ett giltigt belopp.
 * 
 * @param {number} manadsinkomst - Användarens månadsinkomst.
 * @returns {boolean} Sant om inkomsten är giltig.
 */

export function kontrolleraInkomst(manadsinkomst) {
    if (manadsinkomst < 0 || !Number.isFinite(manadsinkomst)) {
        return false;
    }

    return true;
}

/**
 * Räknar ihop användarens inkomster.
 * 
 * @param {number} manadsinkomst - Pengar från exempelvis CSN.
 * @param {number} extraInkomst - Pengar från extrajobb eller annat.
 * @returns {number} Användarens totala inkomster.
 */

export function beraknaTotalInkomst (manadsinkomst, extraInkomst) {
    let totalInkomst = manadsinkomst + extraInkomst;

    return totalInkomst;
}

/**
 * Kontrollerar att utgifterna är giltiga.
 * 
 * @param {number} utgifter - Användarens totala utgifter.
 * @returns {boolean} Sant om utgifterna är giltiga.
 */

export function kontrolleraUtgifter(utgifter) {
    if (utgifter < 0 || !Number.isFinite(utgifter)) {
        return false;
    }

    return true;
}

/**
 * Kontrollerar om utgifterna är större än inkomsterna.
 * @param {number} totalInkomst - Användarens totala inkomster.
 * @param {number} totalaUtgifter - Användarens totala utgifter.
 * @returns {boolean} Sant om budgeten går ihop.
 */

export function kontrolleraBudget(totalInkomst, totalaUtgifter) {
    if (totalaUtgifter > totalInkomst) {
        return false;
    }

    return true;
}