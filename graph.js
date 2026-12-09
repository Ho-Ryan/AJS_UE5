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

fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {
        let tabMois = totauxParMois(ventes)
        let mois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
        let nbvente = [];
        for (const element of ventes) {
            nbvente.push(element.montant);
        }
        new Chart(ventesMois, {
            type: "bar",
            data: {
                labels: mois,
                datasets: [{
                    label: "Ventes",
                    data: nbvente,
                }],
            },
        });
        console.log(nbvente);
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