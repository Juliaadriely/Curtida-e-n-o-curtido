const botao =document.getElementById("botaodecurtir");
const corpoPagina = document.body;
const caixa = document.getElementById("caixa");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");

let nãocurtidoatido = false;
botao.addEventListener("click", () => {
    if(nãocurtidoatido === false){
        corpoPagina.style.backgroundColor = "rgba(255, 255, 255, 1)";
        corpoPagina.style.color = "#fafafaff";

        caixa.style.backgroundColor = "#d00000";
        caixa.style.border = "2px solid #00000ff";
        caixa.style.borderRadius = "10px";


        botao.style.backgroundColor = "rgba(255, 255, 255, 1)";
        botao.style.color = "hsla(0, 0%, 0%, 1.00)";
        botao.style.border = "none";

        titulo.style.color = "#000000ff";
        texto.style.color = "#000000dd";

        botao.innerText = "curtido 👍🏽";
        
        nãocurtidoatido = true;
} 
else{
    corpoPagina.style.backgroundColor = "#fab9f4f8"
    corpoPagina.style.color = "#f5f5f5ef";
    

    caixa.style.backgroundColor = "#fffffff1";
    caixa.style.color = "2px solid #161515cc"
    caixa.style.borderRadius = "10px";

    botao.style.backgroundColor = "#dc2effff";
    botao.style.color = "#080808ff";
    botao.style.border = "none";

    titulo.style.color = "#f28bffff";
     texto.style.color = "#000000ff";

     botao.innerText = "não curtido 👎🏽";

     nãocurtidoatido = false;


}

})