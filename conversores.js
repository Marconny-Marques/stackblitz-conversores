function celsiusParaFahrenheit(celsius,fahrenheit)  {
    return (celsius * 9 / 5) + 32;
} 

//console.log(celsiusParaFahrenheit(30))


function horasParaMinutos(horas) {
    return horas * 60;
}

//console.log(horasParaMinutos(2));



function idadeEmDias(idade) {
    return idade * 365;
}

//console.log(idadeEmDias(21));


function kmParaMetros(Quilometros) {
    return Quilometros * 1000;
}

//console.log(kmParaMetros(10));


function consumoMedio(Distancia, Litros) {
    return Distancia / Litros;
}

//console.log(consumoMedio(1500, 100));

module.exports = {
    celsiusParaFahrenheit,
    horasParaMinutos,
    idadeEmDias,
    kmParaMetros,
    consumoMedio
};
