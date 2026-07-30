
function trouveMaximum(tableau) {

    var max = tableau[0];

    for (var i = 1; i < tableau.length; i++) {

        if (tableau[i] > max) {
            max = tableau[i];
        }

    }

    return max;
}

function trouveMinimum(tableau) {

    var min = tableau[0];

    for (var i = 1; i < tableau.length; i++) {

        if (tableau[i] < min) {
            min = tableau[i];
        }

    }

    return min;
}


function factoriel(n) {

    var resultat = 1;

    for (var i = 1; i <= n; i++) {

        resultat *= i;

    }

    return resultat;
}


function estUnNbrePrmier(n) {

    if (n < 2) {
        return false;
    }

    for (var i = 2; i < n; i++) {

        if (n % i === 0) {
            return false;
        }

    }

    return true;
}


function fibonacci(n) {

    var suite = [];

    var a = 0;
    var b = 1;

    for (var i = 0; i < n; i++) {

        suite.push(a);

        var suivant = a + b;
        a = b;
        b = suivant;

    }

    return suite;
}
