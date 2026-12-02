function generujMiejsca(kontener, RZEDY = 6, MIEJSC_W_RZEDZIE = 10) {
    for(let r = 0; r < RZEDY; r++){
        const litera = String.fromCharCode(65 + r);

        const rzad = document.createElement("div");

        rzad.className = "row g-2 mb-2";

        for (let m = 0; m <= MIEJSC_W_RZEDZIE; m++){
            const kolumna = document.createElement("div")
            
            kolumna.className = "col";

            const miejsce = document.createElement("button");
            miejsce.type = "button";
            miejsce.className = "btn btn-secondary w-100"
            miejsce.textContent = litera + m;

            kolumna.appendChild(miejsce);
            rzad.appendChild(kolumna);

        }

        kontener.appendChild(rzad);

    }


}