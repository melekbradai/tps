//exercice1
var a =5;
let b = 6;
const c = 7;
{
   a = 10;
   b = 11;
  const c = 12;
   console.log(a,b,c);
}
console.log(a,b,c);
a = 10;
b = 11;
//console.log(a,b);
try{
    c = 12;
}
catch(err){
    console.log("erreur d'affecetation" + err.m);
}
//console.log(c);

//Ex2
const somme = (a,b) => a+b;

//Ex3
const user = { name: "Noor", age: 10, city: "Tunis" };
// Extrayez name et age da  ns deux variables.
name = user['name'];
age = user['age'];
//console.log(name,age);

//Ex4
    a = [1, 2, 3];
    b = [4, 5, 6];
    fusion = [...a, ...b];
obj = {...fusion,x: 7};

//Ex5
livre = {
  titre: "Le Petit Prince",
  auteur: "Antoine de Saint-Exupéry",
  annee: 1943,
  getInfo() {
    return `${this.titre} écrit par ${this.auteur} en ${this.annee}.`;
  }
};
//console.log(livre.getInfo());

//Ex6
class Etudiant {
  Etudiant(nom, note) {
    this.nom = nom;
    this.note = note;
  }

  getMention() {
    const n = this.note;
    if (n >= 16) return "Très bien";
    if (n >= 14) return "Bien";
    if (n >= 10) return "Passable";
    return "Échec";
  }
}

// Instanciez 3 étudiants et affichez leur mention.
const etu1 = new Etudiant("Amina", 17);
const etu2 = new Etudiant("Sami", 14);
const etu3 = new Etudiant("Lina", 9);

//Ex7
notes = [12, 5, 17, 9, 20];
sommes = notes.reduce((acc, n) => acc + n, 0);
moyenne = somme / notes.length;
//console.log("Somme:", somme, "Moyenne:", moyenne);
notesDesc = notes.sort((a,b) => b-a);
//console.log("Tri décroissant:", notesDesc);
const notesAdmis = notes.filter(n => n >= 10);
//console.log("Notes >= 10:", notesAdmis);

//Ex8
const wait = ms => new Promise(res => setTimeout(res, ms));

async function demoWait() {
  console.log("Début");
  await wait(2000);
  console.log("Fin");
}
//demoWait();

//Ex9

async function fetchPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error("Erreur réseau: " + res.status);
    const posts = await res.json();
    const premiers5 = posts.slice(0, 5);
    console.log("Titres des 5 premiers posts:");
    premiers5.forEach((p, i) => console.log(`${i + 1}. ${p.title}`));
  } catch (err) {
    console.error("Erreur fetch:", err.message);
  }
}
//fetchPosts();