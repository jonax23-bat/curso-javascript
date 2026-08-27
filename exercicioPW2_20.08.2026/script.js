const alunos = [
    { nome: 'joao', idade: 23, nota: 9 },
    { nome: 'Maria', idade: 22, nota: 10},
    { nome: 'Thiago', idade: 21, nota: 5 },
];

for( let sala of alunos){
    console.log(sala);
}

let somaNotas = 0;

for( let aluno of alunos){
   somaNotas+= aluno.nota;

}

let media = somaNotas/ alunos.length;
console.log('Média das notas: ' + media);

alunos.push({nome:'marta',idade:24, nota: 4});

console.log(alunos);

let aprovado = 0;
for(let aprovados of alunos){
  if (aprovados.nota >= 6) {
    aprovado++;
  }
}
console.log('Aprovados: ' + aprovado);


const listaAprovados = alunos.filter(aluno=>aluno.nota >=6);
console.log(listaAprovados);