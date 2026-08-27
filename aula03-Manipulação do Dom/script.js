




const Produto = {
    nome: "arroz pct 5 kg",
    precop: 5.5,
    estoque: 10,

}

console.log(Produto.nome);
console.log(Produto.estoque);


const aluno = {
    nome: "Maria",
    idade: 20,
    curso: "Informatica",
}
console.log("nome",aluno.nome);
console.log("idade", aluno["idade"]);

let campo = 'curso';
console.log(aluno[campo]);

//calculadora
const calculadora = {
    valor1: 10,
    valor2: 5,
    //função
    somar(){
        return this.valor1 + this.valor2;
    },

    multiplicar(){
        return this.valor1 * this.valor2;
    }
};
console.log(calculadora.somar());
console.log(calculadora.multiplicar());

const carro = {
    marca: 'Honda',
    ano: 2020,
};

carro.cor= 'Preto';

console.log(carro);

carro.ano = 2022;

console.log(carro);

delete carro.cor;

console.log(carro);

const aluno1 ={
    nome: 'carlos',
    idade: 17,
    nota: 8.5,
};

for (let chave in aluno1){
    console.log(chave + ':'+ aluno1[chave]);

};

console.log(Object.keys(aluno1));

console.log(Object.values(aluno1));

console.log('nome'in aluno1);
console.log(aluno1.hasOwnProperty("email"));


const carrinho = [
    {produto: 'Teclado',preco:120, qtd:1},
    {produto: 'Mouse',preco:80, qtd:2},
    {produto: 'Monitor',preco:900, qtd:1}
];
//percorrer com for ... of
for (let item of  carrinho){
    console.log(item.produto+': R$'+ item.preco);
}

//calcular total 
let total = 0;
for (let item of carrinho){
    total+= item.preco * item.qtd;
}

console.log('Total: R$' + total);





const aluno3 = {
    nome: 'ANA',
  idade: 17,
   curso: 'Iformatica',

};

const { nome, idade , curso}= aluno3;

console.log(nome);
console.log(idade);

function exibir({nome, nota}){
    console.log(nome + ':' + nota);
};
