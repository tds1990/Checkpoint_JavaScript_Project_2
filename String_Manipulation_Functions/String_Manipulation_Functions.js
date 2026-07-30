function inverserChaine(chaine) {
    var chaineInverse = '';
    for (var i = 0; i < chaine.length; i++) {
        chaineInverse += chaine[chaine.length - 1 - i];
    }
    return chaineInverse;
}


function comptercaractere(phrase) {
    return phrase.length;
}


function motMajuscule(phrase) {

    var mots = phrase.split(" ");

    for (var i = 0; i < mots.length; i++) {

        mots[i] =
            mots[i].charAt(0).toUpperCase() +
            mots[i].slice(1);
    }

    return mots.join(" ");
}





