let pessoas = [
{ nome: "Ana", idade: 18 },
{ nome: "Carolina", idade: 17 },
{ nome: "Juan", idade: 28 },
{ nome: "Guilherme", idade: 12 } ];

for (let pessoa of pessoas) {


    if (pessoa.idade >= 18) {
console.log(pessoa.nome + " pode dirigir.");
} 

else {console.log(pessoa.nome + " não pode dirigir.");}

}