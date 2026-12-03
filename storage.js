function getZajete(seans){
    const dane = JSON.parse(localStorage.getItem("rezerwacje")) || {};
    return dane[seans] || [];
}

function zapiszZajete(seans, miejsca){
    const dane = JSON.parse(localStorage.getItem("rezerwacje")) || {};
    dane[seans] = [...new Set([...(dane[seans] || []), ...miejsca])];
    localStorage.setItem("rezerwacje", JSON.stringify(dane));
}

function czyLosowano(seans) {
    const dane = JSON.parse(localStorage.getItem("wylosowaneSeanse")) || {};
    return dane[seans] === true;
}

function zapiszLosowanie(seans) {
    const dane = JSON.parse(localStorage.getItem("wylosowaneSeanse")) || {};
    dane[seans] = true;
    localStorage.setItem("wylosowaneSeanse", JSON.stringify(dane));
}

