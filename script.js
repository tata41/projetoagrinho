// Botão Saiba Mais
document.getElementById("saibaMais").addEventListener("click", () => {
    document.getElementById("sobre").scrollIntoView({
        behavior: "smooth"
    });
});

// Contador animado
let numero = document.getElementById("numero");
let valor = 0;
let alvo = 5000;

let contador = setInterval(() => {
    valor += 50;
    numero.textContent = valor.toLocaleString();

    if(valor >= alvo){
        clearInterval(contador);
    }
}, 30);