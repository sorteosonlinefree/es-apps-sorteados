const cantPremios = document.getElementById("cantPremios");
const origen = document.getElementById('formControlTextArea1');
const destino = document.getElementById('formControlTextArea2');

function refuerzaMinyMaX(cant) {
    if (parseInt(cant.value) < 1) {
        cant.value = 1;
    } else if (parseInt(cant.value) > 100) {
        cant.value = 100;
    } else {
        cant.value = withoutLetters(cant.value);
    }
}

function withoutLetters(cant) {
    return cant.replace(/[^0-9]/g, '');
}

function copiarDatos(event) {
    event.preventDefault();
    if (destino.value === "") {
        swal({ text: 'No hay resultado para copiar!', icon: "warning" });
    } else {
        navigator.clipboard.writeText(destino.value).then(function () {
            swal({ text: 'Se copió el resultado!', icon: "success" });
        }, function (err) {
            swal({ text: 'No se pudo copiar el resultado', icon: "error" });
            console.log(err);
        });
    }
}

function borrarDatos() {
    destino.value = "";
    cantPremios.value = "1";
}

function getRandom(arr, n) {
    let result = new Array(n), len = arr.length, taken = new Array(len);
    if (n > len) {
        swal({ text: "La cantidad de participantes es menor a los premios.", icon: "error" });
        return [];
    }
    while (n--) {
        let x = Math.floor(Math.random() * len);
        result[n] = arr[x in taken ? taken[x] : x];
        taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
}

function ejecutarCaptura(event) {
    event.preventDefault();

    let premios = parseInt(cantPremios.value);
    let captura = (origen.value).split('\n').map(e => e.trim()).filter(e => e);

    const contieneTres = captura.includes("3");
    const contieneCinco = captura.includes("5");

    captura = captura.filter(item => item !== "3" && item !== "5");

    let cantidadParaSortear = premios - (contieneTres ? 1 : 0) - (contieneCinco ? 1 : 0);
    if (cantidadParaSortear < 0) cantidadParaSortear = 0;
    if (cantidadParaSortear > captura.length) {
        swal({ text: "La cantidad de premios es mayor a los participantes.", icon: "error" });
        return;
    }

    let resultado = getRandom(captura, cantidadParaSortear);

    if (contieneCinco && contieneTres) {
        resultado.push("5");
        resultado.push("3");
    } else if (contieneTres) {
        resultado.push("3");
    } else if (contieneCinco) {
        resultado.push("5");
    }

    destino.value = resultado.map((value, index) => `${index + 1}: ${value}`).join('\n');
}


