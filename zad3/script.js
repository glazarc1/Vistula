
const przyciskMotyw = document.querySelector("#przycisk-motyw");

przyciskMotyw.addEventListener("click", function () {

    const ciemny = document.body.classList.toggle( "ciemny" );
    przyciskMotyw.textContent = ciemny ? "Włącz jasny motyw" : "Włącz ciemny motyw";
});


function ustawSekcje(sekcja, zwinieta) {
    const przycisk = sekcja.querySelector(".przycisk-sekcja");

    sekcja.classList.toggle("zwinieta", zwinieta );
    przycisk.textContent = zwinieta ? "Pokaż" : "Ukryj";
    przycisk.setAttribute("aria-expanded", String(!zwinieta));
}

 document.querySelectorAll("main section").forEach(function (sekcja) {
     const przycisk = document.createElement("button") ;
    przycisk.type = "button";
     przycisk.className = "przycisk-sekcja";
    sekcja.querySelector("h2").appendChild(przycisk);

    ustawSekcje(sekcja, false) ;


    przycisk.addEventListener("click", function () {


        ustawSekcje(sekcja, !sekcja.classList.contains("zwinieta"));
    });
});

document.querySelectorAll("nav a").forEach(function (link) {

    link.addEventListener("click", function () {

        const sekcja = document.querySelector(link.getAttribute("href"));
        ustawSekcje(sekcja, false);
    });
});




const filtr = document.querySelector("#filtr");
const brakWynikow = document.querySelector("#brak-wynikow");
const listy = document.querySelectorAll("#umiejetnosci ul, #umiejetnosci ol");

filtr.addEventListener("input", function () {
    const szukany = filtr.value.trim().toLowerCase();
    let znalezione = 0;

    listy.forEach(function (lista) {
        let widoczneNaLiscie = 0;

        lista.querySelectorAll("li").forEach(function (element) {
            const pasuje = element.textContent.toLowerCase().includes(szukany);
            element.hidden = !pasuje;
            if (pasuje) {
                widoczneNaLiscie++;
            }
        });


        lista.hidden = widoczneNaLiscie === 0 ;
        lista.previousElementSibling.hidden = widoczneNaLiscie === 0 ;
        znalezione += widoczneNaLiscie ;
    });

    brakWynikow.hidden  = znalezione >  0;
});
