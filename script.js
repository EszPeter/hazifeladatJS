function letrehoz() {
    //Lépések, amit követhet:
    //Az üres DIV megkeresése. Ebbe tesszük majd a listát
    alapdiv=document.getElementById("DIV_generalt_lista");

    //Az <ol> elem (node) létrehozása
    lista=document.createElement("ol");
    //Behelyezés a DIV-be
    alapdiv.appendChild(lista);
    //Jöhetnek az <li> elemek
    //Hány elem van? Olvassuk ki!
    elemszam=document.getElementById("elemek_szam").value;

    //Egy listaelem létrehozása, utána az <ol> gyermekeként felvétel
    for (let index = 0; index < elemszam; index++) {
        listaelem=document.createElement("li");
        lista.appendChild(listaelem);
        
    }
}

function szinez() {
    //nth-child() - hoz szükséges értékek beszerzése
    nthkezdo=parseInt(document.getElementById("nth_first").value);
    nthn=parseInt(document.getElementById("nth_n").value);
    hatterszin=document.getElementById("szinek_listaja").value;
    
    //Lekérjük azokn az <li> elemeknek a kollekcióját, amelyekre igaz a szelektor

    kivalasztottElemek=document.getElementsByTagName("li");
    
    //Végigmegyünk minden elemen és a listában megadott színűre állítjuk a backgroundColor-t
    liSorszam=1;

    for (let index = 0; index < kivalasztottElemek.length; index++) {
        if (liSorszam>=nthkezdo && (liSorszam-nthkezdo)%nthn==0) {
            kivalasztottElemek[index].style.backgroundColor=hatterszin
        }
        liSorszam++;
        
    }

}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}
