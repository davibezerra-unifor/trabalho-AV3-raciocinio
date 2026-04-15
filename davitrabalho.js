let vendaTotal = 0;
let vendaDia = 0;
let estoque = 500;
let solicitado = 0;
let reposicoes = 0; 

let i;
for(i = 1; i<31; i++)
{
    vendaDia = parseInt(prompt("Vendas: "));
    while(estoque<vendaDia)
    {
        vendaDia = parseInt(prompt("(Você não pode vender mais que possui) Vendas: "));
    }
    vendaTotal += vendaDia;
    estoque -= vendaDia;
    if(estoque < 80 && reposicoes < 2)
    {
        solicitado = 200;
        reposicoes++;
    }
    else {
    solicitado = 0;
    }
    console.log(`VENDA PARCIAL no dia ${i}:${vendaDia} solicitado:${solicitado}, vendido ${vendaTotal}`);
    estoque += solicitado;
    if(estoque <= 0)
    {
        console.log("RUPTURA DE ESTOQUE no dia"+i);
        break;
    }
    
}
console.log("Estoque final:"+estoque+"\nTotal de reposições realizadas:"+reposicoes+"\nTotal de dias com venda parcial:"+i)
