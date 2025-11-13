// const hour = 16;

// if (hour <= 6) {
//   console.log("Bonne nuit");
// } else if (hour < 12) {
//   console.log("Bonjour");
// } else if (hour < 18) {
//   console.log("Bon après-midi");
// } else {
//   console.log("Bonsoir");
// }

/*
 * FONCTIONS
 */

function square(number) {
  console.log(number * number);
  return number * number;
}

square(23);

function isEven(number) {
  console.log(number % 2 === 0 ? true : false);
  return number % 2 === 0 ? true : false;
}

isEven(22);

/*
 * OBJETS
 */

console.log("");
console.log("/* LES OBJETS */");

const book = {
  title: "1984",
  author: "George Orwell",
  year: 1949,
  getSummary() {
    return `${this.title} was written by ${this.author} in ${this.year}.`;
  },
};

console.log(book.getSummary());

/*
 * LES TABLEAUX
 */

console.log("");
console.log("/* LES TABLEAUX */");

const students = ["Jean", "Louis", "Marie", "Louise", "Alfred", "Paulette"];
console.log("Tableau initial :", students);

students.push("Louise");
console.log("Ajout d'un élève :", students);

students.splice(0, 1);
console.log("Suppression du 1er élément :", students);

const lgTableau = students.length;
console.log("Longueur du tableau :", lgTableau);

const upperStudents = students.map((student) => student.toUpperCase());
console.log("Tableau en uppercase:", upperStudents);

const getPenultimateStudent = (arr) => arr[arr.length - 2];
console.log(
  "Avant-dernier élève du tableau :",
  getPenultimateStudent(students)
);

/*
 * LES BOUCLES
 */

console.log("");
console.log("/* LES BOUCLES */");

const countVowels = (str) => {
  let count = 0;
  const vowels = "aeiouyAEIOUY";

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
};

const chars = "Il était une fois un petit beateau";

console.log(
  `Affichage du nb de voyelles dans '${chars}' :`,
  countVowels(chars)
);

/*
 * LES CLASSES
 */

console.log("");
console.log("/* LES CLASSES */");
