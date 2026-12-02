/*
    Nom: JIAN
    Prenom: Ho Ryan
    Classe: I.FA-P2A
    Date: 
*/
"use strict";

fetch("livres.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (films) {
        console.log(films);
    });