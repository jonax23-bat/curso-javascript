
//tarefa 1
let aluno = ["joao", "maria", "pedro"];
console.log("primeiro aluno: ", aluno[0]);
console.log("ultimo aluno: ", aluno[2]);

//tarefa 2

let nums =[2,3];
console.log("numeros antes de inserir ",nums);
nums.push(4);
nums.unshift(1);
console.log("numeros depois de inserir ",nums);


//tarefa 3
let letras = ["a", "b", "c", "d"];
console.log("letras antes de remover os extremos ",letras);
letras.shift();
letras.pop();
console.log("letras depois de remover os extremos ",letras);

//tarefa 1 parte 2
let pegadinha=[40,5,100,1];
console.log("pegadinha antes de ordenar ",pegadinha);
pegadinha.sort((a,b) => a - b);
console.log("pegadinha depois de ordenar ",pegadinha);
pegadinha.sort((a,b) => b - a);
console.log("pegadinha depois de ordenar decrescente ",pegadinha);

//tarefa 2 parte 2
let cidades = ["sao paulo", "rio", "belo horizonte", "curitiba","salvador"];
let cid= cidades.includes("rio");
console.log("cidade rio existe no array cidades? ",cid);
let postcid = cidades.indexOf("salvador");
console.log("indice de salvador no array cidades ",postcid);

//tarefa 3 parte 2
let num=[];
num.push(5,3,8);
num.unshift(1);
num.shift();
num.sort((a,b) => a - b);
console.log(num);
console.log(num.length);

//tarefa parte 3

const produtos = ["teclado", "mouse", "monitor", "cadeira","notebook","impressora","webcam","fone","tablet","roteador"];
console.log("Total de produtos",produtos.length-1);
let produto1 = produtos[0];
let produtoFinal = produtos[produtos.length-1];
console.log("primeiro produto: ",produto1);
console.log("produto final: ",produtoFinal);
produtos.push("Carregador");
console.log(produtos);
produtos.shift();
console.log(produtos);
produtos.unshift("Mousepad","Suporte");
console.log(produtos);
let positRote = produtos.indexOf("roteador");
console.log("posiçao roteador ",positRote);
produtos.splice(10,11);
console.log( "verificando se foi retirado o roteadie com includes",produto1.includes("roteador"));
console.log(produtos);
produtos.sort();
console.log(produtos);
let copproduto = produtos.slice(0,4);
console.log(copproduto);
console.log()








