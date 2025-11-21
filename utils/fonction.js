function capitalizeEachWord(str) {
  // Convertit tout en minuscules, puis sépare en mots
  const words = str.toLowerCase().split(' ');

  // Traite chaque mot
  const capitalizedWords = words.map(word => {
    // Si le mot est vide, le renvoie tel quel
    if (word.length === 0) {
      return '';
    }
    // Met la première lettre en majuscule et ajoute le reste de la chaîne
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  // Rejoins les mots pour former la nouvelle chaîne
  return capitalizedWords.join(' ');
}

module.exports = {capitalizeEachWord};