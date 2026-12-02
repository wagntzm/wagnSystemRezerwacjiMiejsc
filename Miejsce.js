class Miejsce {

    constructor(rzad, miejsceWRzedzie, czyZajete = false){
        this.rzad = rzad;
        this.miejsceWRzedzie = miejsceWRzedzie;
        this.czyZajete = czyZajete;
    }

    ustawZajete(){
        if (this.czyZajete === false){
            this.czyZajete = true;
        } else {
            console.log("Nie można zająć tego samego miejsca dwa razy")
        }
    }

    ustawPuste(){
        if (this.czyZajete === true){
            this.czyZajete = false;
        } else {
            console.log("Miejsce już jest puste!")
        }
    }

    get czyZajete(){
        return this.czyZajete; 
    }


}