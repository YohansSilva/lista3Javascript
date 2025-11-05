function coresDaLista(){

let cores = ["blue", "red", "green"]
   
   click(cores);
}



function click(cores) {
  
    let itens = Array.from(document.querySelectorAll("li"));
    
    itens.map((li, i) => {
        li.style.backgroundColor = cores[i % cores.length];
    });
}

//EXERCICIO 2  NÃO FIQUE TRISTE COM OS COMENTARIOS, NÃO FIZ POR MALDADE ===============================================================================================================//
function criarListaNãoOrdenada(valor)
{
    let valorDaLista = valor;
    let ul = document.createElement("ul");
    let li = document.createElement("li");
    li.innerHTML = valorDaLista;
    ul.appendChild(li);
    document.body.appendChild(ul);

}


function regraDoUnfold()
{
   let regra = s =>{
    if(s > 1024)
        return null;
     return [s*2, s]
   }
   unfold(1, regra);
}


function unfold(s, regra)
{
    if(regra(s) === null)
        return [];
    let [b,a, ...rest] = regra(s);
    criarListaNãoOrdenada(s);
    return [a].concat(unfold(b,regra));
}

//EXERCICIO 3 ===========================================================================================================//

function regraDoUnfold2()
{
    let regra2 = s =>{
        if(s > 50)
            return null;
        return [s+1,s];
    }

      let lista = unfold2(1,regra2);
      let pares = lista.filter(x => x%2 === 0);
      console.log(pares)

      let ul = document.createElement("ul");
      pares.forEach((par) =>{
    
              let li = document.createElement("li");
              li.innerHTML = par;
              ul.appendChild(li);
              
      })
       document.body.appendChild(ul);
}

function unfold2(s,regra2)
{
   if(regra2(s)===null)
      return [];
   let [b,a, ...rest] = regra2(s);
   return [a].concat(unfold2(b,regra2));
}

//exercicio 4 ====================================================================================================//

function juntarConteudoDasDivs()
{
    let divs = document.querySelectorAll("div");
    let conteudo = Array.from(divs).reduce((acum,atual)=> acum + " " + atual.innerHTML,"");
    console.log(conteudo)
}

//exercicio 5 ====================================================================================================//

function SalaDeAula()
{
   let obj = [
        {nome: "yohans", nota: 10},
        {nome: "alline", nota: 10},
        {nome: "cadu", nota: 6}
    ]

    let result = obj.filter(obj => obj.nota >=7);
    
    let ul = document.createElement("ul");
    
    result.map(alunos =>{
        let li = document.createElement("li");
        li.innerHTML = alunos.nome;
        ul.appendChild(li);
    })
    document.body.appendChild(ul)
}

//exercicio 6 =====================================================================================================//

function loja()
{
    let obj = [
        {produto: "lapis", preço: 10, quantidade: 120},
        {produto: "borracha", preço: 150, quantidade: 20},
        {produto: "apontador", preço: 20, quantidade: 4}
    ]


    let filtrarProdutos = obj.filter(lista => lista.quantidade > 5);
    let numzei = filtrarProdutos.reduce((acum,atual) => acum + (atual.quantidade*atual.preço),0);
    console.log(numzei);
    

    let p = document.createElement("p");
    p.innerHTML = numzei;
    document.body.appendChild(p);
 

}