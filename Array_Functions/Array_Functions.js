function sommetableau(tableau) {

    var somme = 0;

    for (var i = 0; i < tableau.length; i++) {

        somme += tableau[i];

    }

    return somme;
}


function Filtrertableau(tableau) {

    var resultat = [];

    for (var i = 0; i < tableau.length; i++) {

        if (tableau[i] > 10) {
            resultat.push(tableau[i]);
        }

    }

    return resultat;
}

