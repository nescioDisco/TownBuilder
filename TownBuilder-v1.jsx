import { useState, useEffect, useRef } from "react";

// ── CITIZEN NAMES ─────────────────────────────────────────────────────────

const NAMES = [
  "Aldric","Maren","Oswin","Elara","Brynn","Colt","Sera","Finn",
  "Wren","Bram","Lys","Garet","Nora","Thane","Petra","Rowan",
  "Dax","Isolde","Cade","Fern","Leif","Sable","Corvin","Amara",
  "Joss","Tilda","Remy","Vesper","Cian","Solen","Wyn","Brice",
];

// ── BUILDING DEFINITIONS ──────────────────────────────────────────────────

const BLDG_DEF = {
  farm: {
    name:"Farm", icon:"🌾", buildCost:{ wood:20, gold:10 },
    maxWorkers:(b) => 3 + (b.upgrades.tools||0),
    calcProd:(b) => ({
      food: 2 + (b.upgrades.plots||0)*3 + (b.workerIds.length)*(2+(b.upgrades.fertilizer||0))
    }),
    upgrades:{
      plots:      { name:"Field Plots",  icon:"🌱", max:3, cost:{ wood:20, gold:15 }, desc:"+3 food/turn per level" },
      fertilizer: { name:"Fertilizer",   icon:"🌿", max:2, cost:{ gold:20 },          desc:"+1 food per worker/turn" },
      tools:      { name:"Iron Tools",   icon:"⚒️", max:2, cost:{ wood:10, gold:25 }, desc:"+1 max worker" },
    },
  },
  lumberyard: {
    name:"Lumberyard", icon:"🪵", buildCost:{ wood:15, gold:5 },
    maxWorkers:(b) => 3 + (b.upgrades.axes||0),
    calcProd:(b) => ({
      wood: 1 + (b.upgrades.grove||0)*2 + (b.workerIds.length)*(2+(b.upgrades.sawmill||0))
    }),
    upgrades:{
      grove:   { name:"Expand Grove", icon:"🌲", max:3, cost:{ wood:15, gold:10 }, desc:"+2 wood/turn per level" },
      axes:    { name:"Better Axes",  icon:"🪓", max:2, cost:{ gold:20 },          desc:"+1 max worker" },
      sawmill: { name:"Sawmill",      icon:"⚙️", max:1, cost:{ wood:30, gold:40 }, desc:"+1 wood per worker/turn" },
    },
  },
  mine: {
    name:"Mine", icon:"⛏️", buildCost:{ wood:25, gold:20 },
    maxWorkers:(b) => 2 + (b.upgrades.shafts||0),
    calcProd:(b) => ({
      gold: 1 + (b.upgrades.depth||0)*2 + (b.workerIds.length)*(2+(b.upgrades.picks||0))
    }),
    upgrades:{
      depth:  { name:"Deeper Shaft", icon:"🕳️", max:3, cost:{ wood:20, gold:15 }, desc:"+2 gold/turn per level" },
      shafts: { name:"Extra Shaft",  icon:"⛏️", max:2, cost:{ wood:25, gold:20 }, desc:"+1 max worker" },
      picks:  { name:"Steel Picks",  icon:"🔩", max:2, cost:{ wood:10, gold:30 }, desc:"+1 gold per worker/turn" },
    },
  },
  house: {
    name:"House", icon:"🏠", buildCost:{ wood:30, gold:10 },
    maxWorkers:() => 0,
    calcProd:(b) => ({ happiness:(b.upgrades.comfort||0)*5 }),
    upgrades:{
      rooms:   { name:"Extra Rooms",  icon:"🛏️", max:2, cost:{ wood:25, gold:15 }, desc:"+5 max population per level" },
      comfort: { name:"Furnishings",  icon:"🪑", max:2, cost:{ gold:20 },           desc:"+5 joy/turn per level" },
    },
  },
  tavern: {
    name:"Tavern", icon:"🍺", buildCost:{ wood:20, gold:30 },
    maxWorkers:(b) => 2 + (b.upgrades.hall||0),
    calcProd:(b) => ({
      gold:      2 + (b.upgrades.hall||0)*2 + (b.upgrades.drinks||0)*3 + (b.workerIds.length)*2,
      happiness: 5 + (b.upgrades.drinks||0)*3 + (b.workerIds.length)*3,
    }),
    upgrades:{
      hall:   { name:"Larger Hall",  icon:"🏛️", max:2, cost:{ wood:20, gold:20 }, desc:"+1 max worker & +2 gold/turn" },
      drinks: { name:"Fine Spirits", icon:"🥂", max:2, cost:{ gold:25 },           desc:"+3 gold & +3 joy/turn per level" },
    },
  },
};

const EVENTS = [
  { msg:"A bountiful harvest fills the granaries.",          fx:{ food:+20 },              w:3 },
  { msg:"Merchants arrive with laden carts.",                fx:{ gold:+25 },              w:3 },
  { msg:"Bandits raid the outskirts at nightfall.",          fx:{ gold:-15 },              w:2 },
  { msg:"A fierce storm fells trees and batters rooftops.",  fx:{ wood:-12 },              w:2 },
  { msg:"Wandering performers lift the town's spirits.",     fx:{ happiness:+15 },         w:2 },
  { msg:"The wells run dry. Crops wither in the heat.",      fx:{ food:-15 },              w:1 },
  { msg:"Sickness passes through the poorer quarters.",      fx:{ food:-8, happiness:-8 }, w:1 },
  { msg:null,                                                fx:{},                        w:6 },
];

const INITIAL = {
  townName:"Ashford", turn:1,
  gold:80, wood:60, food:50, happiness:70,
  citizens:[
    {id:"c1",name:"Aldric"},{id:"c2",name:"Maren"},
    {id:"c3",name:"Oswin"},{id:"c4",name:"Elara"},
    {id:"c5",name:"Brynn"},{id:"c6",name:"Colt"},
    {id:"c7",name:"Sera"}, {id:"c8",name:"Finn"},
  ],
  buildings:[
    { id:"b1", type:"farm",  workerIds:["c1","c2"], upgrades:{} },
    { id:"b2", type:"house", workerIds:[], upgrades:{} },
  ],
  nextBuildingId:3,
  nextCitizenId:9,
  pendingBuilds:[],
  log:[],
  flavor:"The settlement of Ashford stirs to life in the valley. Aldric and Maren have already begun tilling the fields.",
};

// ── GAME LOGIC ─────────────────────────────────────────────────────────────

function calcMaxPop(buildings) {
  return 10 + buildings
    .filter(b => b.type==="house")
    .reduce((s,b) => s + 10 + (b.upgrades.rooms||0)*5, 0);
}

function calcAllProd(buildings) {
  let gold=0, wood=0, food=0, happiness=0;
  for (const b of buildings) {
    const p = BLDG_DEF[b.type].calcProd(b);
    gold      += p.gold      || 0;
    wood      += p.wood      || 0;
    food      += p.food      || 0;
    happiness += p.happiness || 0;
  }
  return { gold, wood, food, happiness };
}

function pickEvent() {
  const total = EVENTS.reduce((s,e) => s+e.w, 0);
  let r = Math.random() * total;
  for (const e of EVENTS) { r -= e.w; if (r<=0) return e; }
  return EVENTS[EVENTS.length-1];
}

function nextTurn(s) {
  const pendingBuilds = s.pendingBuilds || [];
  const prod   = calcAllProd(s.buildings);
  const maxPop = calcMaxPop(s.buildings);
  const cons   = { food: Math.ceil(s.citizens.length * 0.4), happiness: 3 };

  const ev   = pickEvent();
  const msgs = [];
  const evFx = ev.msg ? { ...ev.fx } : {};
  if (ev.msg) msgs.push(ev.msg);

  const Δg = prod.gold      + (evFx.gold      || 0);
  const Δw = prod.wood      + (evFx.wood      || 0);
  const Δf = prod.food - cons.food      + (evFx.food      || 0);
  const Δh = prod.happiness - cons.happiness + (evFx.happiness || 0);

  const newFood = Math.max(0, s.food + Δf);
  let citizens  = [...s.citizens];
  let buildings = s.buildings;
  let nextCitizenId = s.nextCitizenId;

  if (newFood > 0 && citizens.length < maxPop) {
    const name = NAMES[nextCitizenId % NAMES.length];
    citizens = [...citizens, { id:`c${nextCitizenId}`, name }];
    nextCitizenId++;
    msgs.push(`${name} joins the settlement.`);
  } else if (newFood === 0 && citizens.length > 1) {
    const assignedIds = new Set(s.buildings.flatMap(b => b.workerIds));
    const unassigned  = citizens.filter(c => !assignedIds.has(c.id));
    const toRemove    = unassigned.length > 0 ? unassigned[0] : citizens[citizens.length-1];
    msgs.push(`${toRemove.name} leaves the settlement.`);
    citizens  = citizens.filter(c => c.id !== toRemove.id);
    buildings = buildings.map(b => ({
      ...b, workerIds: b.workerIds.filter(id => id !== toRemove.id)
    }));
  }

  return {
    ...s,
    turn:  s.turn + 1,
    gold:  Math.max(0, s.gold + Δg),
    wood:  Math.max(0, s.wood + Δw),
    food:  newFood,
    happiness: Math.min(100, Math.max(0, s.happiness + Δh)),
    citizens, buildings, nextCitizenId, pendingBuilds:[],
    log:[...s.log, {
      turn:s.turn, msgs, prod, cons, evFx,
      built: pendingBuilds.map(b => b.name),
      buildCosts: pendingBuilds.reduce((a,b) => ({
        gold:a.gold+(b.cost.gold||0), wood:a.wood+(b.cost.wood||0)
      }), {gold:0,wood:0}),
      Δg, Δw, Δf, Δh, Δpop: citizens.length - s.citizens.length,
      totals: {
        gold:      Math.max(0, s.gold + Δg),
        wood:      Math.max(0, s.wood + Δw),
        food:      newFood,
        happiness: Math.min(100, Math.max(0, s.happiness + Δh)),
      },
    }].slice(-40),
  };
}

// ── API ────────────────────────────────────────────────────────────────────

async function getFlavor(prev, next, msgs) {
  const bldgs = prev.buildings.map(b => `${BLDG_DEF[b.type].name}(${b.workerIds.length}w)`).join(", ") || "none";
  const prompt = `Town: ${prev.townName} | Turn ${prev.turn}
Gold ${prev.gold}→${next.gold}, Wood ${prev.wood}→${next.wood}, Food ${prev.food}→${next.food}
People: ${prev.citizens.length}→${next.citizens.length} | Joy: ${prev.happiness}→${next.happiness}%
Buildings: ${bldgs}
Events: ${msgs.length ? msgs.join(" ") : "Nothing unusual."}`;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        model:"claude-sonnet-4-20250514", max_tokens:1000,
        system:"You are a narrator for a cozy medieval town-building game. Write exactly 1–2 short evocative sentences describing this turn. Be specific. Tone: warm but occasionally foreboding. No markdown, no quotes, no preamble.",
        messages:[{role:"user", content:prompt}],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text?.trim() || "";
  } catch { return ""; }
}

// ── COLORS & FONTS ────────────────────────────────────────────────────────

const C = {
  bg:"#17110a", stone:"#211808", dark:"#2c1f0d", card:"#221609",
  gold:"#c9943a", goldDim:"#7a5820", parch:"#f0dfa8",
  parchDim:"#9a8660", border:"rgba(201,148,58,0.25)",
  green:"#7ec87e", red:"#e07070",
};
const FONT  = "'Crimson Text', Georgia, serif";
const DFONT = "'Cinzel', Georgia, serif";

// ── PIPS ──────────────────────────────────────────────────────────────────

function Pips({ level, max }) {
  return (
    <span style={{letterSpacing:"3px", fontSize:"10px", flexShrink:0}}>
      {Array.from({length:max},(_,i) => (
        <span key={i} style={{color:i<level?C.gold:C.goldDim}}>{i<level?"●":"○"}</span>
      ))}
    </span>
  );
}

// ── BUILDING CARD ─────────────────────────────────────────────────────────

function BuildingCard({ building, buildingNum, game, onAssign, onRemove, onUpgrade }) {
  const [showPicker, setShowPicker] = useState(false);
  const def    = BLDG_DEF[building.type];
  const prod   = def.calcProd(building);
  const maxW   = def.maxWorkers(building);
  const assigned   = game.citizens.filter(c => building.workerIds.includes(c.id));
  const allAssigned = new Set(game.buildings.flatMap(b => b.workerIds));
  const available  = game.citizens.filter(c => !allAssigned.has(c.id));

  const prodParts = [
    prod.food      && `🌾 +${prod.food}/t`,
    prod.wood      && `🪵 +${prod.wood}/t`,
    prod.gold      && `🪙 +${prod.gold}/t`,
    prod.happiness && `✨ +${prod.happiness}/t`,
  ].filter(Boolean);

  const s = {
    card:{ background:C.card, border:`1px solid ${C.border}`, borderRadius:"10px", padding:"13px", marginBottom:"10px" },
    hdr:{ display:"flex", justifyContent:"space-between", alignItems:"center",
      paddingBottom:"8px", marginBottom:"4px", borderBottom:`1px solid ${C.border}` },
    title:{ fontFamily:DFONT, fontSize:"13px", color:C.gold },
    output:{ fontSize:"12px", color:C.green, textAlign:"right" },
    sLbl:{ fontFamily:DFONT, fontSize:"9px", color:C.goldDim, letterSpacing:"2px",
      textTransform:"uppercase", margin:"10px 0 5px" },
    wRow:{ display:"flex", justifyContent:"space-between", alignItems:"center",
      padding:"3px 0", fontSize:"13px", borderBottom:`1px solid rgba(240,223,168,0.05)` },
    rmBtn:{ background:"transparent", border:"none", color:C.red,
      cursor:"pointer", fontSize:"11px", fontFamily:FONT, padding:"0 4px" },
    aBtn:{ background:"transparent", border:`1px solid ${C.border}`, color:C.gold,
      cursor:"pointer", fontSize:"11px", padding:"3px 10px", borderRadius:"3px",
      fontFamily:FONT, marginTop:"6px", display:"inline-block" },
    picker:{ background:C.stone, border:`1px solid ${C.border}`, borderRadius:"6px",
      marginTop:"4px", overflow:"hidden" },
    pItem:{ padding:"6px 10px", fontSize:"13px", cursor:"pointer", color:C.parch,
      borderBottom:`1px solid rgba(240,223,168,0.06)` },
    uRow:{ display:"flex", alignItems:"center", gap:"8px", padding:"5px 0",
      borderBottom:`1px solid rgba(240,223,168,0.05)`, flexWrap:"wrap" },
    uIcon:{ fontSize:"14px", flexShrink:0, width:"18px", textAlign:"center" },
    uInfo:{ flex:1, minWidth:"80px" },
    uName:{ fontSize:"12px", color:C.parch },
    uDesc:{ fontSize:"10px", color:C.parchDim, marginTop:"1px" },
    uBtn:{ background:"transparent", border:`1px solid ${C.border}`, color:C.gold,
      cursor:"pointer", fontSize:"10px", padding:"2px 8px", borderRadius:"3px",
      fontFamily:DFONT, letterSpacing:"0.5px", flexShrink:0, whiteSpace:"nowrap" },
    uBtnOff:{ color:C.parchDim, cursor:"not-allowed", borderColor:"rgba(255,255,255,0.08)" },
    maxed:{ fontSize:"9px", color:C.goldDim, fontFamily:DFONT, letterSpacing:"1px", flexShrink:0 },
    muted:{ fontSize:"12px", color:C.parchDim, fontStyle:"italic", padding:"3px 0" },
  };

  return (
    <div style={s.card}>
      <div style={s.hdr}>
        <span style={s.title}>{def.icon} {def.name} #{buildingNum}</span>
        <span style={s.output}>{prodParts.length>0 ? prodParts.join("  ") : <span style={{color:C.parchDim}}>idle</span>}</span>
      </div>

      {maxW > 0 && (
        <div>
          <div style={s.sLbl}>Workers — {assigned.length} / {maxW}</div>
          {assigned.length === 0 && <div style={s.muted}>No workers assigned</div>}
          {assigned.map(c => (
            <div key={c.id} style={s.wRow}>
              <span>👤 {c.name}</span>
              <button style={s.rmBtn} onClick={() => onRemove(building.id, c.id)}>Remove</button>
            </div>
          ))}
          {assigned.length < maxW && (
            available.length > 0 ? (
              <div>
                <button style={s.aBtn} onClick={() => setShowPicker(p=>!p)}>
                  + Assign ({available.length} free)
                </button>
                {showPicker && (
                  <div style={s.picker}>
                    {available.map(c => (
                      <div key={c.id} style={s.pItem}
                        onMouseEnter={e => e.currentTarget.style.background=C.dark}
                        onMouseLeave={e => e.currentTarget.style.background="transparent"}
                        onClick={() => { onAssign(building.id, c.id); setShowPicker(false); }}
                      >👤 {c.name}</div>
                    ))}
                  </div>
                )}
              </div>
            ) : <div style={s.muted}>No free workers</div>
          )}
        </div>
      )}

      <div>
        <div style={s.sLbl}>Upgrades</div>
        {Object.entries(def.upgrades).map(([key, upg]) => {
          const level   = building.upgrades[key] || 0;
          const maxed   = level >= upg.max;
          const afford  = game.gold >= (upg.cost.gold||0) && game.wood >= (upg.cost.wood||0);
          const costStr = [upg.cost.wood?`🪵${upg.cost.wood}`:"", upg.cost.gold?`🪙${upg.cost.gold}`:""].filter(Boolean).join(" ");
          return (
            <div key={key} style={s.uRow}>
              <span style={s.uIcon}>{upg.icon}</span>
              <div style={s.uInfo}>
                <div style={s.uName}>{upg.name}</div>
                <div style={s.uDesc}>{upg.desc}</div>
              </div>
              <Pips level={level} max={upg.max} />
              {maxed
                ? <span style={s.maxed}>MAXED</span>
                : <button style={{...s.uBtn,...(afford?{}:s.uBtnOff)}} disabled={!afford}
                    onClick={() => onUpgrade(building.id, key)}>{costStr}</button>
              }
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────

export default function TownBuilder() {
  const [game, setGame]     = useState(null);
  const [busy, setBusy]     = useState(false);
  const [boot, setBoot]     = useState(true);
  const [copyMsg, setCopyMsg] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");
  const rootRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel  = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Crimson+Text:ital,wght@0,400;1,400&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const s = await window.storage.get("ashford_v3");
        setGame(s ? JSON.parse(s.value) : {...INITIAL});
      } catch { setGame({...INITIAL}); }
      setBoot(false);
    })();
  }, []);

  // (window.storage unavailable in this context — use Export/Import to save)

  const endTurn = async () => {
    if (busy || !game) return;
    setBusy(true);
    const nx    = nextTurn(game);
    const entry = nx.log[nx.log.length-1];
    const flavor = await getFlavor(game, nx, entry?.msgs||[]);
    if (entry) nx.log[nx.log.length-1] = {...entry, flavor: flavor || ""};
    setGame({...nx});
    setBusy(false);
    rootRef.current?.scrollTo({top:0, behavior:"smooth"});
    window.scrollTo({top:0, behavior:"smooth"});
  };

  const buildNew = (type) => {
    if (busy || !game) return;
    const def = BLDG_DEF[type];
    if (game.gold < def.buildCost.gold || game.wood < def.buildCost.wood) return;
    const id = `b${game.nextBuildingId}`;
    setGame(p => ({
      ...p,
      gold: p.gold - def.buildCost.gold, wood: p.wood - def.buildCost.wood,
      buildings: [...p.buildings, {id, type, workerIds:[], upgrades:{}}],
      nextBuildingId: p.nextBuildingId + 1,
      pendingBuilds: [...(p.pendingBuilds||[]), {name:def.name, cost:def.buildCost}],
    }));
  };

  const assignWorker = (bid, cid) => setGame(p => ({
    ...p, buildings: p.buildings.map(b =>
      b.id===bid ? {...b, workerIds:[...b.workerIds, cid]} : b)
  }));

  const removeWorker = (bid, cid) => setGame(p => ({
    ...p, buildings: p.buildings.map(b =>
      b.id===bid ? {...b, workerIds:b.workerIds.filter(id=>id!==cid)} : b)
  }));

  const upgradeBuilding = (bid, key) => {
    if (!game) return;
    const bld = game.buildings.find(b => b.id===bid);
    if (!bld) return;
    const upg = BLDG_DEF[bld.type].upgrades[key];
    if (!upg || game.gold<(upg.cost.gold||0) || game.wood<(upg.cost.wood||0)) return;
    setGame(p => ({
      ...p,
      gold: p.gold-(upg.cost.gold||0), wood: p.wood-(upg.cost.wood||0),
      buildings: p.buildings.map(b =>
        b.id===bid ? {...b, upgrades:{...b.upgrades, [key]:(b.upgrades[key]||0)+1}} : b)
    }));
  };

  const exportSave = () => {
    navigator.clipboard.writeText(JSON.stringify(game))
      .then(() => { setCopyMsg("Copied!"); setTimeout(() => setCopyMsg(""), 2000); })
      .catch(() => { setCopyMsg("Copy failed — try manually"); setTimeout(() => setCopyMsg(""), 3000); });
  };

  const importSave = () => {
    try {
      const parsed = JSON.parse(importText);
      if (!parsed.citizens || !parsed.buildings || !parsed.turn) throw new Error("Invalid save");
      setGame(parsed);
      setShowImport(false);
      setImportText("");
    } catch {
      alert("Invalid save data — make sure you pasted the full exported text.");
    }
  };

  const resetGame = () => {
    if (window.confirm("Start a new game? All progress will be lost.")) setGame({...INITIAL});
  };

  if (boot) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",
      height:"100vh",fontFamily:DFONT,color:C.parch,background:C.bg}}>
      Loading your town…
    </div>
  );
  if (!game) return null;

  const maxPop     = calcMaxPop(game.buildings);
  const allAssigned = new Set(game.buildings.flatMap(b => b.workerIds));
  const freePop    = game.citizens.filter(c => !allAssigned.has(c.id)).length;

  const typeCounters = {};
  const buildingNums = game.buildings.map(b => {
    typeCounters[b.type] = (typeCounters[b.type]||0)+1;
    return typeCounters[b.type];
  });

  const sx = {
    root:{ fontFamily:FONT, background:C.bg, minHeight:"100vh", padding:"16px",
      color:C.parch, maxWidth:"700px", margin:"0 auto", boxSizing:"border-box" },
    header:{ display:"flex", justifyContent:"space-between", alignItems:"center",
      borderBottom:`1px solid ${C.border}`, paddingBottom:"12px", marginBottom:"14px" },
    townName:{ fontFamily:DFONT, fontSize:"20px", color:C.gold, letterSpacing:"1px", marginRight:"10px" },
    turnLabel:{ fontSize:"13px", color:C.parchDim, fontStyle:"italic" },
    newBtn:{ background:"transparent", border:`1px solid ${C.border}`, color:C.parchDim,
      padding:"4px 10px", cursor:"pointer", fontSize:"12px", fontFamily:FONT, borderRadius:"3px" },
    popBar:{ display:"flex", alignItems:"center", gap:"16px", flexWrap:"wrap",
      background:C.stone, border:`1px solid ${C.border}`, borderRadius:"8px",
      padding:"9px 14px", marginBottom:"12px" },
    popItem:{ display:"flex", alignItems:"center", gap:"6px", fontSize:"14px" },
    popIcon:{ fontSize:"16px" },
    popVal:{ fontFamily:DFONT, fontSize:"14px", color:C.gold },
    popLbl:{ fontSize:"11px", color:C.parchDim },
    narrator:{ display:"none" }, narratorLbl:{ display:"none" }, narratorTxt:{ display:"none" },
    summary:{ display:"none" }, summaryLbl:{ display:"none" }, summaryItem:{ display:"none" },
    logPanel:{ display:"none" }, panelTitle:{ display:"none" },
    logEntry:{ display:"none" }, logTurn:{ display:"none" },
    logStat:{ display:"none" }, logLbl:{ display:"none" },
    chronicles:{ background:`linear-gradient(135deg,${C.dark},#3d2a0d)`,
      border:`1px solid ${C.border}`, borderRadius:"8px", padding:"12px 14px",
      marginBottom:"14px", height:"210px", overflowY:"auto" },
    chronTitle:{ fontFamily:DFONT, fontSize:"10px", color:C.gold, letterSpacing:"2px",
      textTransform:"uppercase", marginBottom:"10px", paddingBottom:"6px",
      borderBottom:`1px solid ${C.border}`, position:"sticky", top:0,
      background:`#2c1f0d` },
    chronEntry:{ padding:"8px 0", borderBottom:`1px solid rgba(240,223,168,0.07)` },
    chronTurn:{ fontFamily:DFONT, fontSize:"10px", color:C.gold, marginRight:"8px" },
    chronNarrator:{ fontSize:"14px", lineHeight:"1.5", fontStyle:"italic", display:"inline" },
    chronStats:{ display:"flex", flexWrap:"wrap", gap:"4px 12px", margin:"5px 0 3px" },
    chronAnnot:{ fontSize:"11px", color:C.parchDim, marginTop:"2px" },
    secTitle:{ fontFamily:DFONT, fontSize:"11px", color:C.gold, letterSpacing:"2px",
      textTransform:"uppercase", marginBottom:"8px", paddingBottom:"5px",
      borderBottom:`1px solid ${C.border}`, marginTop:"4px" },
    constructRow:{ display:"flex", flexWrap:"wrap", gap:"8px", marginBottom:"14px" },
    cBtn:{ display:"flex", flexDirection:"column", alignItems:"center",
      background:C.stone, border:`1px solid ${C.border}`, borderRadius:"8px",
      padding:"10px 14px", cursor:"pointer", minWidth:"90px", userSelect:"none" },
    cBtnOff:{ opacity:0.4, cursor:"not-allowed" },
    cName:{ fontFamily:DFONT, fontSize:"11px", color:C.gold, letterSpacing:"1px", marginTop:"4px" },
    cCost:{ fontSize:"11px", color:C.parchDim, marginTop:"2px" },
    logPanel:{ background:C.stone, border:`1px solid ${C.border}`, borderRadius:"8px",
      padding:"12px", height:"160px", overflowY:"auto", marginBottom:"12px" },
    panelTitle:{ fontFamily:DFONT, fontSize:"10px", color:C.gold, letterSpacing:"2px",
      textTransform:"uppercase", marginBottom:"10px", paddingBottom:"6px",
      borderBottom:`1px solid ${C.border}` },
    logEntry:{ fontSize:"13px", color:C.parchDim, lineHeight:"1.5",
      padding:"7px 0", borderBottom:`1px solid rgba(240,223,168,0.06)` },
    logTurn:{ fontFamily:DFONT, fontSize:"10px", color:C.gold, marginRight:"6px" },
    logStat:{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:"2px",
      fontSize:"12px", marginTop:"2px", paddingLeft:"4px" },
    logLbl:{ fontSize:"10px", color:C.goldDim, fontFamily:DFONT, letterSpacing:"1px",
      textTransform:"uppercase", marginRight:"6px", minWidth:"58px" },
    endBtn:{ width:"100%", padding:"13px", fontFamily:DFONT, fontSize:"15px", letterSpacing:"3px",
      background:`linear-gradient(135deg,${C.gold},#9a7020)`, color:"#17110a", border:"none",
      borderRadius:"8px", cursor:"pointer", textTransform:"uppercase",
      boxShadow:`0 4px 24px rgba(201,148,58,0.35)` },
    endBtnOff:{ background:C.dark, color:C.parchDim, boxShadow:"none", cursor:"not-allowed" },
  };

  return (
    <div style={sx.root} ref={rootRef}>

      <div style={sx.header}>
        <div>
          <span style={sx.townName}>🏰 {game.townName}</span>
          <span style={sx.turnLabel}>Turn {game.turn}</span>
        </div>
        <button style={sx.newBtn} onClick={resetGame}>New Game</button>
      </div>

      <div style={sx.popBar}>
        <div style={sx.popItem}>
          <span style={sx.popIcon}>👥</span>
          <span style={sx.popVal}>{game.citizens.length}/{maxPop}</span>
          <span style={sx.popLbl}>people</span>
        </div>
        <div style={sx.popItem}>
          <span style={sx.popIcon}>🧑‍🌾</span>
          <span style={sx.popVal}>{freePop}</span>
          <span style={sx.popLbl}>free</span>
        </div>
        <div style={sx.popItem}>
          <span style={sx.popIcon}>✨</span>
          <span style={sx.popVal}>{game.happiness}%</span>
          <span style={sx.popLbl}>joy</span>
        </div>
      </div>

      {/* Chronicles — consolidated narrator + stats + history */}
      <div style={sx.chronicles} ref={rootRef}>
        <div style={sx.chronTitle}>📜 Chronicles of {game.townName}</div>

        {busy && (
          <div style={sx.chronEntry}>
            <span style={{...sx.chronNarrator, color:C.parchDim}}>The seasons turn, and the town holds its breath…</span>
          </div>
        )}

        {game.log.length === 0 && !busy && null}

        {[...game.log].reverse().map((e, i) => {
          const fmt = v => v > 0 ? `+${v}` : `${v}`;
          const col = v => v > 0 ? C.green : v < 0 ? C.red : C.parchDim;
          const evFx = e.evFx || {};
          const tot  = e.totals || {};
          const stats = [
            { icon:"🌾", total: tot.food,      net:e.Δf, in: e.prod.food + Math.max(0, evFx.food||0),      out: e.cons.food + Math.max(0, -(evFx.food||0)),      unit:"" },
            { icon:"🪵", total: tot.wood,      net:e.Δw, in: e.prod.wood + Math.max(0, evFx.wood||0),      out: Math.max(0, -(evFx.wood||0)),                    unit:"" },
            { icon:"🪙", total: tot.gold,      net:e.Δg, in: e.prod.gold + Math.max(0, evFx.gold||0),      out: Math.max(0, -(evFx.gold||0)),                    unit:"" },
            { icon:"✨", total: tot.happiness, net:e.Δh, in: e.prod.happiness + Math.max(0, evFx.happiness||0), out: e.cons.happiness + Math.max(0, -(evFx.happiness||0)), unit:"%" },
          ].filter(s => s.in > 0 || s.out > 0 || s.net !== 0);

          const builtStr = e.built?.length > 0
            ? `🔨 ${e.built.join(", ")}${(e.buildCosts.gold>0||e.buildCosts.wood>0)
                ? ` (${[e.buildCosts.wood>0?`🪵${e.buildCosts.wood}`:"",e.buildCosts.gold>0?`🪙${e.buildCosts.gold}`:""].filter(Boolean).join(" ")} spent)`
                : ""}`
            : "";
          const eventMsgs = e.msgs.filter(m => !m.includes("joins") && !m.includes("leaves") && !m.includes("settle") && !m.includes("abandon"));
          const popMsgs   = e.msgs.filter(m => m.includes("joins") || m.includes("leaves") || m.includes("settle") || m.includes("abandon"));

          return (
            <div key={i} style={sx.chronEntry}>
              <div>
                <span style={sx.chronTurn}>Turn {e.turn}</span>
                {e.flavor && <span style={sx.chronNarrator}>{e.flavor}</span>}
              </div>
              <div style={sx.chronStats}>
                {stats.map((s,j) => (
                  <span key={j} style={{display:"flex", alignItems:"baseline", gap:"3px", fontSize:"13px"}}>
                    <span>{s.icon}</span>
                    <span style={{color:C.parch, fontFamily:DFONT, fontSize:"13px"}}>{s.total}{s.unit}</span>
                    <span style={{color:col(s.net), fontSize:"12px"}}>{fmt(s.net)}</span>
                    <span style={{color:C.parchDim, fontSize:"11px"}}>({s.in}/{s.out})</span>
                  </span>
                ))}
                {e.Δpop !== 0 && <span style={{color:col(e.Δpop), fontSize:"12px"}}>👥 {fmt(e.Δpop)}</span>}
              </div>
              {(builtStr || eventMsgs.length > 0 || popMsgs.length > 0) && (
                <div style={sx.chronAnnot}>
                  {builtStr && <span>{builtStr}</span>}
                  {eventMsgs.map((m,j) => <span key={j}>{builtStr || j>0?" · ":""}{m}</span>)}
                  {popMsgs.map((m,j)   => <span key={j}> · {m}</span>)}
                </div>
              )}
            </div>
          );
        })}

        {/* Founding entry — always at bottom */}
        <div style={sx.chronEntry}>
          <div>
            <span style={sx.chronTurn}>Founding</span>
            <span style={sx.chronNarrator}>{game.flavor}</span>
          </div>
          <div style={sx.chronStats}>
            {[
              { icon:"🌾", total:INITIAL.food,      unit:""  },
              { icon:"🪵", total:INITIAL.wood,      unit:""  },
              { icon:"🪙", total:INITIAL.gold,      unit:""  },
              { icon:"✨", total:INITIAL.happiness, unit:"%" },
            ].map((s,j) => (
              <span key={j} style={{display:"flex", alignItems:"baseline", gap:"3px", fontSize:"13px"}}>
                <span>{s.icon}</span>
                <span style={{color:C.parch, fontFamily:DFONT, fontSize:"13px"}}>{s.total}{s.unit}</span>
                <span style={{color:C.parchDim, fontSize:"12px"}}>±0</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={sx.secTitle}>Your Buildings</div>
      {game.buildings.map((b, i) => (
        <BuildingCard key={b.id} building={b} buildingNum={buildingNums[i]}
          game={game} onAssign={assignWorker} onRemove={removeWorker} onUpgrade={upgradeBuilding} />
      ))}

      <div style={sx.secTitle}>Construct New Building</div>
      <div style={sx.constructRow}>
        {Object.entries(BLDG_DEF).map(([type, def]) => {
          const ok = !busy && game.gold>=def.buildCost.gold && game.wood>=def.buildCost.wood;
          return (
            <div key={type} style={{...sx.cBtn,...(ok?{}:sx.cBtnOff)}}
              onClick={() => ok && buildNew(type)}>
              <span style={{fontSize:"22px"}}>{def.icon}</span>
              <span style={sx.cName}>{def.name}</span>
              <span style={sx.cCost}>
                {def.buildCost.wood>0?`🪵${def.buildCost.wood} `:""}{def.buildCost.gold>0?`🪙${def.buildCost.gold}`:""}
              </span>
            </div>
          );
        })}
      </div>

      <button style={{...sx.endBtn,...(busy?sx.endBtnOff:{})}} onClick={endTurn} disabled={busy}>
        {busy ? "⏳ The seasons turn…" : "⚔️ End Turn"}
      </button>

      {/* Export / Import */}
      <div style={{display:"flex", gap:"8px", marginTop:"10px"}}>
        <button onClick={exportSave} style={{...sx.newBtn, flex:1, padding:"8px", textAlign:"center"}}>
          {copyMsg || "📋 Export Save"}
        </button>
        <button onClick={() => setShowImport(p=>!p)} style={{...sx.newBtn, flex:1, padding:"8px", textAlign:"center"}}>
          📥 Import Save
        </button>
      </div>
      {showImport && (
        <div style={{marginTop:"8px"}}>
          <textarea
            value={importText}
            onChange={e => setImportText(e.target.value)}
            placeholder="Paste your exported save text here…"
            style={{width:"100%", height:"80px", background:C.stone, border:`1px solid ${C.border}`,
              color:C.parch, fontFamily:FONT, fontSize:"12px", padding:"8px",
              borderRadius:"6px", boxSizing:"border-box", resize:"none"}}
          />
          <button onClick={importSave}
            style={{...sx.newBtn, marginTop:"6px", padding:"7px 16px", color:C.gold}}>
            Load Save
          </button>
        </div>
      )}

    </div>
  );
}
