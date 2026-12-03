$(function() {
    $("#kontenerNaMiejsca").on("click", ".miejsce", function () {
    const rzad = $(this).data("rzad");     
    const numer = $(this).data("numer");        
    $(this).toggleClass("wybraneMiejsce")
    });
})