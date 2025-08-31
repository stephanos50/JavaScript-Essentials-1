// Jour 20 – Mini-projet: générateur de mots de passe
function mdp(len){const chars="abc123XYZ";let out="";for(let i=0;i<len;i++){out+=chars[Math.floor(Math.random()*chars.length)];}return out;}console.log(mdp(8));
