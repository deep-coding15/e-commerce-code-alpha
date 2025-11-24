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

function formatDateTime(date = new Date()){
  const pad = n => n.toString().padStart(2,'0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

module.exports = {capitalizeEachWord, formatDateTime};