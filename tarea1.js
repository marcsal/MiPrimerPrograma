function $id(id){return document.getElementById(id)}

function show(text){
  const el = $id('tarea1Result');
  el.querySelector('.text').textContent = text;
  el.classList.add('highlight');
  setTimeout(()=>el.classList.remove('highlight'),700);
}

window.addEventListener('DOMContentLoaded', ()=>{
  const nameIn = $id('studentName');
  const idIn = $id('studentId');
  const showBtn = $id('showData');
  const saveBtn = $id('saveLocal');
  const copyBtn = $id('copyResult');
  const toMain = $id('toMain');

  // cargar si hay guardado
  try{
    const sname = localStorage.getItem('mi_t1_name');
    const sid = localStorage.getItem('mi_t1_id');
    if(sname) nameIn.value = sname;
    if(sid) idIn.value = sid;
  }catch(e){}

  function buildOutput(){
    const name = nameIn.value.trim() || 'NOMBRE APELLIDO';
    const sid = idIn.value.trim() || 'ID O NIA';
    return `Nombre: ${name}\nID: ${sid}\nAsignatura: Fundamentos de la Informática - PED2\n\n¡Hola! Bienvenido/a al programa.`;
  }

  showBtn.addEventListener('click', ()=> show(buildOutput()));
  saveBtn.addEventListener('click', ()=>{
    try{
      localStorage.setItem('mi_t1_name', nameIn.value.trim());
      localStorage.setItem('mi_t1_id', idIn.value.trim());
      show('Datos guardados localmente.');
    }catch(e){ show('No se pudieron guardar los datos.'); }
  });

  copyBtn.addEventListener('click', async ()=>{
    const text = buildOutput();
    try{ await navigator.clipboard.writeText(text); show('Resultado copiado al portapapeles.'); }
    catch(e){ show('No se pudo copiar automáticamente. Selecciona y copia manualmente.'); }
  });

  toMain.addEventListener('click', ()=>{ window.location.href = 'index.html'; });

  [nameIn, idIn].forEach(el => el.addEventListener('keydown', (ev)=>{ if(ev.key==='Enter') show(buildOutput()); }));
});
