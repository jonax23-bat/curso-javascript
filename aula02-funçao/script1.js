const numeros = [10,20,30,40,50]
const alunos = ["Ana", "Lucia", "Marilia", "Joana"];
const vazio = [];

console.log(numeros);
console.log(alunos);
console.log(vazio);

console.log(alunos[0]);
console.log(alunos[3]);

//formas diferentes de criar arrays
myArray = new Array(3);
arrayOf = Array.of(3);
arrayFrom = Array.from("olho");

// array de frutas
let frutas = ["morango", "banana", "uva", "laranja", "pera"];

console.log(myArray);
console.log(arrayOf);
console.log(arrayFrom);
console.log("Frutas:", frutas[0]);
console.log("Tamanho do Array frutas: ", frutas.length);
console.log("Indice da ultima fruta: ", frutas.length -1);
console.log("Nome da ultima fruta:", frutas[frutas.length -1]);

//iterando/percorrendo o array
console.log("Percorrendo o array");

for (let i = 0; i <= frutas.length -1; i++) {
console.log("Nome da fruta: ", frutas[i]);
}

//inserir um item final
console.log("Numeros antes: ", numeros);
numeros.push(60);
numeros.push(5);
console.log("Numeros : ", numeros);

//inserir um item no inicio
numeros.unshift(70);
console.log("Numeros depois do unshift : ", numeros);

//removendo o ultimo número
let nrRemovido = numeros.pop();
console.log("Numeros depois do pop : ", numeros);
console.log("Numero removido com pop: ", nrRemovido);

//removendo o primeiro registro
priRemovido = numeros.shift();
console.log("Numeros depois do shift : ", numeros);
console.log("Numero removido com shift: ", priRemovido);

// comando splice
console.log("Ultima situação do array numeros ", numeros);
numeros.splice(1,3);
console.log("Array numeros apos comando splice: ", numeros);

//comando splice com inserção de itens
numeros.splice(1,0,'x', 'y', 'a');
console.log("splice com inserção de x e y ", numeros);

//mostrando o array de frutas
console.log("Frutas sem ordenar: ", frutas);
console.log("Frutas com ordenação: ", frutas.sort());

//novo array de numeros para ordenar
itens = [1,2,3,5, 10, 11, 12, 20, 7, 15, 30, 34];
console.log("Itens sem ordenação",itens);
itens.sort((a,b) => a - b);
console.log("Itens com ordenação pegadinha ", itens);


//usando reverse no array de frutas 
console.log("frutas normal ",frutas);
console.log("frutas com reverse",frutas.reverse());

console.log("indice de laranja ",frutas.indexOf("laranja"));

console.log("indice de mamao ",frutas.indexOf("mamao"));

let a = [1,2];
let b = [3,4];


let c = [a.concat(b)];

console.log("itens de c", c);

//comando slice fatiar *peaga o primeiro e exclui o ultimo *
let nums = [10,20,30,40,50];
let parte = nums.slice(1,3);

console.log("parte com slice",parte);
