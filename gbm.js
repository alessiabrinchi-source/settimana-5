function generaGBM() {
    const n = parseInt(document.getElementById("nSelect").value, 10);
    const T = parseFloat(document.getElementById("Tinput").value);
    const S0 = parseFloat(document.getElementById("S0input").value);
    const mu = parseFloat(document.getElementById("muInput").value);
    const sigma = parseFloat(document.getElementById("sigmaInput").value);

    let tempi = [0];
    let browniano = [0];
    let gbm = [S0];

    let somma = 0;
    let positivi = 0;
    let negativi = 0;

    for (let k = 1; k <= n; k++) {
        const epsilon = Math.random() < 0.5 ? -1 : 1;

        if (epsilon === 1) positivi++;
        else negativi++;

        somma += epsilon;

        const t = (k * T) / n;

        // Browniano approssimato tramite random walk scalata
        const B = somma / Math.sqrt(n);

        // Geometric Brownian Motion
        const S = S0 * Math.exp((mu - 0.5 * sigma * sigma) * t + sigma * B);

        tempi.push(t);
        browniano.push(B);
        gbm.push(S);
    }

    disegnaGrafico(tempi, gbm, T, "GBM");
    mostraInfo(gbm, n, T, S0, mu, sigma, positivi, negativi);
}

function disegnaGrafico(tempi, valori, T, titolo) {
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");

    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = cssWidth * ratio;
    canvas.height = cssHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const W = cssWidth;
    const H = cssHeight;

    ctx.clearRect(0, 0, W, H);

    const left = 75;
    const right = 35;
    const top = 30;
    const bottom = 60;

    const plotW = W - left - right;
    const plotH = H - top - bottom;

    const minY = Math.min(...valori);
    const maxY = Math.max(...valori);
    const rangeY = maxY - minY || 1;

    // Griglia
    ctx.strokeStyle = "#e8e8e8";
    ctx.lineWidth = 1;

    for (let j = 0; j <= 5; j++) {
        const y = top + plotH - (j / 5) * plotH;
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(left + plotW, y);
        ctx.stroke();
    }

    for (let j = 0; j <= 5; j++) {
        const x = left + (j / 5) * plotW;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, top + plotH);
        ctx.stroke();
    }

    // Assi
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, top + plotH);
    ctx.lineTo(left + plotW, top + plotH);
    ctx.stroke();

    // Etichette asse Y
    ctx.fillStyle = "#333";
    ctx.font = "13px Arial";

    for (let j = 0; j <= 5; j++) {
        const value = minY + (j / 5) * rangeY;
        const y = top + plotH - (j / 5) * plotH;
        ctx.fillText(value.toFixed(2), 10, y + 4);
    }

    // Etichette asse X
    for (let j = 0; j <= 5; j++) {
        const t = (j / 5) * T;
        const x = left + (j / 5) * plotW;
        ctx.fillText(t.toFixed(2), x - 10, top + plotH + 20);
    }

    // Traiettoria
    ctx.strokeStyle = "#2A7FFF";
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let i = 0; i < tempi.length; i++) {
        const x = left + (tempi[i] / T) * plotW;
        const y = top + plotH - ((valori[i] - minY) / rangeY) * plotH;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.stroke();

    // Punto iniziale
    const x0 = left;
    const y0 = top + plotH - ((valori[0] - minY) / rangeY) * plotH;

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(x0, y0, 4, 0, 2 * Math.PI);
    ctx.fill();

    // Titolo
    ctx.fillStyle = "#333";
    ctx.font = "14px Arial";
    ctx.fillText(titolo, left + 10, 18);

    // Etichette assi
    ctx.font = "13px Arial";
    ctx.fillText("Tempo t", left + plotW / 2 - 25, top + plotH + 42);

    ctx.save();
    ctx.translate(22, top + plotH / 2 + 25);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Valore del processo", 0, 0);
    ctx.restore();
}

function mostraInfo(valori, n, T, S0, mu, sigma, positivi, negativi) {
    const finale = valori[valori.length - 1];
    const minVal = Math.min(...valori);
    const maxVal = Math.max(...valori);

    document.getElementById("info").innerHTML =
        "<b>n:</b> " + n + " | " +
        "<b>T:</b> " + T + " | " +
        "<b>S0:</b> " + S0 + " | " +
        "<b>μ:</b> " + mu + " | " +
        "<b>σ:</b> " + sigma + "<br>" +
        "<b>Incrementi +1:</b> " + positivi + " | " +
        "<b>Incrementi -1:</b> " + negativi + "<br>" +
        "<b>Valore finale:</b> " + finale.toFixed(3) + " | " +
        "<b>Min:</b> " + minVal.toFixed(3) + " | " +
        "<b>Max:</b> " + maxVal.toFixed(3);
}

function resetGrafico() {
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");

    const ratio = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    document.getElementById("info").innerHTML = "";
}