// Border-radius control script
const controls = document.querySelectorAll('.control');
const box = document.getElementById('box');
const cssCode = document.getElementById('cssCode');
const btnCopy = document.getElementById('copy');
const btnReset = document.getElementById('reset');
const btnRandom = document.getElementById('random');

function readValue(ctrl) {
    const num = ctrl.querySelector('.number');
    return Number(num.value) || 0;
}

function updateBox() {
    const tl = readValue(document.querySelector('[data-corner="tl"]'));
    const tr = readValue(document.querySelector('[data-corner="tr"]'));
    const br = readValue(document.querySelector('[data-corner="br"]'));
    const bl = readValue(document.querySelector('[data-corner="bl"]'));
    const css = `border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`;
    box.style.borderRadius = `${tl}px ${tr}px ${br}px ${bl}px`;
    cssCode.value = css;
}

// wire up inputs
controls.forEach(ctrl => {
    const range = ctrl.querySelector('.range');
    const number = ctrl.querySelector('.number');

    range.addEventListener('input', () => {
        number.value = range.value;
        updateBox();
    });

    number.addEventListener('input', () => {
        let v = Number(number.value);
        if (isNaN(v)) v = 0;
        if (v < Number(range.min)) v = Number(range.min);
        if (v > Number(range.max)) v = Number(range.max);
        range.value = v;
        number.value = v;
        updateBox();
    });
});

btnCopy.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(cssCode.value);
        btnCopy.textContent = 'Copied!';
        setTimeout(() => btnCopy.textContent = 'Copy CSS', 1200);
    } catch (e) {
        alert('Copy failed: ' + e);
    }
});

btnReset.addEventListener('click', () => {
    controls.forEach(ctrl => {
        const r = ctrl.querySelector('.range');
        const n = ctrl.querySelector('.number');
        r.value = 20; n.value = 20;
    });
    updateBox();
});

btnRandom.addEventListener('click', () => {
    controls.forEach(ctrl => {
        const r = ctrl.querySelector('.range');
        const n = ctrl.querySelector('.number');
        const v = Math.floor(Math.random() * 101);
        r.value = v; n.value = v;
    });
    updateBox();
});

// initialize
updateBox();
