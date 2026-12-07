let usuario = { apodo:"", nombre:"", numero:"", edad:"", inicio:"", disciplina:"", ciudad:"" };

// CARGAR SI YA EXISTE
let guardado = localStorage.getItem('riders_usuario');
if(guardado){
  usuario = JSON.parse(guardado);
  setTimeout(()=>{ actualizarPerfil(); mostrar('seccion-mi-perfil'); }, 400);
}

function mostrar(id){
  document.querySelectorAll('.caja').forEach(c=>c.classList.add('oculto'));
  document.getElementById(id).classList.remove('oculto');
  window.scrollTo({top:0, behavior:'smooth'});
}

function crearPerfil(){
  let nombre = document.getElementById('nombre').value.trim();
  let numero = document.getElementById('numero').value.trim();
  let edad = document.getElementById('edad').value;
  let inicio = document.getElementById('inicio').value;
  let apodo = document.getElementById('apodo').value.trim();
  if(!nombre) return alert('Pon tu nombre completo');
  if(!numero) return alert('Pon tu número de WhatsApp');
  if(!edad) return alert('Pon tu edad');
  if(edad < 10) return alert('Debes tener al menos 10 años');
  if(!inicio) return alert('Pon cuándo empezaste a montar');
  if(!apodo) return alert('Pon tu apodo');
  usuario = { nombre, numero, edad, inicio, apodo, disciplina: document.getElementById('disciplina').value, ciudad: document.getElementById('ciudad').value };
  localStorage.setItem('riders_usuario', JSON.stringify(usuario));
  actualizarPerfil();
  alert('¡Bienvenido a RIDERS ' + nombre + '! 🔥');
  mostrar('seccion-mi-perfil');
}

function actualizarPerfil(){
  document.getElementById('saludo').innerText = '¡Bienvenido de nuevo @' + usuario.apodo + '! 🔥';
  document.getElementById('perfilApodo').innerText = '@' + usuario.apodo;
  document.getElementById('perfilInfo').innerText = usuario.nombre + ' • ' + usuario.edad + ' años • ' + usuario.disciplina + ' • ' + usuario.ciudad + ' • Monta desde: ' + usuario.inicio + ' • WhatsApp: ' + usuario.numero;
}
function cerrarSesion(){
  if(confirm('¿Seguro que quieres borrar tu perfil?')){
    localStorage.removeItem('riders_usuario');
    location.reload();
  }
}
function like(btn){ btn.innerText = '❤️ ¡Te gusta!'; }

// MAPA
function irAMapa(lugar){
  document.getElementById('mapaFrame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(lugar) + '&output=embed';
  mostrar('seccion-mapa');
}
function filtrarMapa(tipo, btn){
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('activo'));
  btn.classList.add('activo');
  document.querySelectorAll('.spot').forEach(s=>{
    s.style.display = (tipo==='todos' || s.dataset.tipo===tipo) ? 'block' : 'none';
  });
}

// FOTOS DE SPOTS
let fotosSpots = {
  malecon: { titulo:"📍 Malecón - Santo Domingo", info:"⭐ 4.9 (127 reseñas) • 👥 38 riders activos hoy", desc:"Promenade junto al mar ideal para BMX Street. Barandillas, escaleras y bordes perfectos. Iluminado de noche. Nivel: Intermedio / Avanzado.", lugar:"Malecon Santo Domingo", fotos:["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800","https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800","https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800"] },
  mirador: { titulo:"📍 Mirador Sur - Santo Domingo", info:"⭐ 4.8 • 👥 22 riders activos hoy", desc:"El mejor spot de MTB Enduro en SD. Senderos con subidas, bajadas y mirador con vista. Lleva agua y casco. Nivel: Avanzado.", lugar:"Parque Mirador Sur Santo Domingo", fotos:["https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800","https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800","https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800"] },
  ibero: { titulo:"📍 Parque Iberoamérica", info:"⭐ 4.7 • 👥 18 riders activos hoy", desc:"Perfecto para BMX Flatland y practicar tranquilo. Piso liso, sombra y buena vibra. Nivel: Principiante / Intermedio.", lugar:"Parque Iberoamerica Santo Domingo", fotos:["https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800","https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800","https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800"] },
  santiago: { titulo:"📍 Autopista Duarte - Santiago", info:"⭐ 4.6 • 👥 15 riders activos hoy", desc:"Ruta larga para velocidad y resistencia. Salida en grupo los domingos temprano. Nivel: Intermedio.", lugar:"Santiago Republica Dominicana", fotos:["https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800","https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800","https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800"] }
};
let spotActual = 'malecon';
let fotoIndex = 0;
function verSpot(id){
  spotActual = id; fotoIndex = 0;
  let s = fotosSpots[id];
  document.getElementById('detalleTitulo').innerText = s.titulo;
  document.getElementById('detalleInfo').innerText = s.info;
  document.getElementById('detalleDesc').innerText = s.desc;
  document.getElementById('btnDetalleLlegar').onclick = ()=> irAMapa(s.lugar);
  actualizarFotos();
  mostrar('seccion-detalle-spot');
}
function actualizarFotos(){
  let s = fotosSpots[spotActual];
  document.getElementById('fotoGrande').src = s.fotos[fotoIndex];
  let gal = document.getElementById('galeria');
  gal.innerHTML = '';
  s.fotos.forEach((f,i)=>{
    let img = document.createElement('img');
    img.src = f;
    if(i===fotoIndex) img.className='seleccionada';
    img.onclick = ()=>{ fotoIndex=i; actualizarFotos(); };
    gal.appendChild(img);
  });
}
function siguienteFoto(){
  let s = fotosSpots[spotActual];
  fotoIndex = (fotoIndex+1) % s.fotos.length;
  actualizarFotos();
}

// EVENTOS
function unirme(btn){
  if(btn.innerText.includes('Apuntado')){ btn.innerText='✅ Me Apunto'; btn.style.background='#FFD400'; }
  else { btn.innerText='🎉 ¡Apuntado!'; btn.style.background='#25D366'; alert('¡Listo! Te apuntaste al evento 🔥'); }
}
function crearEvento(){
  let n = document.getElementById('evNombre').value;
  let f = document.getElementById('evFecha').value;
  let h = document.getElementById('evHora').value;
  let l = document.getElementById('evLugar').value;
  if(!n || !f || !l) return alert('Llena nombre, fecha y lugar');
  let div = document.createElement('div');
  div.className='evento';
  div.innerHTML = '<div class="fecha"><b>NUEVO</b><br>🔥</div><div><b>'+n+'</b><br>'+f+' '+h+' • '+l+' • Tú organizas<br><button class="peque" onclick="unirme(this)">✅ Me Apunto</button></div>';
  document.getElementById('listaEventos').prepend(div);
  alert('¡Tu evento está publicado! 🔥');
  mostrar('seccion-eventos');
}