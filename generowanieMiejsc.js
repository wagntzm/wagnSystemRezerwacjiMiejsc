function generujMiejsca(kontener, seans, RZEDY = 8, MIEJSC_W_RZEDZIE = 10) {

    const $kontener = $(kontener);

    const wszystkieMiejsca = [];

    for (let r = 0; r < RZEDY; r++) {
        const litera = String.fromCharCode(65 + r);

        for (let m = 0; m < MIEJSC_W_RZEDZIE; m++) {
            wszystkieMiejsca.push(litera + m);
        }
    }

    let zajeteMiejsca = getZajete(seans);

    if (!czyLosowano(seans)) {
        const liczbaLosowanych = Math.floor(wszystkieMiejsca.length * 0.2);

        const wymieszaneMiejsca = [...wszystkieMiejsca].sort(() => Math.random() - 0.5);

        const wylosowaneMiejsca = wymieszaneMiejsca.slice(0, liczbaLosowanych);

        zapiszZajete(seans, wylosowaneMiejsca);
        zapiszLosowanie(seans);

        zajeteMiejsca = getZajete(seans);
    }

    for(let r = 0; r < RZEDY; r++){
        const litera = String.fromCharCode(65 + r);

        const $rzad = $("<div>", { class: "row g-1 mb-2 w-100" });
        const vip = (litera === "G" || litera === "H")


        for (let m = 0; m < MIEJSC_W_RZEDZIE; m++) {
            const $miejsce = $("<button>", {
                type: "button",
                id: "miejsce-" + litera + m,
                class: "btn btn-secondary w-100 miejsce",
                text: litera + m,
                "data-rzad": litera,
                "data-numer": m,
                "data-vip": (vip ? "vip" : ""),
                "data-cena": (vip ? 35 + "zł" : 25 + "zł")
            }).css("min-width", "20px");

            if (vip){
                $miejsce.css("color", "yellow")
            }

            if (zajeteMiejsca.includes(litera + m)) {
                $miejsce.prop("disabled", true).addClass("zajete");
            }

            

            $("<div>", { class: "col-1" }).append($miejsce).appendTo($rzad);

            

        }   

        $kontener.append($rzad);

    }

    


}