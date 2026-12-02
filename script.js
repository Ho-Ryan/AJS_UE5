/*
    Nom: JIAN
    Prenom: Ho Ryan
    Classe: I.FA-P2A
    Date: 
*/
"use strict";

const divLivres = document.getElementById("livres");

fetch("livres.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (livres) {
        let htmlContent = "";
        for (const livre of livres) {
            htmlContent +=
                '<div class="card" style="width: 100%;">' +
                //Besoin de son propre style
                '<img src="" alt="Couverture du livre" style="aspect-ratio: 9/16; width: 10%;">' +
                '<div class="card-header">' +
                livre.titre +
                '</div>' +
                '<ul class="list-group list-group-flush">' +
                '<li class="list-group-item">Auteur: ' + livre.auteur + '</li>' +
                '<li class="list-group-item">Annee: ' + livre.annee + '</li>' +
                '<li class="list-group-item">Genre: ' + livre.genre + '</li>' +
                '<li class="list-group-item">Pages: ' + livre.pages + '</li>' +
                '</ul>' +
                '</div>';
        };
        divLivres.innerHTML += htmlContent;
    });