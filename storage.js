function getZajete(film){
    const dane = JSON.parse(localStorage.getItem("rezerwacje"));
    return dane[film];
}

function zapiszZajete(film, miejsca){
    const dane = JSON.parse(localStorage.getItem("rezerwacje")) || {};
    dane[film] = miejsca;
    localStorage.setItem("rezerwacje", JSON.stringify(dane)) || {};
}

