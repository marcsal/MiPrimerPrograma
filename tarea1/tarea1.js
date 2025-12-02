function $id(id){return document.getElementById(id)}

const STUDENT_NAME = "Marcos Salcedo";
const STUDENT_ID = "msalcedo128";
const COURSE = "Fundamentos de la Informática";

function show(text){
  const el = $id('tarea1Result');
  el.querySelector('.text').textContent = text;
  el.classList.add('highlight');
  setTimeout(()=>el.classList.remove('highlight'),700);
}

function buildOutput(){
  return `Nombre: ${STUDENT_NAME}\nID: ${STUDENT_ID}\nAsignatura: ${COURSE}\n\n¡Hola! Bienvenido/a al programa.`;
}

window.addEventListener('DOMContentLoaded', ()=>{
  // mostrar los datos al cargar
  $id('studentName').textContent = STUDENT_NAME;
  $id('studentId').textContent = STUDENT_ID;
  $id('course').textContent = COURSE;

  const copyBtn = $id('copyResult');

  copyBtn.addEventListener('click', async ()=>{
    const text = buildOutput();
    try{ await navigator.clipboard.writeText(text); show('Resultado copiado al portapapeles.'); }
    catch(e){ show('No se pudo copiar automáticamente. Selecciona y copia manualmente.'); }
  });
  // también mostramos el saludo por defecto
  show(buildOutput());
});
