function $(id) { return document.getElementById(id); }

function formatNumberInput(s) {
  if (s === null || s.trim() === "") return null;
  s = s.trim().replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

window.addEventListener('DOMContentLoaded', () => {
  const calcBtn = $("calcMax");
  const clearBtn = $("clear");
  const copyBtn = $("copyResult");
  const resEl = $("tarea2Result");
  const inputA = $("numA");
  const inputB = $("numB");

  function showResult(text, muted) {
    resEl.querySelector('.text').textContent = text;
    if (muted) resEl.querySelector('.text').classList.add('muted-small');
    resEl.classList.remove('highlight');
    // reflow to restart animation
    void resEl.offsetWidth;
    resEl.classList.add('highlight');
  }

  function calculate() {
    const aRaw = inputA.value;
    const bRaw = inputB.value;
    const a = formatNumberInput(aRaw);
    const b = formatNumberInput(bRaw);
    if (a === null || b === null) {
      showResult('Entrada inválida. Introduce ambos números correctamente.', true);
      return;
    }
    const max = (a >= b) ? a : b;
    function fmt(x) { return Number.isInteger(x) ? x.toString() : x.toString(); }
    showResult(`El máximo entre ${fmt(a)} y ${fmt(b)} es ${fmt(max)}. Gracias por usar el programa. ¡Hasta pronto!`);
  }

  calcBtn.addEventListener('click', calculate);
  clearBtn.addEventListener('click', () => { inputA.value=''; inputB.value=''; showResult('Campos borrados.'); inputA.focus(); });
  // la navegación a Tarea1 se realiza con el enlace del header (target="_blank")
  copyBtn.addEventListener('click', async () => {
    const text = resEl.querySelector('.text').textContent;
    try {
      await navigator.clipboard.writeText(text);
      showResult('Resultado copiado al portapapeles.');
    } catch (e) {
      showResult('No se pudo copiar automáticamente. Selecciona y copia manualmente.');
    }
  });

  // permitir Enter en ambos campos para calcular
  [inputA, inputB].forEach(el => el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') calculate(); }));

  // botones de ejemplo
  document.querySelectorAll('.samples button').forEach(btn => {
    btn.addEventListener('click', () => {
      inputA.value = btn.dataset.a || '';
      inputB.value = btn.dataset.b || '';
      calculate();
    });
  });
});
