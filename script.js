let zb = 0;
let counter_id = 0;

function idiNaKorak2() {
    document.getElementById("korak1").style.display = "none";
    document.getElementById("korak2").style.display = "block";
    document.getElementById("korak3").style.display = "none";
}

function vratiNaKorak1() {
    document.getElementById("korak1").style.display = "block";
    document.getElementById("korak2").style.display = "none";
    document.getElementById("korak3").style.display = "none";
}


function promjena(x) {
    if (x == 0) {
        document.getElementById("mojiDresovi").style.display = "block";
        document.getElementById("mojeKopacke").style.display = "none";
    } else {
        document.getElementById("mojiDresovi").style.display = "none";
        document.getElementById("mojeKopacke").style.display = "block";
    }
}


function zavrsiKupovinu() {
    // 1. Prebaci prikaz na košaricu
    document.getElementById("korak1").style.display = "none";
    document.getElementById("korak2").style.display = "none";
    document.getElementById("korak3").style.display = "block";

    zb = 0;
    
   
    let ime = document.getElementById("ime").value;
    let prezime = document.getElementById("prezime").value;
    
    let radioSpol = document.querySelector('input[name="spolovi"]:checked');
    let ispis_spol = "Nije odabrano";
    if (radioSpol) {
        ispis_spol = (radioSpol.value == "m") ? "Muškarac" : "Žena";
    }

    let selectGrad = document.getElementById("gradovi");
    let odabrani_grad = "Nije odabrano";
    
    if (selectGrad.selectedIndex > 0) {
        odabrani_grad = selectGrad.options[selectGrad.selectedIndex].text;
    }

    document.getElementById("podaci_kupca").innerHTML = "Kupac: " + ime + " " + prezime + " <br>Spol: " + ispis_spol + " | Grad za isporuku: " + odabrani_grad;


    let tablica = document.getElementById("moja_tablica");
    let ispis_html = "";

    let dresovi_div = document.getElementById('mojiDresovi');
    let oznaceni_dresovi = dresovi_div.querySelectorAll('input[type="checkbox"]');

    oznaceni_dresovi.forEach(item => {
        if (item.checked) {
            counter_id++;
            let cijena = parseInt(item.value);
            let naziv = item.title;
            let redak_id = "red_" + counter_id;
            
            let buttonHTML = '<button id="' + redak_id + '" class="delete-btn" onclick="brisanje(this)" value="' + cijena + '">Ukloni</button>';
            ispis_html += "<tr id='" + redak_id + "'><td>" + naziv + "</td><td>cijena: " + cijena + " €</td><td>kol: 1</td><td>ukupno: " + cijena + " €</td><td>" + buttonHTML + "</td></tr>";
            
            zb += cijena; 
        }
    });

    let mercurial = document.getElementById('mercurial');
    let predator = document.getElementById('predator');
    let future = document.getElementById('future');

    let cijene = {};
    let kolicine = {};

    cijene['Nike Mercurial'] = mercurial.title.split("_")[1];
    cijene['Adidas Predator'] = predator.title.split("_")[1];
    cijene['Puma Future'] = future.title.split("_")[1];

    kolicine['Nike Mercurial'] = mercurial.value;
    kolicine['Adidas Predator'] = predator.value;
    kolicine['Puma Future'] = future.value;

    for (let key in cijene) {
        let kol = parseInt(kolicine[key]);
        if (kol > 0) {
            counter_id++;
            let cijena_proizvoda = parseInt(cijene[key]);
            let ukupno_stavka = cijena_proizvoda * kol;
            let redak_id = "red_" + counter_id;

            let buttonHTML = '<button id="' + redak_id + '" class="delete-btn" onclick="brisanje(this)" value="' + ukupno_stavka + '">Ukloni</button>';
            ispis_html += "<tr id='" + redak_id + "'><td>" + key + "</td><td>cijena: " + cijena_proizvoda + " €</td><td>kol: " + kol + "</td><td>ukupno: " + ukupno_stavka + " €</td><td>" + buttonHTML + "</td></tr>";
            
            zb += ukupno_stavka;
        }
    }

    
    if (ispis_html === "") {
        ispis_html = "<tr><td>Niste odabrali niti jedan proizvod.</td></tr>";
    }
    tablica.innerHTML = ispis_html;
    document.getElementById("total").innerHTML = "Ukupno za platiti: " + zb + " €";
}

function brisanje(gumb) {
    let tablica = document.querySelector("#moja_tablica");
    let redak_za_brisanje = tablica.querySelector("#" + gumb.id);
    
    redak_za_brisanje.parentNode.removeChild(redak_za_brisanje);
    
    zb -= Number(gumb.value);
    document.getElementById("total").innerHTML = "Ukupno za platiti: " + zb + " €";
}