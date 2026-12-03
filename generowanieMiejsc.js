function generujMiejsca(kontener, RZEDY = 8, MIEJSC_W_RZEDZIE = 10) {

    const $kontener = $(kontener);

    for(let r = 0; r < RZEDY; r++){
        const litera = String.fromCharCode(65 + r);

        const $rzad = $("<div>", { class: "row g-1 mb-2 w-100" });


        for (let m = 0; m < MIEJSC_W_RZEDZIE; m++) {
            const $miejsce = $("<button>", {
                type: "button",
                id: "miejsce-" + litera + m,
                class: "btn btn-secondary w-100 miejsce",
                text: litera + m,
                "data-rzad": litera,
                "data-numer": m
            }).css("min-width", "20px");

            $("<div>", { class: "col-1" }).append($miejsce).appendTo($rzad);
        }   

        $kontener.append($rzad);

    }


}