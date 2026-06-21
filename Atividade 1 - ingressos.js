let pessoas = [
{nome: "Thales", idade: 14, ingresso:false },
{nome: "Helena", idade: 5,ingresso:false },
{nome: "Dante", idade: 23, ingresso:true },
{nome: "Ana", idade: 19, ingresso:true }
];

for (let pessoa of pessoas) {

    if (pessoa.idade >= 18 && pessoa.ingresso) 
        {console.log(pessoa.nome + ": entrada permitida."); } 

else {console.log(pessoa.nome + ": entrada negada.");}
}