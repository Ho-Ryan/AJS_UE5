/*
    Nom: JIAN
    Prenom: Ho Ryan
    Classe: I.FA-P2A
    Date: 09.12.2026
*/
"use strict";

Chart.defaults.backgroundColor = '#9BD0F5';
Chart.defaults.borderColor = '#36A2EB';
Chart.defaults.color = '#ffffff';

const ventesMois = document.getElementById("graphMois");
const ventesGenre = document.getElementById("graphGenre");

fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {
        let tabMois = totauxParMois(ventes)
        let leMois = [];
        let nbvente = [];
        for (const mois in tabMois) {
            if (!Object.hasOwn(tabMois, mois)) continue;
            leMois.push(mois);
            nbvente.push(tabMois[mois]);
        }
        new Chart(ventesMois, {
            type: "bar",
            data: {
                labels: leMois,
                datasets: [{
                    label: "Ventes",
                    data: nbvente,
                }],
            },
        });

        let tabGenre = totauxParCategorie(ventes);
        nbvente = [];

        for (const genre in tabGenre) {
            if (!Object.hasOwn(tabGenre, genre)) continue;
            leMois.push(genre);
            nbvente.push(tabGenre[genre]);
        }

        new Chart(ventesGenre, {
            type: "pie",
            data: {
                labels: ["Roman", "BD", "Jeunesse", "Papeterie"],
                datasets: [{
                    label: "Ventes",
                    data: nbvente,
                }],
            },
        });
    }
    );

function totauxParMois(ventes) {
    let venteParMois = {};
    for (const vente of ventes) {
        if (venteParMois[vente.mois] === undefined) {
            venteParMois[vente.mois] = 0;
        }
        venteParMois[vente.mois] = venteParMois[vente.mois] + vente.montant;
    }
    return venteParMois;
}

function totauxParCategorie(ventes) {
    let venteParCat = {};
    for (const vente of ventes) {
        if (venteParCat[vente.categorie] === undefined) {
            venteParCat[vente.categorie] = 0;
        }
        venteParCat[vente.categorie] = venteParCat[vente.categorie] + vente.montant;
    }
    return venteParCat;
}