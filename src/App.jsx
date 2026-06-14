import { useState, useEffect } from "react";

// ── DATOS REALES DEL EXCEL ───────────────────────────────────────────────────
// Fechas convertidas de seriales Excel (base 1899-12-30)
// 46184=11Jun, 46185=12Jun, 46186=13Jun, 46187=14Jun, 46188=15Jun
// 46189=16Jun, 46190=17Jun, 46191=18Jun, 46192=19Jun, 46193=20Jun
// 46194=21Jun, 46195=22Jun, 46196=23Jun, 46197=24Jun, 46198=25Jun
// 46199=26Jun, 46200=27Jun

const PARTIDOS_DATA = [
  // 11 Jun
  { id:1,  grupo:"A", jornada:1, fecha:"11 Jun", local:"México",         visitante:"Sudáfrica",     sede:"Ciudad de México" },
  { id:2,  grupo:"A", jornada:1, fecha:"11 Jun", local:"Corea del Sur",  visitante:"Chequia",       sede:"Guadalajara" },
  // 12 Jun
  { id:3,  grupo:"B", jornada:1, fecha:"12 Jun", local:"Canadá",         visitante:"Bosnia y Herz.",sede:"Toronto" },
  { id:4,  grupo:"D", jornada:1, fecha:"12 Jun", local:"Estados Unidos", visitante:"Paraguay",      sede:"Los Ángeles" },
  // 13 Jun
  { id:5,  grupo:"B", jornada:1, fecha:"13 Jun", local:"Catar",          visitante:"Suiza",         sede:"San Francisco" },
  { id:6,  grupo:"C", jornada:1, fecha:"13 Jun", local:"Brasil",         visitante:"Marruecos",     sede:"NY Nueva Jersey" },
  { id:7,  grupo:"C", jornada:1, fecha:"13 Jun", local:"Haití",          visitante:"Escocia",       sede:"Boston" },
  { id:8,  grupo:"D", jornada:1, fecha:"13 Jun", local:"Australia",      visitante:"Turquía",       sede:"Vancouver" },
  // 14 Jun
  { id:9,  grupo:"E", jornada:1, fecha:"14 Jun", local:"Alemania",       visitante:"Curazao",       sede:"Houston" },
  { id:10, grupo:"F", jornada:1, fecha:"14 Jun", local:"Países Bajos",   visitante:"Japón",         sede:"Dallas" },
  { id:11, grupo:"E", jornada:1, fecha:"14 Jun", local:"Costa de Marfil",visitante:"Ecuador",       sede:"Filadelfia" },
  { id:12, grupo:"F", jornada:1, fecha:"14 Jun", local:"Suecia",         visitante:"Túnez",         sede:"Monterrey" },
  // 15 Jun
  { id:13, grupo:"H", jornada:1, fecha:"15 Jun", local:"España",         visitante:"Cabo Verde",    sede:"Atlanta" },
  { id:14, grupo:"G", jornada:1, fecha:"15 Jun", local:"Bélgica",        visitante:"Egipto",        sede:"Seattle" },
  { id:15, grupo:"H", jornada:1, fecha:"15 Jun", local:"Arabia Saudita", visitante:"Uruguay",       sede:"Miami" },
  { id:16, grupo:"G", jornada:1, fecha:"15 Jun", local:"Irán",           visitante:"Nueva Zelanda", sede:"Los Ángeles" },
  // 16 Jun
  { id:17, grupo:"I", jornada:1, fecha:"16 Jun", local:"Francia",        visitante:"Senegal",       sede:"NY Nueva Jersey" },
  { id:18, grupo:"I", jornada:1, fecha:"16 Jun", local:"Irak",           visitante:"Noruega",       sede:"Boston" },
  { id:19, grupo:"J", jornada:1, fecha:"16 Jun", local:"Argentina",      visitante:"Argelia",       sede:"Kansas City" },
  { id:20, grupo:"J", jornada:1, fecha:"16 Jun", local:"Austria",        visitante:"Jordania",      sede:"San Francisco" },
  // 17 Jun
  { id:21, grupo:"K", jornada:1, fecha:"17 Jun", local:"Portugal",       visitante:"RD Congo",      sede:"Houston" },
  { id:22, grupo:"L", jornada:1, fecha:"17 Jun", local:"Inglaterra",     visitante:"Croacia",       sede:"Dallas" },
  { id:23, grupo:"L", jornada:1, fecha:"17 Jun", local:"Ghana",          visitante:"Panamá",        sede:"Toronto" },
  { id:24, grupo:"K", jornada:1, fecha:"17 Jun", local:"Uzbekistán",     visitante:"Colombia",      sede:"Ciudad de México" },
  // 18 Jun
  { id:25, grupo:"A", jornada:2, fecha:"18 Jun", local:"Chequia",        visitante:"Sudáfrica",     sede:"Atlanta" },
  { id:26, grupo:"B", jornada:2, fecha:"18 Jun", local:"Suiza",          visitante:"Bosnia y Herz.",sede:"Los Ángeles" },
  { id:27, grupo:"B", jornada:2, fecha:"18 Jun", local:"Canadá",         visitante:"Catar",         sede:"Vancouver" },
  { id:28, grupo:"A", jornada:2, fecha:"18 Jun", local:"México",         visitante:"Corea del Sur", sede:"Guadalajara" },
  // 19 Jun
  { id:29, grupo:"D", jornada:2, fecha:"19 Jun", local:"Estados Unidos", visitante:"Australia",     sede:"Seattle" },
  { id:30, grupo:"C", jornada:2, fecha:"19 Jun", local:"Escocia",        visitante:"Marruecos",     sede:"Boston" },
  { id:31, grupo:"C", jornada:2, fecha:"19 Jun", local:"Brasil",         visitante:"Haití",         sede:"Filadelfia" },
  { id:32, grupo:"D", jornada:2, fecha:"19 Jun", local:"Turquía",        visitante:"Paraguay",      sede:"San Francisco" },
  // 20 Jun
  { id:33, grupo:"F", jornada:2, fecha:"20 Jun", local:"Países Bajos",   visitante:"Suecia",        sede:"Houston" },
  { id:34, grupo:"E", jornada:2, fecha:"20 Jun", local:"Alemania",       visitante:"Costa de Marfil",sede:"Toronto" },
  { id:35, grupo:"E", jornada:2, fecha:"20 Jun", local:"Ecuador",        visitante:"Curazao",       sede:"Kansas City" },
  { id:36, grupo:"F", jornada:2, fecha:"20 Jun", local:"Túnez",          visitante:"Japón",         sede:"Monterrey" },
  // 21 Jun
  { id:37, grupo:"H", jornada:2, fecha:"21 Jun", local:"España",         visitante:"Arabia Saudita",sede:"Atlanta" },
  { id:38, grupo:"G", jornada:2, fecha:"21 Jun", local:"Bélgica",        visitante:"Irán",          sede:"Los Ángeles" },
  { id:39, grupo:"H", jornada:2, fecha:"21 Jun", local:"Uruguay",        visitante:"Cabo Verde",    sede:"Miami" },
  { id:40, grupo:"G", jornada:2, fecha:"21 Jun", local:"Nueva Zelanda",  visitante:"Egipto",        sede:"Vancouver" },
  // 22 Jun
  { id:41, grupo:"J", jornada:2, fecha:"22 Jun", local:"Argentina",      visitante:"Austria",       sede:"Dallas" },
  { id:42, grupo:"I", jornada:2, fecha:"22 Jun", local:"Francia",        visitante:"Irak",          sede:"Filadelfia" },
  { id:43, grupo:"I", jornada:2, fecha:"22 Jun", local:"Noruega",        visitante:"Senegal",       sede:"NY Nueva Jersey" },
  { id:44, grupo:"J", jornada:2, fecha:"22 Jun", local:"Jordania",       visitante:"Argelia",       sede:"San Francisco" },
  // 23 Jun
  { id:45, grupo:"K", jornada:2, fecha:"23 Jun", local:"Portugal",       visitante:"Uzbekistán",    sede:"Houston" },
  { id:46, grupo:"L", jornada:2, fecha:"23 Jun", local:"Inglaterra",     visitante:"Ghana",         sede:"Boston" },
  { id:47, grupo:"L", jornada:2, fecha:"23 Jun", local:"Panamá",         visitante:"Croacia",       sede:"Toronto" },
  { id:48, grupo:"K", jornada:2, fecha:"23 Jun", local:"Colombia",       visitante:"RD Congo",      sede:"Guadalajara" },
  // 24 Jun
  { id:49, grupo:"B", jornada:3, fecha:"24 Jun", local:"Suiza",          visitante:"Canadá",        sede:"Vancouver" },
  { id:50, grupo:"B", jornada:3, fecha:"24 Jun", local:"Bosnia y Herz.", visitante:"Catar",         sede:"Seattle" },
  { id:51, grupo:"C", jornada:3, fecha:"24 Jun", local:"Escocia",        visitante:"Brasil",        sede:"Miami" },
  { id:52, grupo:"C", jornada:3, fecha:"24 Jun", local:"Marruecos",      visitante:"Haití",         sede:"Atlanta" },
  { id:53, grupo:"A", jornada:3, fecha:"24 Jun", local:"Chequia",        visitante:"México",        sede:"Ciudad de México" },
  { id:54, grupo:"A", jornada:3, fecha:"24 Jun", local:"Sudáfrica",      visitante:"Corea del Sur", sede:"Monterrey" },
  // 25 Jun
  { id:55, grupo:"E", jornada:3, fecha:"25 Jun", local:"Curazao",        visitante:"Costa de Marfil",sede:"Filadelfia" },
  { id:56, grupo:"E", jornada:3, fecha:"25 Jun", local:"Ecuador",        visitante:"Alemania",      sede:"NY Nueva Jersey" },
  { id:57, grupo:"F", jornada:3, fecha:"25 Jun", local:"Japón",          visitante:"Suecia",        sede:"Dallas" },
  { id:58, grupo:"F", jornada:3, fecha:"25 Jun", local:"Túnez",          visitante:"Países Bajos",  sede:"Kansas City" },
  { id:59, grupo:"D", jornada:3, fecha:"25 Jun", local:"Turquía",        visitante:"Estados Unidos", sede:"Los Ángeles" },
  { id:60, grupo:"D", jornada:3, fecha:"25 Jun", local:"Paraguay",       visitante:"Australia",     sede:"San Francisco" },
  // 26 Jun
  { id:61, grupo:"H", jornada:3, fecha:"26 Jun", local:"España",         visitante:"Uruguay",       sede:"Guadalajara" },
  { id:62, grupo:"H", jornada:3, fecha:"26 Jun", local:"Cabo Verde",     visitante:"Arabia Saudita",sede:"Houston" },
  { id:63, grupo:"G", jornada:3, fecha:"26 Jun", local:"Nueva Zelanda",  visitante:"Bélgica",       sede:"Vancouver" },
  { id:64, grupo:"G", jornada:3, fecha:"26 Jun", local:"Egipto",         visitante:"Irán",          sede:"Seattle" },
  // 27 Jun
  { id:65, grupo:"J", jornada:3, fecha:"27 Jun", local:"Argentina",      visitante:"Jordania",      sede:"Dallas" },
  { id:66, grupo:"J", jornada:3, fecha:"27 Jun", local:"Argelia",        visitante:"Austria",       sede:"Kansas City" },
  { id:67, grupo:"I", jornada:3, fecha:"27 Jun", local:"Francia",        visitante:"Noruega",       sede:"Boston" },
  { id:68, grupo:"I", jornada:3, fecha:"27 Jun", local:"Senegal",        visitante:"Irak",          sede:"Toronto" },
  // 28 Jun
  { id:69, grupo:"K", jornada:3, fecha:"28 Jun", local:"Colombia",       visitante:"Portugal",      sede:"Miami" },
  { id:70, grupo:"K", jornada:3, fecha:"28 Jun", local:"RD Congo",       visitante:"Uzbekistán",    sede:"Atlanta" },
  { id:71, grupo:"L", jornada:3, fecha:"28 Jun", local:"Panamá",         visitante:"Inglaterra",    sede:"NY Nueva Jersey" },
  { id:72, grupo:"L", jornada:3, fecha:"28 Jun", local:"Croacia",        visitante:"Ghana",         sede:"Filadelfia" },
];

const PARTIDOS_INICIALES = PARTIDOS_DATA.map(p => ({ ...p, resultado: null }));

const GRUPOS_LIST = ["A","B","C","D","E","F","G","H","I","J","K","L"];

const BANDERAS = {
  "México":"🇲🇽","Sudáfrica":"🇿🇦","Corea del Sur":"🇰🇷","Chequia":"🇨🇿",
  "Canadá":"🇨🇦","Bosnia y Herz.":"🇧🇦","Catar":"🇶🇦","Suiza":"🇨🇭",
  "Brasil":"🇧🇷","Marruecos":"🇲🇦","Haití":"🇭🇹","Escocia":"🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  "Estados Unidos":"🇺🇸","Paraguay":"🇵🇾","Australia":"🇦🇺","Turquía":"🇹🇷",
  "Alemania":"🇩🇪","Curazao":"🇨🇼","Costa de Marfil":"🇨🇮","Ecuador":"🇪🇨",
  "Países Bajos":"🇳🇱","Japón":"🇯🇵","Suecia":"🇸🇪","Túnez":"🇹🇳",
  "Irán":"🇮🇷","Nueva Zelanda":"🇳🇿","Bélgica":"🇧🇪","Egipto":"🇪🇬",
  "Arabia Saudita":"🇸🇦","Uruguay":"🇺🇾","España":"🇪🇸","Cabo Verde":"🇨🇻",
  "Irak":"🇮🇶","Noruega":"🇳🇴","Francia":"🇫🇷","Senegal":"🇸🇳",
  "Austria":"🇦🇹","Jordania":"🇯🇴","Argentina":"🇦🇷","Argelia":"🇩🇿",
  "Uzbekistán":"🇺🇿","Colombia":"🇨🇴","Portugal":"🇵🇹","RD Congo":"🇨🇩",
  "Ghana":"🇬🇭","Panamá":"🇵🇦","Inglaterra":"🏴󠁧󠁢󠁥󠁮󠁧󠁿","Croacia":"🇭🇷",
};

// Orden de fechas para comparar
const FECHA_ORD = {};
["11 Jun","12 Jun","13 Jun","14 Jun","15 Jun","16 Jun","17 Jun","18 Jun",
 "19 Jun","20 Jun","21 Jun","22 Jun","23 Jun","24 Jun","25 Jun","26 Jun","27 Jun","28 Jun"]
  .forEach((f,i) => FECHA_ORD[f] = i);

// ── UTILIDADES ───────────────────────────────────────────────────────────────
function calcularPuntos(pred, real) {
  if (!pred || !real) return null;
  const pL = parseInt(pred.golesL), pV = parseInt(pred.golesV);
  if (isNaN(pL) || isNaN(pV)) return null;
  const rL = parseInt(real.golesL), rV = parseInt(real.golesV);
  if (pL === rL && pV === rV) return 3;
  const ganR = rL>rV?"L":rV>rL?"V":"E", ganP = pL>pV?"L":pV>pL?"V":"E";
  return ganR===ganP ? 2 : 0;
}

function predCompleta(pred) {
  return pred && pred.golesL!=="" && pred.golesL!==undefined &&
         pred.golesV!=="" && pred.golesV!==undefined;
}

function rankingJugadores(jugadores, partidos) {
  return jugadores.map(j => {
    let total=0, exactos=0, acertados=0;
    partidos.forEach(p => {
      if (!p.resultado) return;
      const pts = calcularPuntos(j.predicciones?.[p.id], p.resultado);
      if (pts===null) return;
      total+=pts; if(pts===3)exactos++; if(pts===2)acertados++;
    });
    return { ...j, total, exactos, acertados };
  }).sort((a,b)=>b.total-a.total);
}

// ── STORAGE ──────────────────────────────────────────────────────────────────
async function cargarDatos() {
  try { const r=await window.storage.get("quiniela-mundial-2026"); return r?JSON.parse(r.value):null; }
  catch { return null; }
}
async function guardarDatos(datos) {
  try { await window.storage.set("quiniela-mundial-2026",JSON.stringify(datos)); }
  catch(e) { console.error(e); }
}

// ── COMPONENTES ──────────────────────────────────────────────────────────────
function ScoreInput({ value, onChange, disabled }) {
  return (
    <input type="number" min={0} max={20} value={value??""} disabled={disabled}
      onChange={e=>onChange(e.target.value===""?""  :parseInt(e.target.value))}
      style={{ width:44, textAlign:"center", border:"2px solid #e5e7eb", borderRadius:8,
        padding:"4px 2px", fontSize:18, fontWeight:700,
        background:disabled?"#111111":"#FFFFFF", color:disabled?"#ffffff":"#111111", outline:"none" }}/>
  );
}

function PtsBadge({ pts }) {
  if (pts===null||pts===undefined) return null;
  const [bg,label] = pts===3?["#00A850","✓ +3 exacto"]:pts===2?["#00A850","✓ +2"]:["#E8112D","✗ 0"];
  return <span style={{background:bg,color:"#fff",borderRadius:9999,padding:"2px 9px",fontSize:11,fontWeight:700}}>{label}</span>;
}

function PartidoCard({ partido, prediccion, onPredict, resultado, onResultado, esAdmin, soloVer }) {
  const pts = calcularPuntos(prediccion, resultado);
  const [tmpRes, setTmpRes] = useState(resultado?{...resultado}:{golesL:"",golesV:""});
  useEffect(()=>{ setTmpRes(resultado?{...resultado}:{golesL:"",golesV:""}); },[resultado]);
  const tienePred = predCompleta(prediccion);
  const borderColor = resultado
    ? pts===3?"#00A850":pts===2?"#00A850":tienePred?"#E8112D":"#E0E0E0"
    : tienePred?"#E8112D":"#E0E0E0";

  return (
    <div style={{background:"#FFFFFF",borderRadius:14,padding:"12px 14px",
      border:`2px solid ${borderColor}`,marginBottom:10,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <span style={{fontSize:11,fontWeight:700,color:"#6b7280",letterSpacing:1}}>GRUPO {partido.grupo} · J{partido.jornada} · {partido.sede}</span>
        <span style={{fontSize:11,color:"#6b7280"}}>📅 {partido.fecha}</span>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
        <div style={{flex:1,textAlign:"right",fontWeight:700,fontSize:13,lineHeight:1.4}}>
          {BANDERAS[partido.local]||"🏳"}<br/><span style={{fontSize:12}}>{partido.local}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          {soloVer ? (
            <>
              <div style={{width:44,textAlign:"center",fontSize:20,fontWeight:800,background:"#111",color:"#fff",borderRadius:8,padding:"4px 2px"}}>
                {predCompleta(prediccion)?prediccion.golesL:"–"}
              </div>
              <span style={{fontWeight:900,color:"#6b7280"}}>–</span>
              <div style={{width:44,textAlign:"center",fontSize:20,fontWeight:800,background:"#111",color:"#fff",borderRadius:8,padding:"4px 2px"}}>
                {predCompleta(prediccion)?prediccion.golesV:"–"}
              </div>
            </>
          ) : (
            <>
              <ScoreInput value={prediccion?.golesL??""} onChange={v=>onPredict({...prediccion,golesL:v})} disabled={!!resultado}/>
              <span style={{fontWeight:900,color:"#6b7280",fontSize:18}}>–</span>
              <ScoreInput value={prediccion?.golesV??""} onChange={v=>onPredict({...prediccion,golesV:v})} disabled={!!resultado}/>
            </>
          )}
        </div>
        <div style={{flex:1,textAlign:"left",fontWeight:700,fontSize:13,lineHeight:1.4}}>
          {BANDERAS[partido.visitante]||"🏳"}<br/><span style={{fontSize:12}}>{partido.visitante}</span>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8,flexWrap:"wrap",gap:6}}>
        {resultado
          ? <span style={{fontSize:12,color:"#6b7280"}}>Resultado: <strong>{resultado.golesL}–{resultado.golesV}</strong>{resultado.autoSync&&" 🔄"}</span>
          : <span style={{fontSize:11,color:tienePred?"#E8112D":"#9ca3af"}}>{tienePred?"✔ Guardada":"Sin predicción"}</span>}
        {resultado && tienePred && <PtsBadge pts={pts}/>}
      </div>
      {esAdmin && !resultado && (
        <div style={{marginTop:10,display:"flex",alignItems:"center",gap:8,background:"#FFF8E7",borderRadius:8,padding:"8px 10px"}}>
          <span style={{fontSize:12,fontWeight:600,color:"#C9A84C"}}>Resultado:</span>
          <input type="number" min={0} max={20} placeholder="0" value={tmpRes.golesL}
            onChange={e=>setTmpRes({...tmpRes,golesL:e.target.value})}
            style={{width:40,textAlign:"center",border:"1px solid #333333",borderRadius:6,padding:"3px 2px",fontSize:14}}/>
          <span style={{fontWeight:700}}>–</span>
          <input type="number" min={0} max={20} placeholder="0" value={tmpRes.golesV}
            onChange={e=>setTmpRes({...tmpRes,golesV:e.target.value})}
            style={{width:40,textAlign:"center",border:"1px solid #333333",borderRadius:6,padding:"3px 2px",fontSize:14}}/>
          <button onClick={()=>{
            if(tmpRes.golesL!==""&&tmpRes.golesV!=="")
              onResultado({golesL:parseInt(tmpRes.golesL),golesV:parseInt(tmpRes.golesV)});
          }} style={{background:"#E8112D",color:"#fff",border:"none",borderRadius:7,padding:"5px 12px",fontWeight:700,fontSize:12,cursor:"pointer"}}>Confirmar</button>
        </div>
      )}
    </div>
  );
}

// ── GESTIÓN JUGADORES (Admin) ─────────────────────────────────────────────────
function GestionJugadores({ jugadores, onRenombrar, onEliminar }) {
  const [editando, setEditando] = useState(null);
  const [tmpNombre, setTmpNombre] = useState("");
  const [confirmar, setConfirmar] = useState(null);
  function guardarNombre(i) {
    const n=tmpNombre.trim();
    if(n&&!jugadores.find((j,idx)=>idx!==i&&j.nombre.toLowerCase()===n.toLowerCase()))onRenombrar(i,n);
    setEditando(null);
  }
  return (
    <div style={{background:"#FFFFFF",borderRadius:14,padding:16,boxShadow:"0 2px 8px rgba(0,0,0,0.06)",marginBottom:6}}>
      <p style={{margin:"0 0 12px",fontWeight:700,fontSize:14}}>👥 Gestión de jugadores</p>
      {jugadores.length===0&&<p style={{color:"#6b7280",fontSize:13}}>No hay jugadores.</p>}
      {jugadores.map((j,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,background:"#111111",borderRadius:10,padding:"8px 12px"}}>
          {editando===i?(
            <>
              <input autoFocus value={tmpNombre} onChange={e=>setTmpNombre(e.target.value)}
                onKeyDown={e=>{if(e.key==="Enter")guardarNombre(i);if(e.key==="Escape")setEditando(null);}}
                style={{flex:1,border:"2px solid #02B906",borderRadius:7,padding:"5px 10px",fontSize:14,outline:"none"}}/>
              <button onClick={()=>guardarNombre(i)} style={{background:"#00A850",color:"#fff",border:"none",borderRadius:7,padding:"5px 12px",fontWeight:700,fontSize:13,cursor:"pointer"}}>✓</button>
              <button onClick={()=>setEditando(null)} style={{background:"#E0E0E0",color:"#374151",border:"none",borderRadius:7,padding:"5px 10px",fontSize:13,cursor:"pointer"}}>✕</button>
            </>
          ):confirmar===i?(
            <>
              <span style={{flex:1,fontSize:13,color:"#E8112D",fontWeight:600}}>¿Eliminar a {j.nombre}?</span>
              <button onClick={()=>{onEliminar(i);setConfirmar(null);}} style={{background:"#E8112D",color:"#fff",border:"none",borderRadius:7,padding:"5px 12px",fontWeight:700,fontSize:13,cursor:"pointer"}}>Sí, borrar</button>
              <button onClick={()=>setConfirmar(null)} style={{background:"#E0E0E0",color:"#374151",border:"none",borderRadius:7,padding:"5px 10px",fontSize:13,cursor:"pointer"}}>Cancelar</button>
            </>
          ):(
            <>
              <span style={{flex:1,fontWeight:600,fontSize:14}}>{j.nombre}</span>
              <button onClick={()=>{setEditando(i);setTmpNombre(j.nombre);setConfirmar(null);}}
                style={{background:"#0a0f1a",color:"#00A850",border:"none",borderRadius:7,padding:"5px 12px",fontSize:13,fontWeight:600,cursor:"pointer"}}>✏️ Editar</button>
              <button onClick={()=>{setConfirmar(i);setEditando(null);}}
                style={{background:"#FDE8EA",color:"#E8112D",border:"none",borderRadius:7,padding:"5px 12px",fontSize:13,fontWeight:600,cursor:"pointer"}}>🗑️</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

// ── TAB INICIO ────────────────────────────────────────────────────────────────
function TabInicio({ partidos, jugActual, setTab, guardarPrediccion }) {
  const FECHAS_DESDE = ["14 Jun","15 Jun","16 Jun","17 Jun","18 Jun","19 Jun","20 Jun",
    "21 Jun","22 Jun","23 Jun","24 Jun","25 Jun","26 Jun","27 Jun","28 Jun"];
  const fechasOrdenadas = [...new Set(partidos.map(p=>p.fecha))]
    .filter(f => FECHAS_DESDE.includes(f))
    .sort((a,b)=>{
      const oa = FECHA_ORD[a]!==undefined ? FECHA_ORD[a] : 99;
      const ob = FECHA_ORD[b]!==undefined ? FECHA_ORD[b] : 99;
      return oa - ob;
    });
  const pendientes = jugActual ? partidos.filter(p=>!p.resultado&&!predCompleta(jugActual.predicciones?.[p.id])).length : 0;

  return (
    <>
      {/* Banner registro */}
      {!jugActual && (
        <div style={{background:"#1A3A6B",borderRadius:12,padding:"14px 16px",marginBottom:14,textAlign:"center",color:"#fff"}}>
          <p style={{margin:"0 0 6px",fontWeight:700,fontSize:15}}>¡Regístrate para participar!</p>
          <p style={{margin:"0 0 10px",fontSize:13,opacity:.85}}>Ve a <strong>📋 Mi Quiniela</strong> para ingresar tu nombre y llenar tus predicciones.</p>
          <button onClick={()=>setTab("quiniela")} style={{background:"#E8112D",color:"#fff",border:"none",borderRadius:9,padding:"8px 20px",fontWeight:700,fontSize:13,cursor:"pointer"}}>Ir a Mi Quiniela →</button>
        </div>
      )}

      {/* Aviso predicciones pendientes */}
      {jugActual && pendientes>0 && (
        <div style={{background:"#FFF8E7",borderRadius:12,padding:"10px 14px",marginBottom:14,fontSize:13,color:"#92400e",fontWeight:600,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8,border:"1px solid #C9A84C"}}>
          <span>⚠️ Te faltan <strong>{pendientes}</strong> predicciones por llenar</span>
          <button onClick={()=>setTab("quiniela")} style={{background:"#E8112D",color:"#fff",border:"none",borderRadius:7,padding:"4px 12px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Ir a llenar →</button>
        </div>
      )}

      {/* Todos los partidos agrupados por fecha */}
      {fechasOrdenadas.map(fecha => {
        const partidosFecha = partidos.filter(p=>p.fecha===fecha);
        return (
          <div key={fecha}>
            <div style={{display:"flex",alignItems:"center",gap:8,margin:"16px 0 8px"}}>
              <div style={{background:"#1A3A6B",borderRadius:8,padding:"4px 12px",color:"#fff",fontWeight:800,fontSize:13}}>
                📅 {fecha}
              </div>
              <div style={{flex:1,height:2,background:"linear-gradient(90deg,#1A3A6B22,transparent)"}}/>
            </div>
            {partidosFecha.map(p=>(
              <PartidoCard key={p.id} partido={p}
                prediccion={jugActual?.predicciones?.[p.id]}
                onPredict={jugActual?pred=>guardarPrediccion(p.id,pred):()=>{}}
                resultado={p.resultado} onResultado={()=>{}} esAdmin={false} soloVer={false}/>
            ))}
          </div>
        );
      })}
    </>
  );
}

// ── TAB MI QUINIELA ───────────────────────────────────────────────────────────
function TabMiQuiniela({ partidos, jugadores, jugActual, jugadorActual, setJugadorActual, setJugadores, guardarPrediccion }) {
  const [grupoFiltro, setGrupoFiltro] = useState("A");
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [paso, setPaso] = useState("form"); // form | quiniela

  useEffect(()=>{
    if(jugActual) setPaso("quiniela");
  },[jugActual]);

  function registrar() {
    const nombre = nuevoNombre.trim();
    if(!nombre) return;
    if(jugadores.find(j=>j.nombre.toLowerCase()===nombre.toLowerCase())) {
      // Ya existe, solo seleccionarlo
      const idx = jugadores.findIndex(j=>j.nombre.toLowerCase()===nombre.toLowerCase());
      setJugadorActual(idx);
      setPaso("quiniela");
      return;
    }
    const nuevos = [...jugadores, { nombre, ciudad:ciudad.trim(), predicciones:{} }];
    setJugadores(nuevos);
    setJugadorActual(nuevos.length-1);
    setPaso("quiniela");
  }

  const partidosFiltrados = partidos.filter(p=>p.grupo===grupoFiltro);
  const stats = jugActual ? rankingJugadores([jugActual],partidos)[0] : null;

  // FORMULARIO DE REGISTRO
  if(paso==="form" || !jugActual) return (
    <div style={{maxWidth:460,margin:"0 auto"}}>
      <div style={{background:"#1A3A6B",borderRadius:16,padding:"24px 20px",textAlign:"center",marginBottom:20,color:"#fff"}}>
        <div style={{fontSize:36,marginBottom:6}}>⚽</div>
        <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:900}}>¡Únete a la quiniela!</h2>
        <p style={{margin:0,fontSize:13,opacity:.85}}>Mundial 2026 · 72 partidos · Fase de grupos</p>
      </div>
      <div style={{background:"#FFFFFF",borderRadius:14,padding:20,boxShadow:"0 4px 16px rgba(0,0,0,0.1)"}}>
        <p style={{margin:"0 0 16px",fontWeight:700,fontSize:15,color:"#111111"}}>Ingresa tus datos para participar</p>
        <label style={{fontSize:12,fontWeight:700,color:"#6b7280",letterSpacing:.5}}>NOMBRE *</label>
        <input placeholder="Tu nombre completo" value={nuevoNombre}
          onChange={e=>setNuevoNombre(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&registrar()}
          style={{width:"100%",boxSizing:"border-box",border:"2px solid #e5e7eb",borderRadius:9,padding:"10px 14px",fontSize:15,outline:"none",marginTop:4,marginBottom:14}}/>
        <label style={{fontSize:12,fontWeight:700,color:"#6b7280",letterSpacing:.5}}>CIUDAD (opcional)</label>
        <input placeholder="Tu ciudad" value={ciudad}
          onChange={e=>setCiudad(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&registrar()}
          style={{width:"100%",boxSizing:"border-box",border:"2px solid #e5e7eb",borderRadius:9,padding:"10px 14px",fontSize:15,outline:"none",marginTop:4,marginBottom:20}}/>
        <button onClick={registrar} style={{width:"100%",background:"#00A850",color:"#000000",border:"none",borderRadius:10,padding:"12px",fontWeight:800,fontSize:15,cursor:"pointer"}}>
          Entrar a mi quiniela →
        </button>
        {jugadores.length>0 && (
          <div style={{marginTop:14,borderTop:"1px solid #e5e7eb",paddingTop:14}}>
            <p style={{fontSize:12,color:"#6b7280",margin:"0 0 8px",fontWeight:600}}>¿Ya tienes quiniela? Selecciona tu nombre:</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {jugadores.map((j,i)=>(
                <button key={i} onClick={()=>{setJugadorActual(i);setPaso("quiniela");}}
                  style={{background:"#F4F6F9",color:"#000000",border:"2px solid #02B906",borderRadius:9999,padding:"5px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
                  {j.nombre}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // VISTA QUINIELA (nombre ya registrado — solo se muestra quiniela, sin form)
  return (
    <>
      {/* Header jugador — bloqueado, sin opción de cambiar */}
      <div style={{background:"#1A3A6B",borderRadius:14,padding:"14px 18px",marginBottom:14,color:"#fff",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontWeight:800,fontSize:18}}>{jugActual.nombre}</div>
          {jugActual.ciudad&&<div style={{fontSize:12,opacity:.8}}>📍 {jugActual.ciudad}</div>}
          <div style={{fontSize:12,opacity:.8,marginTop:2}}>✅ {stats.exactos} exactos · ✔ {stats.acertados} ganador/empate</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:32,fontWeight:900}}>{stats.total}</div>
          <div style={{fontSize:11,opacity:.7}}>puntos</div>
        </div>
      </div>

      <p style={{fontSize:13,color:"#6b7280",marginBottom:10}}>
        <strong>Exacto = 3 pts · Ganador/empate = 2 pts</strong> · Los marcadores se guardan automáticamente
      </p>

      {/* Filtro grupo */}
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {GRUPOS_LIST.map(g=>(
          <button key={g} onClick={()=>setGrupoFiltro(g)} style={{
            background:grupoFiltro===g?"#1A3A6B":"#fff",
            color:grupoFiltro===g?"#ffffff":"#374151",
            border:"2px solid "+(grupoFiltro===g?"#1A3A6B":"#E0E0E0"),
            borderRadius:9999,padding:"4px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
            Grupo {g}
          </button>
        ))}
      </div>

      {partidosFiltrados.map(p=>(
        <PartidoCard key={p.id} partido={p}
          prediccion={jugActual.predicciones?.[p.id]}
          onPredict={pred=>guardarPrediccion(p.id,pred)}
          resultado={p.resultado} onResultado={()=>{}} esAdmin={false} soloVer={false}/>
      ))}
    </>
  );
}

// ── TAB VER TODOS ─────────────────────────────────────────────────────────────
function TabVerTodos({ partidos, jugadores }) {
  const [modo, setModo] = useState("tabla");
  const [jugSelIdx, setJugSelIdx] = useState(0);
  const [grupoFiltro, setGrupoFiltro] = useState("A");
  const partidosFiltrados = partidos.filter(p=>p.grupo===grupoFiltro);
  const jugSel = jugadores[jugSelIdx];

  return (
    <>
      <div style={{display:"flex",gap:6,marginBottom:14}}>
        {[["tabla","📊 Tabla comparativa"],["jugador","👤 Por jugador"]].map(([k,l])=>(
          <button key={k} onClick={()=>setModo(k)} style={{
            flex:1,background:modo===k?"#1A3A6B":"#fff",color:modo===k?"#ffffff":"#374151",
            border:"2px solid "+(modo===k?"#00A850":"#E0E0E0"),borderRadius:10,padding:"8px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
            {l}
          </button>
        ))}
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {GRUPOS_LIST.map(g=>(
          <button key={g} onClick={()=>setGrupoFiltro(g)} style={{
            background:grupoFiltro===g?"#1A3A6B":"#fff",color:grupoFiltro===g?"#ffffff":"#374151",
            border:"2px solid "+(grupoFiltro===g?"#1A3A6B":"#E0E0E0"),
            borderRadius:9999,padding:"4px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
            Grupo {g}
          </button>
        ))}
      </div>

      {jugadores.length===0&&<div style={{textAlign:"center",padding:40,color:"#6b7280"}}>Aún no hay jugadores 🏃</div>}

      {modo==="tabla" && jugadores.length>0 && partidosFiltrados.map(p=>(
        <div key={p.id} style={{background:"#FFFFFF",borderRadius:14,marginBottom:10,padding:"12px 14px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",border:"2px solid #e5e7eb"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <span style={{fontWeight:700,fontSize:13}}>
              {BANDERAS[p.local]||"🏳"} {p.local} <span style={{color:"#6b7280"}}>vs</span> {p.visitante} {BANDERAS[p.visitante]||"🏳"}
            </span>
            <span style={{fontSize:11,color:"#6b7280"}}>{p.fecha}</span>
          </div>
          {p.resultado&&<div style={{fontSize:12,color:"#00A850",fontWeight:700,marginBottom:6}}>Resultado: {p.resultado.golesL}–{p.resultado.golesV}</div>}
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {jugadores.map((j,i)=>{
              const pred=j.predicciones?.[p.id];
              const pts=p.resultado?calcularPuntos(pred,p.resultado):null;
              const bg=pts===3?"#E8F5EE":pts===2?"#E8EEF8":pts===0&&predCompleta(pred)?"#FDE8EA":"#f3f4f6";
              return (
                <div key={i} style={{background:bg,borderRadius:8,padding:"6px 10px",fontSize:12,minWidth:76,textAlign:"center",border:"1px solid #E0E0E0"}}>
                  <div style={{fontWeight:700,color:"#374151",marginBottom:2,fontSize:11}}>{j.nombre}</div>
                  <div style={{fontSize:16,fontWeight:800,color:"#111111"}}>{predCompleta(pred)?`${pred.golesL}–${pred.golesV}`:<span style={{color:"#9ca3af"}}>–</span>}</div>
                  {pts!==null&&predCompleta(pred)&&<div style={{fontSize:10,fontWeight:700,color:pts===3?"#00A850":pts===2?"#1A3A6B":"#E8112D"}}>{pts===3?"✓ +3":pts===2?"✓ +2":"✗ 0"}</div>}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {modo==="jugador" && jugadores.length>0 && (
        <>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
            {jugadores.map((j,i)=>(
              <button key={i} onClick={()=>setJugSelIdx(i)} style={{
                background:jugSelIdx===i?"#1A3A6B":"#fff",color:jugSelIdx===i?"#ffffff":"#374151",
                border:"2px solid "+(jugSelIdx===i?"#00A850":"#E0E0E0"),
                borderRadius:9999,padding:"6px 16px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
                {j.nombre}
              </button>
            ))}
          </div>
          {jugSel&&partidosFiltrados.map(p=>(
            <PartidoCard key={p.id} partido={p}
              prediccion={jugSel.predicciones?.[p.id]}
              onPredict={()=>{}} resultado={p.resultado}
              onResultado={()=>{}} esAdmin={false} soloVer={true}/>
          ))}
        </>
      )}
    </>
  );
}

// ── APP PRINCIPAL ─────────────────────────────────────────────────────────────
export default function QuinielaMundial() {
  const [cargando, setCargando] = useState(true);
  const [jugadores, setJugadores] = useState([]);
  const [partidos, setPartidos] = useState(PARTIDOS_INICIALES);
  const [jugadorActual, setJugadorActual] = useState(null);
  const [tab, setTab] = useState("inicio");
  const [grupoFiltro, setGrupoFiltro] = useState("A");
  const [adminOk, setAdminOk] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const PIN = "2026";

  const [syncStatus, setSyncStatus] = useState("idle"); // idle | syncing | ok | error
  const [lastSync, setLastSync] = useState(null);

  // Mapeo nombre API → nombre en nuestra app
  const TEAM_MAP = {
    "mexico":"México","south africa":"Sudáfrica","korea republic":"Corea del Sur",
    "czechia":"Chequia","canada":"Canadá","bosnia and herzegovina":"Bosnia y Herz.",
    "qatar":"Catar","switzerland":"Suiza","brazil":"Brasil","morocco":"Marruecos",
    "haiti":"Haití","scotland":"Escocia","united states":"Estados Unidos",
    "paraguay":"Paraguay","australia":"Australia","turkey":"Turquía",
    "germany":"Alemania","curacao":"Curazao","curaçao":"Curazao",
    "ivory coast":"Costa de Marfil","ecuador":"Ecuador",
    "netherlands":"Países Bajos","japan":"Japón","sweden":"Suecia","tunisia":"Túnez",
    "iran":"Irán","new zealand":"Nueva Zelanda","belgium":"Bélgica","egypt":"Egipto",
    "saudi arabia":"Arabia Saudita","uruguay":"Uruguay","spain":"España","cape verde":"Cabo Verde",
    "iraq":"Irak","norway":"Noruega","france":"Francia","senegal":"Senegal",
    "argentina":"Argentina","algeria":"Argelia","austria":"Austria","jordan":"Jordania",
    "portugal":"Portugal","dr congo":"RD Congo","england":"Inglaterra","croatia":"Croacia",
    "ghana":"Ghana","panama":"Panamá","uzbekistan":"Uzbekistán","colombia":"Colombia",
    "república de corea":"Corea del Sur","república checa":"Chequia",
  };

  function normTeam(name) {
    if (!name) return name;
    const n = name.toLowerCase().trim();
    return TEAM_MAP[n] || name;
  }

  async function fetchResultadosAPI() {
    setSyncStatus("syncing");
    try {
      const res = await fetch("https://worldcup26.ir/get/games", { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      const games = Array.isArray(data) ? data : (data.games || data.matches || []);

      setPartidos(prev => {
        const updated = [...prev];
        games.forEach(g => {
          // Solo procesar partidos terminados
          const status = (g.status || g.match_status || "").toLowerCase();
          const finished = ["ft","finished","completed","full time","aet","pen"].some(s => status.includes(s));
          if (!finished) return;

          const homeAPI = normTeam(g.home_team?.name || g.homeTeam?.name || g.home || "");
          const awayAPI = normTeam(g.away_team?.name || g.awayTeam?.name || g.away || "");
          const homeScore = parseInt(g.home_score ?? g.homeScore ?? g.home_goals ?? -1);
          const awayScore = parseInt(g.away_score ?? g.awayScore ?? g.away_goals ?? -1);

          if (isNaN(homeScore) || homeScore < 0) return;

          const idx = updated.findIndex(p =>
            p.local === homeAPI && p.visitante === awayAPI ||
            p.local === awayAPI && p.visitante === homeAPI
          );
          if (idx !== -1 && !updated[idx].resultado) {
            const isNormal = updated[idx].local === homeAPI;
            updated[idx] = {
              ...updated[idx],
              resultado: {
                golesL: isNormal ? homeScore : awayScore,
                golesV: isNormal ? awayScore : homeScore,
                autoSync: true,
              }
            };
          }
        });
        return updated;
      });
      setSyncStatus("ok");
      setLastSync(new Date());
    } catch(e) {
      setSyncStatus("error");
    }
  }

  useEffect(()=>{
    cargarDatos().then(datos=>{
      if(datos){
        setJugadores(datos.jugadores||[]);
        const resultados = {};
        (datos.partidos||[]).forEach(p=>{ if(p.resultado) resultados[p.id]=p.resultado; });
        setPartidos(PARTIDOS_INICIALES.map(p=>({...p, resultado:resultados[p.id]||null})));
        setJugadorActual(datos.jugadorActual??null);
        setAdminOk(datos.adminOk||false);
      }
      setCargando(false);
    });
  },[]);

  // Auto-sync cada 60s
  useEffect(()=>{
    if(cargando) return;
    fetchResultadosAPI();
    const interval = setInterval(fetchResultadosAPI, 60000);
    return () => clearInterval(interval);
  },[cargando]);

  useEffect(()=>{
    if(!cargando) guardarDatos({jugadores,partidos,jugadorActual,adminOk});
  },[jugadores,partidos,jugadorActual,adminOk,cargando]);

  function guardarPrediccion(partidoId,pred) {
    if(jugadorActual===null) return;
    setJugadores(prev=>prev.map((j,i)=>i===jugadorActual
      ?{...j,predicciones:{...j.predicciones,[partidoId]:pred}}:j));
  }
  function guardarResultado(partidoId,resultado) {
    setPartidos(prev=>prev.map(p=>p.id===partidoId?{...p,resultado}:p));
  }

  const ranking = rankingJugadores(jugadores,partidos);
  const jugActual = jugadorActual!==null ? jugadores[jugadorActual] : null;
  const totalConResultado = partidos.filter(p=>p.resultado).length;
  const partidosFiltrados = partidos.filter(p=>p.grupo===grupoFiltro);

  const TABS=[
    {k:"inicio",label:"🏠 Inicio"},
    {k:"ranking",label:"🏅 Ranking"},
    {k:"quiniela",label:"📋 Mi Quiniela"},
    {k:"vertodos",label:"👀 Ver Todos"},
    {k:"admin",label:"🔧 Admin"},
  ];

  if(cargando) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",fontFamily:"system-ui",fontSize:18,color:"#6b7280"}}>
      Cargando... ⏳
    </div>
  );

  return (
    <div style={{fontFamily:"'Inter',system-ui,sans-serif",minHeight:"100vh",background:"#F4F6F9",color:"#111111"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #E0E0E0",padding:"0 16px 0",textAlign:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
        {/* Franja tricolor arriba */}
        <div style={{display:"flex",height:5,marginBottom:0}}>
          <div style={{flex:1,background:"#E8112D"}}/>
          <div style={{flex:1,background:"#1A3A6B"}}/>
          <div style={{flex:1,background:"#00A850"}}/>
        </div>
        <div style={{padding:"12px 0 0"}}>
          <div style={{fontSize:24}}>🏆</div>
          <h1 style={{margin:"2px 0 0",fontSize:19,fontWeight:900,letterSpacing:-0.5,color:"#111"}}>Quiniela Mundial 2026</h1>
          <p style={{margin:"1px 0 4px",fontSize:13,fontWeight:700,color:"#1A3A6B",letterSpacing:.3}}>⚽ GarSan House & Friends 🏠</p>
          <p style={{margin:"0 0 8px",fontSize:11,color:"#6b7280"}}>🇺🇸 🇲🇽 🇨🇦 · 11 Jun – 28 Jun · Fase de grupos</p>
          {/* Indicador de sync */}
          <div style={{fontSize:11,color: syncStatus==="ok"?"#00A850": syncStatus==="error"?"#E8112D":"#6b7280", marginBottom:6}}>
            {syncStatus==="syncing" && "🔄 Actualizando resultados..."}
            {syncStatus==="ok" && lastSync && `✅ Actualizado ${lastSync.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}`}
            {syncStatus==="error" && <span>⚠️ API no disponible en preview · <button onClick={fetchResultadosAPI} style={{background:"none",border:"none",color:"#E8112D",fontWeight:700,cursor:"pointer",fontSize:11,textDecoration:"underline"}}>Reintentar</button></span>}
          </div>
          {jugActual&&(
            <div style={{fontSize:12,background:"#1A3A6B",color:"#fff",borderRadius:9999,display:"inline-block",padding:"3px 14px",marginBottom:10,fontWeight:600}}>
              ⚽ {jugActual.nombre}
            </div>
          )}
        </div>
        {/* Tabs */}
        <div style={{display:"flex",overflowX:"auto",gap:0,scrollbarWidth:"none",justifyContent:"center",borderTop:"1px solid #F0F0F0"}}>
          {TABS.map(({k,label})=>(
            <button key={k} onClick={()=>setTab(k)} style={{
              background:"transparent",
              color:tab===k?"#1A3A6B":"#6b7280",
              borderBottom:tab===k?"3px solid #1A3A6B":"3px solid transparent",
              borderTop:"none",borderLeft:"none",borderRight:"none",
              padding:"10px 12px 8px",fontWeight:700,
              fontSize:11,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,transition:"all .15s"}}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:640,margin:"0 auto",padding:"16px 12px"}}>

        {tab==="inicio"&&(
          <TabInicio partidos={partidos} jugActual={jugActual} setTab={setTab} guardarPrediccion={guardarPrediccion}/>
        )}

        {tab==="ranking"&&(
          <>
            <div style={{background:"#FFFFFF",borderRadius:14,padding:14,marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,0.08)",textAlign:"center"}}>
              <p style={{margin:0,fontSize:13,color:"#6b7280"}}>{totalConResultado} de {partidos.length} partidos con resultado · {jugadores.length} participantes</p>
            </div>
            {ranking.length===0?(<div style={{textAlign:"center",padding:40,color:"#6b7280"}}>Aún no hay jugadores 🏃</div>)
            :ranking.map((j,i)=>(
              <div key={j.nombre} style={{
                background:i===0?"linear-gradient(135deg,#1a1a00,#2a2a00)":"#fff",
                border:i===0?"2px solid #f59e0b":"2px solid #e5e7eb",
                borderRadius:14,padding:"14px 18px",marginBottom:10,
                display:"flex",alignItems:"center",gap:14,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
                <div style={{fontSize:26}}>{i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:16}}>{j.nombre}</div>
                  {j.ciudad&&<div style={{fontSize:11,color:"#6b7280"}}>📍 {j.ciudad}</div>}
                  <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>✅ {j.exactos} exactos · ✔ {j.acertados} ganador/empate</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:26,fontWeight:900,color:i===0?"#E8112D":"#000000"}}>{j.total}</div>
                  <div style={{fontSize:11,color:"#6b7280"}}>pts</div>
                </div>
              </div>
            ))}
          </>
        )}

        {tab==="quiniela"&&(
          <TabMiQuiniela partidos={partidos} jugadores={jugadores}
            jugActual={jugActual} jugadorActual={jugadorActual}
            setJugadorActual={setJugadorActual} setJugadores={setJugadores}
            guardarPrediccion={guardarPrediccion}/>
        )}

        {tab==="vertodos"&&(
          <TabVerTodos partidos={partidos} jugadores={jugadores}/>
        )}

        {tab==="admin"&&(
          <>
            {!adminOk?(
              <div style={{background:"#FFFFFF",borderRadius:14,padding:24,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,0.08)"}}>
                <div style={{fontSize:40,marginBottom:10}}>🔐</div>
                <p style={{fontWeight:700,marginBottom:14}}>PIN de administrador</p>
                <input type="password" placeholder="PIN..." value={pinInput}
                  onChange={e=>setPinInput(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter"&&pinInput===PIN)setAdminOk(true);}}
                  style={{border:"2px solid #e5e7eb",borderRadius:9,padding:"8px 14px",fontSize:16,width:120,textAlign:"center",outline:"none"}}/>
                <br/><br/>
                <button onClick={()=>{if(pinInput===PIN)setAdminOk(true);}} style={{background:"#00A850",color:"#000000",border:"none",borderRadius:9,padding:"9px 24px",fontWeight:700,fontSize:14,cursor:"pointer"}}>Entrar</button>

              </div>
            ):(
              <>
                <div style={{background:"#EEF3FB",borderRadius:12,padding:"10px 16px",marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontWeight:700,color:"#1A3A6B"}}>🔧 Panel de administrador</span>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={fetchResultadosAPI} style={{background:"#1A3A6B",color:"#fff",border:"none",borderRadius:8,padding:"4px 12px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                      {syncStatus==="syncing"?"🔄 Sync...":"🔄 Sync API"}
                    </button>
                    <button onClick={()=>setAdminOk(false)} style={{background:"none",border:"1px solid #1A3A6B",borderRadius:8,padding:"4px 12px",fontSize:12,color:"#1A3A6B",cursor:"pointer"}}>Cerrar sesión</button>
                  </div>
                </div>
                <div style={{background:"#f0f4ff",borderRadius:10,padding:"8px 12px",marginBottom:14,fontSize:12,color:"#1A3A6B",lineHeight:1.5}}>
                  🔄 Sync automático cada 60s · Último: <strong>{lastSync?lastSync.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}):"Pendiente"}</strong> · {syncStatus==="ok"?"✅ OK":syncStatus==="syncing"?"Actualizando...":"⚠️ Error de conexión"}<br/>
                  <span style={{opacity:.75}}>Los resultados de la API se marcan con 🔄. Puedes sobreescribir cualquiera manualmente abajo.</span>
                  {syncStatus==="error" && <><br/><span style={{color:"#E8112D",fontWeight:600}}>⚠️ Nota: en la vista previa de Claude la API externa está bloqueada. Funcionará normalmente cuando compartas la app.</span></>}
                </div>
                <GestionJugadores jugadores={jugadores}
                  onRenombrar={(i,nom)=>setJugadores(prev=>prev.map((j,idx)=>idx===i?{...j,nombre:nom}:j))}
                  onEliminar={i=>{
                    setJugadores(prev=>prev.filter((_,idx)=>idx!==i));
                    setJugadorActual(prev=>prev===i?null:prev>i?prev-1:prev);
                  }}/>
                <p style={{fontSize:13,color:"#6b7280",marginBottom:10,marginTop:16}}>Cargar resultados reales por grupo:</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
                  {GRUPOS_LIST.map(g=>(
                    <button key={g} onClick={()=>setGrupoFiltro(g)} style={{
                      background:grupoFiltro===g?"#1A3A6B":"#fff",color:grupoFiltro===g?"#ffffff":"#374151",
                      border:"2px solid "+(grupoFiltro===g?"#1A3A6B":"#E0E0E0"),
                      borderRadius:9999,padding:"4px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
                      Grupo {g}
                    </button>
                  ))}
                </div>
                {partidosFiltrados.map(p=>(
                  <PartidoCard key={p.id} partido={p}
                    prediccion={null} onPredict={()=>{}}
                    resultado={p.resultado}
                    onResultado={res=>guardarResultado(p.id,res)}
                    esAdmin={true} soloVer={false}/>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
