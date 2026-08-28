const livro = {
  titulo: "O Senhor dos Anéis",
  autor: "J.R.R. Tolkien",
  ano: 1954,
  paginas: 1200,
};
console.log(livro);
console.log(livro.titulo);
console.log(livro['autor']);

livro.editora ="Saraiva";
console.log(livro.editora);

livro["ano"]= 2020;
console.log(livro.ano);

delete livro.paginas;
console.log(livro);

const pessoa={
	nome:"carlos",
	idade: 25,
	cidade: "São Paulo"
};


console.log(pessoa['nome']);
console.log(pessoa.cidade);
const existeEmail = "email" in pessoa;
console.log(existeEmail);
console.log( Object.keys(pessoa));
console.log(Object.values(pessoa));

const carro={
    marca:"hyundai",
    ano:"2026",
    descrever: function(){
        return `este carro e um  ${this.marca} do ano ${this.ano}`;
    }
};

console.log(carro.descrever());
const alunos = [
    { nome: 'joao', idade: 23, nota: 9 },
    { nome: 'Maria', idade: 22, nota: 10},
    { nome: 'Thiago', idade: 21, nota: 5 },
];

alunos.forEach(aluno => {
  console.log(aluno.nome);
});
let somaNotas = 0;
for( let aluno of alunos){
   somaNotas+= aluno.nota;

}

let media = somaNotas/ alunos.length;
console.log('Média das notas: ' + media);

let aprovado = 0;
for(let aprovados of alunos){
  if (aprovados.nota >= 6) {
    aprovado++;
  }
}
console.log('Aprovados: ' + aprovado);

alunos.push({nome:'marta',idade:24, nota: 4});


const produto =[
    {nome:'arroz',preco:5.50,qtd:2},
    {nome:'feijao',preco:7.90,qtd:1},
    {nome:'suco',preco:3.20,qtd:4},
];

produto.forEach(item=>{
    const totalItem= item.preco * item.qtd;
    console.log(`${item.nome}: R$ ${totalItem.toFixed(2)}`)
});

const totalCarrinho = produto.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.qtd);
},0);


console.log(totalCarrinho);


const produtoMaisCaro = produto.reduce((maisCaro, item) => {
  return item.preco > maisCaro.preco ? item : maisCaro;
});

console.log(produtoMaisCaro);

const usuario = { nome: 'Ana', idade: 30, email: 'ana@email.com' };

const { nome, idade } = usuario;


console.log(nome);  
console.log(idade);