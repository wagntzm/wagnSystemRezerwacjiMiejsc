const wybraneMiejsca = new Map();
let aktualnySeans = "D-DAY";


$(function() {

    $(".menu").on("click", ".menu-item", function() {
        aktualnySeans = $(this).data("seans");

        $("#wyborSeansu").text($(this).text());
        $("#nazwaFilmu").text($(this).text());

        $(".menu-item").removeClass("active");
        $(this).addClass("active");

        wybraneMiejsca.clear();
        $("#kontenerNaWybraneMiejsca").empty();
        $("#cenaPodsumowanie").text("0.00 zł");

        $("#kontenerNaMiejsca").empty();

        generujMiejsca(
            document.getElementById("kontenerNaMiejsca"),
            aktualnySeans
        );
    });

    

    $("#kontenerNaMiejsca").on("click", ".miejsce", function () {
        const rzad = $(this).data("rzad");
        const numer = $(this).data("numer");
        const isVip = $(this).data("vip");
        const cenaMiejsca = parseFloat($(this).data("cena"));

        if (wybraneMiejsca.has(rzad + numer)) {
            wybraneMiejsca.delete(rzad + numer);
            $(this).toggleClass("wybraneMiejsce");

        } else if (wybraneMiejsca.size < 6) {
            wybraneMiejsca.set(rzad + numer, {
                vip: isVip,
                cena: cenaMiejsca,
                cenaPoczatkowa: cenaMiejsca
            });

            $(this).toggleClass("wybraneMiejsce");

        } else {
            alert("Można wybrać maksymalnie 6 miejsc na raz!");
            return;
        }

        odswiezListeMiejsc(rzad, numer, isVip, cenaMiejsca);
        aktualizujPodsumowanie();
    });


    $("#kontenerNaWybraneMiejsca").on("change", "select", function () {

        const id = $(this).parent().attr("id");
        const numerMiejsca = id.replace(/(vip|)$/, "");

        const miejsce = wybraneMiejsca.get(numerMiejsca);

        if ($(this).val() === "ulgowy") {
            miejsce.cena = miejsce.cenaPoczatkowa * 0.7;
        } else {
            miejsce.cena = miejsce.cenaPoczatkowa;
        }
        aktualizujPodsumowanie();
    });

});


function odswiezListeMiejsc(rzad, numer, isVip, cenaMiejsca) {

    const KONTENERNAWYBRANEMIEJSCA = $("#kontenerNaWybraneMiejsca");
    const id = rzad + numer + isVip;

    if ($("#" + id).length) {
        $("#" + id).remove();

    } else {
        const $selectUlgowyNormalny = $("<select>").css("min-height", "20px").addClass("w-100");

        const $opcjaNormalny = $("<option>", {
            value: "normalny",
            text: "Normalny"
        });

        const $opcjaUlgowy = $("<option>", {
            value: "ulgowy",
            text: "Ulgowy"
        });

        $selectUlgowyNormalny.append($opcjaNormalny).append($opcjaUlgowy);

        const $pozycjaNaLiscie = $("<div>", {
            class: "col-12",
            id: id,
            text: rzad + numer
        }).css("min-height", "20px");

        $pozycjaNaLiscie.append($selectUlgowyNormalny);

        KONTENERNAWYBRANEMIEJSCA.append($pozycjaNaLiscie);
    }
}

function aktualizujPodsumowanie() {

    let suma = 0;

    wybraneMiejsca.forEach(miejsce => {
        suma += miejsce.cena;
    });

    $("#cenaPodsumowanie").text(suma.toFixed(2) + " zł");
}


$(function() {

    $("#przejdzDalej").on("click", function() {

        if (wybraneMiejsca.size === 0) {
            alert("Najpierw wybierz miejsca!");
            return;
        }

        $("#formularzRezerwacji").show();
        $("#formularzRezerwacji")[0].reset();

        $("#potwierdzenieRezerwacji").prop("hidden", true);

        document.getElementById("invokerDialog").showModal();

    });


    $("#formularzRezerwacji").on("submit", function(e) {

        e.preventDefault();

        if (!this.checkValidity()) {
            this.reportValidity();
            return;
        }

        const imie = $("#imie").val();
        const nazwisko = $("#nazwisko").val();
        const email = $("#email").val();
        const telefon = $("#telefon").val();

        const miejsca = Array.from(wybraneMiejsca.keys());

        zapiszZajete(aktualnySeans, miejsca);

        miejsca.forEach(miejsce => {

            $("#miejsce-" + miejsce).removeClass("wybraneMiejsce").addClass("zajete").prop("disabled", true);

        });

        $("#formularzRezerwacji").hide();

        $("#danePotwierdzenia").text(
            "Rezerwacja na nazwisko: " + imie + " " + nazwisko + ". Wybrane miejsca: " + miejsca.join(", ") + ". E-mail: " + email
        );

        $("#potwierdzenieRezerwacji").prop("hidden", false);

        wybraneMiejsca.clear();

        $("#kontenerNaWybraneMiejsca").empty();

        aktualizujPodsumowanie();

    });

});

