const dataDoAniv = new Date("March 8, 2027 00:00:00");
const timeStampDoAniv = dataDoAniv.getTime();

const contaAsHoras = setInterval(function() {
    const agora = new Date();
    const timeStampAtual = agora.getTime();

    const distanciaAteOAniv = timeStampDoAniv - timeStampAtual;

    const diaEmMS = 1000 * 60 * 60 * 24;
    const horaEmMS = 1000 * 60 * 60;
    const minutoEmMS = 1000 * 60;


    const diasAteOAniv = Math.floor(distanciaAteOAniv / diaEmMS);
    const horasAteOAniv = Math.floor((distanciaAteOAniv % diaEmMS) / horaEmMS);
    const minutosAteOAniv = Math.floor((distanciaAteOAniv % horaEmMS) / minutoEmMS);
    const segundosAteOAniv = Math.floor((distanciaAteOAniv % minutoEmMS) / 1000);

    document.getElementById('contador').innerHTML = `${diasAteOAniv}d ${horasAteOAniv}h ${minutosAteOAniv}m ${segundosAteOAniv}s`;

    if (distanciaAteOAniv < 0) {
        clearInterval(contaAsHoras);
        document.getElementById('contador').innerHTML = 'Festa Concluida'
    }
}, 1000);