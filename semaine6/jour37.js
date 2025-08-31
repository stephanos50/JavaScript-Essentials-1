// Jour 37 – Classes ES6
class Animal{constructor(n){this.nom=n;} parler(){console.log("...");}}class Chien extends Animal{parler(){console.log("Wouf");}} new Chien("Max").parler();
