import * as React from "react"

type Props = { style?: React.CSSProperties }

type Layout = "L-shape" | "Island" | "Galley"
type Appliance = "Sink" | "Cooktop"
type Hardware = "Brushed brass" | "Graphite"
type Finish = { name: string; body: string; front: string; edge: string; tone: string }

const finishes: Finish[] = [
  { name: "Olive ash", body: "#6d7560", front: "#aab39b", edge: "#59614f", tone: "#d7cfb9" },
  { name: "Smoked oak", body: "#644b3c", front: "#94715a", edge: "#49372e", tone: "#c5aa8c" },
  { name: "Soft chalk", body: "#b8b4aa", front: "#e2ded3", edge: "#96938a", tone: "#eee6d8" },
]
const ink = "#142019"
const dark = "#18231c"
const lime = "#d4ee8c"
const serif = '"Instrument Serif", Georgia, serif'
const sans = '"Onest", Inter, sans-serif'

function labelStyle(): React.CSSProperties {
  return { fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: ".13em", textTransform: "uppercase", color: "#859184" }
}
function buttonStyle(active = false): React.CSSProperties {
  return { border: active ? "1px solid #314038" : "1px solid #e5e8e0", background: active ? "#233128" : "transparent", color: active ? "#eef3e9" : "#374239", borderRadius: 999, padding: "10px 15px", fontFamily: sans, fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "background .2s ease, color .2s ease, border .2s ease" }
}
function projectRoom(px:number,py:number,pz:number,rotate:number,width:number,depth:number) {
  const a=rotate*Math.PI/180, scale=46*4.8/Math.max(width,depth)
  const u=px*Math.cos(a)-py*Math.sin(a), v=px*Math.sin(a)+py*Math.cos(a)
  return [360+(u-v)*scale,188+(u+v)*scale*.5-pz*62] as const
}
function Cuboid({ x, y, w, d, h, fill, edge, rotate, roomWidth, roomDepth, hardware }: { x:number;y:number;w:number;d:number;h:number;fill:string;edge:string;rotate:number;roomWidth:number;roomDepth:number;hardware:Hardware }) {
  const project = (px:number, py:number, pz:number) => projectRoom(px,py,pz,rotate,roomWidth,roomDepth)
  const p = [project(x,y,0), project(x+w,y,0), project(x+w,y+d,0), project(x,y+d,0), project(x,y,h), project(x+w,y,h), project(x+w,y+d,h), project(x,y+d,h)]
  const pts = (ids:number[]) => ids.map(i => p[i].join(",")).join(" ")
  return <g stroke="#18231c" strokeOpacity=".22" strokeWidth="1">
    <polygon points={pts([0,1,5,4])} fill={edge} />
    <polygon points={pts([1,2,6,5])} fill={fill} />
    <polygon points={pts([4,5,6,7])} fill={edge} />
    <line x1={p[0][0]} y1={p[0][1]} x2={p[1][0]} y2={p[1][1]} stroke="#f0e8d5" strokeOpacity=".78" strokeWidth="3" />
    <line x1={p[1][0]} y1={p[1][1]} x2={p[2][0]} y2={p[2][1]} stroke="#f0e8d5" strokeOpacity=".78" strokeWidth="3" />
    {Array.from({length:Math.min(6,Math.max(1,Math.floor(w/.75)))},(_,i)=>{const hx=x+(i+.5)*w/Math.min(6,Math.max(1,Math.floor(w/.75)));const a=project(hx,y,.42),b=project(hx,y,.55);return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={hardware==="Brushed brass"?"#c59b52":"#303631"} strokeWidth="2.5" strokeLinecap="round"/>})}
  </g>
}
function PlannerScene({ layout, finish, rotate, width, depth, hardware }: { layout:Layout; finish:Finish; rotate:number;width:number;depth:number;hardware:Hardware }) {
  const run=Math.max(1,width-.6), side=Math.max(.8,depth-.7), centerX=Math.max(.3,(width-1.55)/2), centerY=Math.max(.4,(depth-.92)/2)
  const base=(x:number,y:number,w:number,d:number)=>({x,y,w,d,h:.9,fill:finish.front,edge:finish.edge,rotate,roomWidth:width,roomDepth:depth,hardware})
  if (layout === "L-shape") return <><Cuboid {...base(.3,.35,run,.62)}/><Cuboid {...base(.3,.35,.62,side)}/><Cuboid {...base(Math.min(1.05,width-.95),.35,.72,.18)} h={.94} fill="#3f4641" edge="#d8d3c8"/></>
  if (layout === "Island") return <><Cuboid {...base(.3,.25,run,.62)}/><Cuboid {...base(centerX,centerY,Math.min(1.55,width-.7),Math.min(.92,depth-.7))}/></>
  return <><Cuboid {...base(.3,.24,run,.62)}/><Cuboid {...base(.3,Math.max(.9,depth-.86),run,.62)}/></>
}
function Appliance3D({layout,appliance,width,depth,rotate}:{layout:Layout;appliance:Appliance;width:number;depth:number;rotate:number}){const x=layout==="Island"?Math.max(.65,(width-1.55)/2+.55):Math.min(width-.85,.3+(width-.6)*.67);const y=layout==="Island"?Math.max(.45,(depth-.92)/2+.22):layout==="Galley"?.4:.52;const a=projectRoom(x,y,.93,rotate,width,depth),b=projectRoom(x+.52,y,.93,rotate,width,depth),c=projectRoom(x+.52,y+.42,.93,rotate,width,depth),d=projectRoom(x,y+.42,.93,rotate,width,depth),points=[a,b,c,d].map(p=>p.join(",")).join(" ");const center=projectRoom(x+.26,y+.21,.94,rotate,width,depth);return <g><polygon points={points} fill={appliance==="Sink"?"#a8c2c0":"#343a35"} stroke="#f8f4e9" strokeWidth="1.5"/>{appliance==="Sink"?<><polygon points={[projectRoom(x+.08,y+.08,.95,rotate,width,depth),projectRoom(x+.44,y+.08,.95,rotate,width,depth),projectRoom(x+.44,y+.34,.95,rotate,width,depth),projectRoom(x+.08,y+.34,.95,rotate,width,depth)].map(p=>p.join(",")).join(" ")} fill="none" stroke="#627c79" strokeWidth="2"/><circle cx={center[0]+4} cy={center[1]-8} r="2" fill="#6e8480"/></>:<>{[-.1,.1].flatMap(dx=>[-.08,.08].map(dy=>{const p=projectRoom(x+.26+dx,y+.21+dy,.955,rotate,width,depth);return <circle key={dx+"-"+dy} cx={p[0]} cy={p[1]} r="5" fill="none" stroke="#a5aaa0" strokeWidth="1"/>}))}</>}</g>}
function Scene({ layout, finish, rotate, width, depth, appliance, hardware }: { layout:Layout;finish:Finish;rotate:number;width:number;depth:number;appliance:Appliance;hardware:Hardware }) {
  const project = (x:number,y:number,z:number) => projectRoom(x,y,z,rotate,width,depth)
  const floor=[project(0,0,0),project(width,0,0),project(width,depth,0),project(0,depth,0)]
  const left=[project(0,0,0),project(0,depth,0),project(0,depth,2.65),project(0,0,2.65)]
  const back=[project(0,0,0),project(width,0,0),project(width,0,2.65),project(0,0,2.65)]
  const points=(p:readonly (readonly [number,number])[])=>p.map(v=>v.join(",")).join(" ")
  return <svg role="img" aria-label={layout + " kitchen shown in a rotatable 3D room preview"} viewBox="0 0 720 420" style={{width:"100%",height:"100%",display:"block"}}>
    <defs><linearGradient id="roomGlow" x2="0" y2="1"><stop stopColor="#f5f0e7"/><stop offset="1" stopColor="#d8d1c2"/></linearGradient><pattern id="grain" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 23H24" stroke="#aa9f8e" strokeOpacity=".14"/></pattern></defs>
    <polygon points={points(back)} fill="#e7e2d8"/><polygon points={points(left)} fill="#d7d1c4"/><polygon points={points(floor)} fill="url(#roomGlow)"/><polygon points={points(floor)} fill="url(#grain)"/>
    <path d="M158 128h90v58h-90z" fill="#c1d0cf" fillOpacity=".58" transform="skewY(28)"/><path d="M182 143h38v5h-38M226 143h5v42h-5" stroke="#fbfaf5" strokeOpacity=".8" strokeWidth="4" fill="none"/>
    <PlannerScene layout={layout} finish={finish} rotate={rotate} width={width} depth={depth} hardware={hardware}/>
    <Appliance3D layout={layout} appliance={appliance} width={width} depth={depth} rotate={rotate}/>
    <text x="31" y="388" fill="#667064" fontFamily="Onest, sans-serif" fontSize="10" letterSpacing="2">ROOM PREVIEW · {layout.toUpperCase()}</text>
  </svg>
}
function FloorPlan({ layout, finish, width, depth, appliance }: { layout:Layout;finish:Finish;width:number;depth:number;appliance:Appliance }) {
  const cab=finish.front, roomW=Math.min(326,300*width/4.8), roomH=Math.min(210,202*depth/3.6), x=(420-roomW)/2, y=(270-roomH)/2
  const t=Math.min(31,roomW*.13), islandW=Math.min(115,roomW*.38), islandH=Math.min(46,roomH*.25)
  const back=<rect x={x} y={y} width={roomW} height={t} rx="3" fill={cab}/>
  const left=<rect x={x} y={y} width={Math.min(31,roomH*.2)} height={roomH} rx="3" fill={cab}/>
  const island=<rect x={210-islandW/2} y={y+roomH/2-islandH/2} width={islandW} height={islandH} rx="3" fill={cab}/>
  const dimY=y+roomH+18, dimX=x-18, applianceX=layout==="Island"?210:x+roomW*.67, applianceY=layout==="Island"?y+roomH/2:y+t/2
  return <svg role="img" aria-label={layout+" kitchen floor plan with room measurements"} viewBox="0 0 420 300" style={{width:"100%",height:"100%",display:"block"}}>
    <rect x={x} y={y} width={roomW} height={roomH} fill="#f6f4ed" stroke="#536052" strokeWidth="1.5"/>
    {layout==="Galley"?<><rect x={x} y={y} width={roomW} height={t} rx="3" fill={cab}/><rect x={x} y={y+roomH-t} width={roomW} height={t} rx="3" fill={cab}/></>:layout==="Island"?<>{back}{island}</>:<>{back}{left}</>}
    <g aria-label={appliance}><rect x={applianceX-17} y={applianceY-11} width="34" height="22" rx="3" fill={appliance==="Sink"?"#a8c2c0":"#343a35"} stroke="#f4f1e8" strokeWidth="2"/>{appliance==="Sink"?<rect x={applianceX-11} y={applianceY-7} width="22" height="14" rx="5" fill="none" stroke="#627c79" strokeWidth="1.5"/>:<><circle cx={applianceX-7} cy={applianceY-3} r="3" fill="none" stroke="#a5aaa0"/><circle cx={applianceX+7} cy={applianceY-3} r="3" fill="none" stroke="#a5aaa0"/><circle cx={applianceX-7} cy={applianceY+4} r="3" fill="none" stroke="#a5aaa0"/><circle cx={applianceX+7} cy={applianceY+4} r="3" fill="none" stroke="#a5aaa0"/></>}</g>
    <path d={`M${x} ${dimY-5}v10m${x+roomW} ${dimY-5}v10m${x} ${dimY}h${roomW}`} stroke="#526052" strokeWidth="1"/><path d={`m${x} ${dimY} 6-4v8zm${x+roomW} ${dimY} -6-4v8z`} fill="#526052"/>
    <text x="210" y={dimY+17} textAnchor="middle" fill="#38433b" fontFamily="Onest,sans-serif" fontSize="12">{width.toFixed(2)} m</text>
    <path d={`M${dimX+6} ${y}h-10m10 ${y+roomH}h-10m5 ${y}v${roomH}`} stroke="#526052" strokeWidth="1"/><path d={`m${dimX} ${y} 4 6h-8zm0 ${y+roomH} 4-6h-8z`} fill="#526052"/>
    <text x={dimX-2} y={y+roomH/2} transform={`rotate(-90 ${dimX-2} ${y+roomH/2})`} textAnchor="middle" fill="#38433b" fontFamily="Onest,sans-serif" fontSize="12">{depth.toFixed(2)} m</text>
  </svg>
}
// @framerSupportedLayoutWidth any
// @framerSupportedLayoutHeight auto
export default function MosaKitchenPlanner({ style }: Props) {
  const [view,setView]=React.useState<"3D"|"2D">("3D");
  const [layout,setLayout]=React.useState<Layout>("L-shape");
  const [finishIndex,setFinishIndex]=React.useState(0);
  const [appliance,setAppliance]=React.useState<Appliance>("Sink");
  const [hardware,setHardware]=React.useState<Hardware>("Brushed brass");
  const [width,setWidth]=React.useState(4.8);
  const [depth,setDepth]=React.useState(3.6);
  const [rotate,setRotate]=React.useState(-10);
  const finish=finishes[finishIndex];
  const [notice,setNotice]=React.useState("");
  const [contactName,setContactName]=React.useState("");
  const [contactEmail,setContactEmail]=React.useState("");
  const [contactMessage,setContactMessage]=React.useState("");
  const jumpToPlanner=()=>document.getElementById("mosa-planner")?.scrollIntoView({behavior:"smooth",block:"start"});
  const setDimension=(setter:(n:number)=>void,value:string)=>{const n=Number(value);if(Number.isFinite(n))setter(Math.min(12,Math.max(2,n)))};
  return <div style={{...style,fontFamily:sans,color:ink,background:"#f6f5ef",width:"100%",overflow:"hidden"}}>
    <style>{`
      *{box-sizing:border-box} html{scroll-behavior:smooth}
      .mosa-nav a{color:inherit;text-decoration:none}.mosa-link{color:inherit;text-decoration:none}
      .mosa-btn:hover{transform:translateY(-2px)} .mosa-nav a:hover{opacity:.68}
      .mosa-finish:focus-visible,.mosa-btn:focus-visible,.mosa-nav a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #a9c669;outline-offset:3px}
      .mosa-reveal{animation:mosaIn .7s cubic-bezier(.2,.7,.2,1) both}
      @keyframes mosaIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
      @media(max-width:760px){.mosa-nav .nav-links{display:none!important}.mosa-hero{padding:36px 21px 54px!important}.mosa-hero-grid{grid-template-columns:1fr!important;gap:28px!important}.mosa-hero h1{font-size:56px!important}.mosa-planner{grid-template-columns:1fr!important}.mosa-controls{border-right:0!important;border-bottom:1px solid #e6e8e0!important;padding:22px!important}.mosa-stage{min-height:300px!important}.mosa-section{padding:72px 22px!important}.mosa-steps,.mosa-collections{grid-template-columns:1fr!important}.mosa-photo-grid{grid-template-columns:1fr!important}.mosa-photo-grid img{height:250px!important}.mosa-footer{padding:54px 22px!important}.mosa-section h2{font-size:48px!important}.mosa-hero-planner{margin-top:0!important}.mosa-contact-grid{grid-template-columns:1fr!important}}
    `}</style>
    <nav className="mosa-nav" aria-label="Main navigation" style={{background:dark,color:"#f1f2ec",height:74,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 clamp(22px,6vw,88px)",borderBottom:"1px solid rgba(255,255,255,.1)"}}>
      <a href="#top" aria-label="MosaCusina home" style={{display:"flex",alignItems:"center",gap:10}}><span style={{width:27,height:27,border:"1px solid "+lime,borderRadius:"50%",display:"grid",placeItems:"center",color:lime,fontFamily:serif,fontSize:19}}>M</span><span style={{fontSize:15,letterSpacing:".16em",fontWeight:650}}>MOSA <span style={{fontWeight:350,color:"#b6bcb2"}}>CUSINA</span></span></a>
      <div className="nav-links" style={{display:"flex",alignItems:"center",gap:24,fontSize:12,color:"#d1d8cd"}}><a href="#how-it-works">How it works</a><a href="#planner-preview">3D preview</a><a href="#collections">Collections</a><a href="#reviews">Made for living</a><a href="#contact-us">Contact</a></div>
      <button className="mosa-btn" onClick={jumpToPlanner} style={{background:lime,color:dark,border:0,borderRadius:999,padding:"12px 18px",fontFamily:sans,fontWeight:700,fontSize:12,cursor:"pointer",transition:"transform .2s"}}>Start planning <span aria-hidden="true">↗</span></button>
    </nav>
    <header id="top" className="mosa-hero" style={{background:dark,color:"#f2f1e9",padding:"74px clamp(22px,6vw,88px) 82px",position:"relative"}}>
      <div className="mosa-hero-grid" style={{display:"grid",gridTemplateColumns:"minmax(260px,.8fr) minmax(500px,1.2fr)",alignItems:"center",gap:"5vw",maxWidth:1440,margin:"0 auto"}}>
        <div className="mosa-reveal"><div style={{...labelStyle(),color:lime,marginBottom:20}}>Made for the way you live</div><h1 style={{fontFamily:serif,fontWeight:400,fontSize:"clamp(58px,7.2vw,100px)",letterSpacing:"-.045em",lineHeight:.91,margin:"0 0 24px",maxWidth:570}}>The kitchen starts with you.</h1><p style={{maxWidth:420,fontSize:15,lineHeight:1.75,color:"#bdc6bb",margin:"0 0 28px"}}>Bring your ideas, your space, and your everyday routines together in a kitchen that feels unmistakably yours.</p><div style={{display:"flex",alignItems:"center",gap:18,flexWrap:"wrap"}}><button className="mosa-btn" onClick={jumpToPlanner} style={{background:lime,color:dark,border:0,borderRadius:999,padding:"15px 22px",fontFamily:sans,fontWeight:700,fontSize:13,cursor:"pointer",transition:"transform .2s"}}>Explore your design <span aria-hidden="true">↗</span></button><a href="#how-it-works" style={{fontFamily:sans,fontSize:12,color:"#e3e8dd",textDecoration:"none",borderBottom:"1px solid #69756a",padding:"0 0 4px"}}>See how it works</a></div><div style={{...labelStyle(),marginTop:46,color:"#738074"}}>Designed around real life · 01 / 04</div></div>
        <div className="mosa-hero-planner mosa-reveal" style={{animationDelay:".12s"}}><Planner layout={layout} finish={finish} appliance={appliance} setAppliance={setAppliance} hardware={hardware} setHardware={setHardware} width={width} depth={depth} setDimension={setDimension} setWidth={setWidth} setDepth={setDepth} view={view} setView={setView} rotate={rotate} setRotate={setRotate} setLayout={setLayout} finishIndex={finishIndex} setFinishIndex={setFinishIndex} notice={notice} setNotice={setNotice}/></div>
      </div>
    </header>
    <section id="how-it-works" className="mosa-section" style={{padding:"104px clamp(22px,9vw,138px)",background:"#f6f5ef"}}>
      <div style={{...labelStyle(),color:"#657365",marginBottom:25}}>01 · A better way to begin</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,76px)",lineHeight:.98,fontWeight:400,letterSpacing:"-.035em",maxWidth:830,margin:"0 0 24px"}}>Big decisions feel lighter when you can see them.</h2><p style={{fontSize:16,lineHeight:1.8,color:"#657066",maxWidth:600,margin:0}}>Start with your room and the way you use it. Explore the choices, see how they work together, and find a direction that feels like home.</p>
      <div className="mosa-steps" style={{marginTop:58,borderTop:"1px solid #d9ddd4",display:"grid",gridTemplateColumns:"repeat(3,1fr)"}}>
        {[["01","Set your space","Start with your room dimensions and shape a layout that works for the way you live."],["02","Make it yours","Choose cabinets, appliances, handles, and finishes to bring your ideas into focus."],["03","See the whole picture","Move between a practical 2D plan and an immersive 3D view as your kitchen takes shape."]].map(([n,t,d])=><div key={n} style={{padding:"24px 24px 10px 0",borderRight:"1px solid #d9ddd4",marginRight:25}}><div style={{...labelStyle(),color:"#9ba397"}}>{n}</div><h3 style={{fontSize:21,fontWeight:600,letterSpacing:"-.02em",margin:"19px 0 10px"}}>{t}</h3><p style={{fontSize:14,lineHeight:1.7,color:"#6b746b",maxWidth:280,margin:0}}>{d}</p></div>)}
      </div>
    </section>
    <section id="planner-preview" className="mosa-section" style={{padding:"98px clamp(22px,6vw,88px)",background:"#eaece4",scrollMarginTop:24}}>
      <div style={{maxWidth:1440,margin:"0 auto"}}><div style={{...labelStyle(),color:"#657365",marginBottom:20}}>02 · Your space, in view</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,76px)",lineHeight:.98,fontWeight:400,letterSpacing:"-.035em",maxWidth:800,margin:"0 0 20px"}}>Plan with clarity. Picture the possibilities.</h2><p style={{fontSize:15,lineHeight:1.75,color:"#657066",maxWidth:570,margin:"0 0 32px"}}>Go from room measurements to a kitchen that feels real. Keep the practical 2D plan close while you explore the look and flow in 3D.</p><Planner id="mosa-planner" layout={layout} finish={finish} appliance={appliance} setAppliance={setAppliance} hardware={hardware} setHardware={setHardware} width={width} depth={depth} setDimension={setDimension} setWidth={setWidth} setDepth={setDepth} view={view} setView={setView} rotate={rotate} setRotate={setRotate} setLayout={setLayout} finishIndex={finishIndex} setFinishIndex={setFinishIndex} notice={notice} setNotice={setNotice}/><p style={{fontSize:11,color:"#7e887e",margin:"14px 0 0"}}>Interactive concept planner. Measurements and layouts are for exploration, not construction documentation or a quote.</p></div>
    </section>
    <section id="collections" className="mosa-section" style={{padding:"104px clamp(22px,9vw,138px) 118px",background:"#f6f5ef"}}>
      <div style={{maxWidth:1270,margin:"0 auto"}}><div style={{...labelStyle(),color:"#657365",marginBottom:20}}>03 · The pieces that make it yours</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,76px)",lineHeight:.98,fontWeight:400,letterSpacing:"-.035em",maxWidth:780,margin:"0 0 54px"}}>Start with what you love.</h2>
        <p style={{fontSize:15,lineHeight:1.75,color:"#657066",maxWidth:590,margin:"-34px 0 40px"}}>Bring the room together one choice at a time. Explore the essentials, then make every finish your own.</p><div className="mosa-collections" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:26}}>
        {[
          ["01 · CABINETRY","Cabinets & fronts","Find your finish","https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"],
          ["02 · LAYOUT","Islands & storage","Make room to gather","https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85"],
          ["03 · FINISHING TOUCHES","Appliances & details","Pull it all together","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"]
        ].map(([n,t,d,img])=><article key={n}><img src={img} alt="" loading="lazy" style={{width:"100%",height:290,objectFit:"cover",display:"block",background:"#e8e4da"}}/><div style={{...labelStyle(),color:"#6a776b",marginTop:20}}>{n}</div><h3 style={{fontFamily:serif,fontSize:34,fontWeight:400,margin:"12px 0 7px"}}>{t}</h3><p style={{fontSize:14,lineHeight:1.7,color:"#677168",maxWidth:340,margin:0}}>{d}</p></article>)}
        </div>
      </div>
    </section>
    <section id="possibilities" className="mosa-section" style={{padding:"88px clamp(22px,6vw,88px)",background:dark,color:"#f2f1e9"}}>
      <div style={{maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:"minmax(230px,.9fr) minmax(320px,1.1fr)",gap:"9vw",alignItems:"center"}}>
        <div><div style={{...labelStyle(),color:lime,marginBottom:20}}>04 · Your style, your way</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,72px)",lineHeight:.96,fontWeight:400,letterSpacing:"-.035em",margin:"0 0 20px"}}>Every detail has a place.</h2><p style={{fontSize:15,lineHeight:1.8,color:"#c0c8bc",maxWidth:440,margin:"0 0 28px"}}>Mix materials, compare colors, and find the pieces that make the space yours. From the first cabinet to the finishing touch, your choices stay in view.</p><button className="mosa-btn" onClick={()=>{document.getElementById("mosa-planner")?.scrollIntoView({behavior:"smooth"});setNotice("Choose a finish in the planner to see it on your kitchen.")}} style={{background:"transparent",color:lime,border:"1px solid #66765b",borderRadius:999,padding:"13px 18px",fontFamily:sans,fontSize:12,fontWeight:600,cursor:"pointer"}}>Explore finishes ↗</button></div>
        <div style={{borderTop:"1px solid #475148"}}>{finishes.map((f,i)=><button className="mosa-finish" key={f.name} onClick={()=>{setFinishIndex(i);document.getElementById("mosa-planner")?.scrollIntoView({behavior:"smooth"})}} style={{width:"100%",background:"transparent",border:0,borderBottom:"1px solid #475148",color:"#f2f1e9",padding:"20px 0",display:"flex",alignItems:"center",textAlign:"left",gap:15,cursor:"pointer"}}><span style={{width:44,height:44,flex:"0 0 auto",background:f.front,borderRadius:"50%",border:"4px solid rgba(255,255,255,.08)"}}/><span style={{flex:1}}><span style={{display:"block",fontSize:15,fontWeight:600}}>{f.name}</span><span style={{display:"block",fontSize:12,color:"#9da79c",marginTop:4}}>Cabinet finish</span></span><span aria-hidden="true" style={{color:lime,fontSize:20}}>↗</span></button>)}</div>
      </div>
    </section>
    <section id="reviews" className="mosa-section" style={{padding:"104px clamp(22px,9vw,138px)",background:"#eceee7"}}><div style={{maxWidth:1270,margin:"0 auto"}}><div style={{...labelStyle(),color:"#657365",marginBottom:20}}>05 · Made around your life</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,76px)",lineHeight:.98,fontWeight:400,letterSpacing:"-.035em",maxWidth:780,margin:"0 0 20px"}}>A kitchen should feel like home.</h2><p style={{fontSize:15,lineHeight:1.8,color:"#657066",maxWidth:620,margin:"0 0 48px"}}>Start with the way you use your space. Shape the layout, choose your finishes, and bring every detail into one design that feels right for you.</p><div className="mosa-steps" style={{borderTop:"1px solid #d3d8cf",display:"grid",gridTemplateColumns:"repeat(3,1fr)"}}>{[["01","Room to move","Build a layout around your room dimensions and the way you move through your day.","#planner-preview"],["02","Choices that connect","See cabinetry, colors, appliances, and details together as one considered space.","#collections"],["03","A clearer picture","Move between a practical 2D plan and an immersive 3D view as you design.","#contact-us"]].map(([n,t,d,link])=><div key={n} style={{padding:"24px 24px 10px 0",borderRight:"1px solid #d3d8cf",marginRight:25}}><div style={{...labelStyle(),color:"#9ba397"}}>{n}</div><h3 style={{fontSize:21,fontWeight:600,letterSpacing:"-.02em",margin:"19px 0 10px"}}>{t}</h3><p style={{fontSize:14,lineHeight:1.7,color:"#6b746b",maxWidth:280,margin:"0 0 14px"}}>{d}</p><a href={link} style={{fontSize:12,color:ink,textDecoration:"none",borderBottom:"1px solid #9da69b",paddingBottom:3}}>Explore ↗</a></div>)}</div></div></section>
    <footer id="start-designing" className="mosa-footer" style={{padding:"82px clamp(22px,9vw,138px) 30px",background:"#f6f5ef"}}>
      <div className="mosa-contact-grid" style={{display:"grid",gridTemplateColumns:"1fr auto",gap:36,alignItems:"end",borderBottom:"1px solid #d9ddd4",paddingBottom:54}}>
        <div><div style={{...labelStyle(),color:"#657365",marginBottom:20}}>06 · Your next chapter</div><h2 style={{fontFamily:serif,fontSize:"clamp(48px,6vw,78px)",lineHeight:.95,fontWeight:400,letterSpacing:"-.035em",maxWidth:740,margin:"0 0 20px"}}>Let’s make room for something good.</h2><p style={{fontSize:15,lineHeight:1.7,color:"#687369",margin:0}}>Your ideas are a good place to start. Let’s shape them into a kitchen that feels like home.</p></div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><a className="mosa-btn" href="#planner-preview" style={{display:"inline-flex",textDecoration:"none",background:dark,color:lime,borderRadius:999,padding:"16px 22px",fontSize:13,fontWeight:650,alignItems:"center",gap:14}}>Start your design ↗</a><a href="#contact-us" style={{display:"inline-flex",textDecoration:"none",border:"1px solid #aab2a5",color:ink,borderRadius:999,padding:"16px 22px",fontSize:13,fontWeight:650,alignItems:"center"}}>Talk to our team</a></div>
      </div>
      <section id="contact-us" style={{padding:"64px 0 30px",scrollMarginTop:24}}><div className="mosa-contact-grid" style={{display:"grid",gridTemplateColumns:"minmax(220px,.8fr) minmax(300px,1.2fr)",gap:"6vw",alignItems:"start"}}><div><div style={{...labelStyle(),color:"#657365",marginBottom:16}}>Let’s talk</div><h3 style={{fontFamily:serif,fontSize:48,fontWeight:400,lineHeight:1,letterSpacing:"-.03em",margin:"0 0 16px"}}>Tell us about your kitchen.</h3><p style={{fontSize:14,lineHeight:1.7,color:"#687369",margin:"0 0 14px"}}>Have a question or a first idea? Send us a note and we’ll be happy to hear about your project.</p><a href="mailto:hello@mosacusina.com" style={{color:ink,fontSize:14}}>hello@mosacusina.com</a></div><form onSubmit={e=>{e.preventDefault();const subject=encodeURIComponent("Kitchen project — "+contactName);const body=encodeURIComponent("Name: "+contactName+"\nEmail: "+contactEmail+"\n\n"+contactMessage);window.location.href="mailto:hello@mosacusina.com?subject="+subject+"&body="+body}} style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}><label style={{...labelStyle(),color:"#657365"}}>Your name<input required aria-label="Your name" value={contactName} onChange={e=>setContactName(e.target.value)} style={{display:"block",width:"100%",marginTop:7,padding:"12px 11px",border:"1px solid #cbd1c8",background:"transparent",fontFamily:sans,fontSize:14,color:ink}}/></label><label style={{...labelStyle(),color:"#657365"}}>Email address<input required type="email" aria-label="Email address" value={contactEmail} onChange={e=>setContactEmail(e.target.value)} style={{display:"block",width:"100%",marginTop:7,padding:"12px 11px",border:"1px solid #cbd1c8",background:"transparent",fontFamily:sans,fontSize:14,color:ink}}/></label><label style={{...labelStyle(),color:"#657365",gridColumn:"1 / -1"}}>Tell us about your project<textarea required aria-label="Tell us about your project" value={contactMessage} onChange={e=>setContactMessage(e.target.value)} rows={4} style={{display:"block",width:"100%",marginTop:7,padding:"12px 11px",border:"1px solid #cbd1c8",background:"transparent",fontFamily:sans,fontSize:14,color:ink,resize:"vertical"}}/></label><div style={{gridColumn:"1 / -1"}}><button type="submit" style={{background:dark,color:lime,border:0,borderRadius:999,padding:"14px 20px",fontFamily:sans,fontWeight:650,fontSize:12,cursor:"pointer"}}>Prepare your message ↗</button><p style={{fontSize:11,color:"#818a80",margin:"10px 0 0"}}>This opens your email app. Your message is sent only when you press Send.</p></div></form></div></section>      <div style={{display:"flex",justifyContent:"space-between",gap:18,paddingTop:25,color:"#727b71",fontSize:11,flexWrap:"wrap"}}><span>Thoughtfully planned. Made for living. © 2026 MosaCusina</span><a className="mosa-link" href="mailto:hello@mosacusina.com">hello@mosacusina.com</a><a className="mosa-link" href="#top">Back to top ↑</a></div>
    </footer>
  </div>
}
function Planner(props: {
  id?:string; layout:Layout;finish:Finish;width:number;depth:number;setDimension:(s:(n:number)=>void,v:string)=>void;setWidth:(n:number)=>void;setDepth:(n:number)=>void;
  view:"3D"|"2D";setView:(v:"3D"|"2D")=>void;rotate:number;setRotate:(n:number)=>void;setLayout:(v:Layout)=>void;
  finishIndex:number;setFinishIndex:(n:number)=>void;appliance:Appliance;setAppliance:(a:Appliance)=>void;hardware:Hardware;setHardware:(h:Hardware)=>void;notice:string;setNotice:(s:string)=>void
}) {
  const {id,layout,finish,width,depth,setDimension,setWidth,setDepth,view,setView,rotate,setRotate,setLayout,finishIndex,setFinishIndex,appliance,setAppliance,hardware,setHardware,notice,setNotice}=props
  return <div id={id} className="mosa-planner" style={{display:"grid",gridTemplateColumns:"250px minmax(0,1fr)",background:"#fff",border:"1px solid #dfe3da",boxShadow:"0 22px 60px rgba(26,37,28,.08)",scrollMarginTop:25}}>
    <aside className="mosa-controls" style={{padding:24,borderRight:"1px solid #e6e8e0",display:"flex",flexDirection:"column",gap:24}}>
      <div><div style={labelStyle()}>Your room</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}><label style={{fontSize:11,color:"#667067"}}>Width (m)<input aria-label="Room width in metres" type="number" min="2" max="12" step=".1" value={width} onChange={e=>setDimension(setWidth,e.target.value)} style={{width:"100%",marginTop:6,padding:"10px 8px",border:"1px solid #dfe3da",borderRadius:4,fontFamily:sans,fontSize:14,color:ink}}/></label><label style={{fontSize:11,color:"#667067"}}>Depth (m)<input aria-label="Room depth in metres" type="number" min="2" max="12" step=".1" value={depth} onChange={e=>setDimension(setDepth,e.target.value)} style={{width:"100%",marginTop:6,padding:"10px 8px",border:"1px solid #dfe3da",borderRadius:4,fontFamily:sans,fontSize:14,color:ink}}/></label></div></div>
      <div><div style={labelStyle()}>Choose a layout</div><div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:12}}>{(["L-shape","Island","Galley"] as Layout[]).map(l=><button key={l} aria-pressed={layout===l} onClick={()=>setLayout(l)} style={buttonStyle(layout===l)}>{l}</button>)}</div></div>
      <div><div style={labelStyle()}>Cabinet finish</div><div style={{display:"flex",gap:10,marginTop:12}}>{finishes.map((f,i)=><button key={f.name} aria-label={f.name+" finish"} aria-pressed={finishIndex===i} onClick={()=>setFinishIndex(i)} title={f.name} style={{width:31,height:31,borderRadius:"50%",background:f.front,border:finishIndex===i?"2px solid #233128":"2px solid transparent",boxShadow:finishIndex===i?"0 0 0 2px #fff,0 0 0 3px #233128":"none",cursor:"pointer"}}/>)}</div><div style={{fontSize:12,color:"#677168",marginTop:8}}>{finish.name}</div></div>
      <div><div style={labelStyle()}>Appliance</div><div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:12}}>{(["Sink","Cooktop"] as Appliance[]).map(a=><button key={a} aria-pressed={appliance===a} onClick={()=>setAppliance(a)} style={buttonStyle(appliance===a)}>{a}</button>)}</div></div>
      <div><div style={labelStyle()}>Cabinet handles</div><div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:12}}>{(["Brushed brass","Graphite"] as Hardware[]).map(h=><button key={h} aria-pressed={hardware===h} onClick={()=>setHardware(h)} style={buttonStyle(hardware===h)}>{h}</button>)}</div></div>
      <div style={{marginTop:"auto"}}><div style={labelStyle()}>Preview angle</div><label style={{fontSize:11,color:"#667067",display:"block",marginTop:8}}>Orbit <input aria-label="Rotate 3D view" type="range" min="-25" max="25" value={rotate} onChange={e=>setRotate(Number(e.target.value))} style={{width:"100%",accentColor:"#70815b",marginTop:8}}/></label><div style={{fontSize:10,color:"#899187"}}>Adjust the room perspective</div></div>
    </aside>
    <div className="mosa-stage" style={{minWidth:0,minHeight:430,display:"flex",flexDirection:"column"}}>
      <div style={{height:61,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",borderBottom:"1px solid #e9ebe5",gap:12}}><div><div style={{fontSize:13,fontWeight:650,color:ink}}>Kitchen preview</div><div style={{fontSize:10,color:"#879087",marginTop:4}}>{width.toFixed(2)} × {depth.toFixed(2)} m · {layout}</div></div><div role="group" aria-label="Preview mode" style={{display:"flex",padding:3,gap:2,background:"#f0f2ec",borderRadius:999}}>{(["3D","2D"] as const).map(v=><button key={v} aria-pressed={view===v} onClick={()=>setView(v)} style={{...buttonStyle(view===v),border:0,padding:"9px 14px",background:view===v?dark:"transparent",color:view===v?"#f4f4ed":"#536052"}}>{v} view</button>)}</div></div>
      <div style={{flex:1,minHeight:300,padding:"12px 17px 4px",background:"#fbfaf6"}}>{view==="3D"?<Scene layout={layout} finish={finish} rotate={rotate} width={width} depth={depth} appliance={appliance} hardware={hardware}/>:<FloorPlan layout={layout} finish={finish} width={width} depth={depth} appliance={appliance}/>}</div>
      <div style={{padding:"12px 20px 17px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:14,borderTop:"1px solid #eceee8",fontSize:10,color:"#748073"}}><span>Room plan and preview share one set of choices.</span><button onClick={()=>{setWidth(4.8);setDepth(3.6);setLayout("L-shape");setFinishIndex(0);setAppliance("Sink");setHardware("Brushed brass");setView("3D");setRotate(-10);setNotice("Sample room restored.")}} style={{background:"none",border:0,padding:4,color:"#4e5b4e",fontSize:11,textDecoration:"underline",cursor:"pointer"}}>Reset sample</button></div>
      {notice&&<div role="status" style={{padding:"8px 20px",background:"#edf2e5",fontSize:11,color:"#46533f"}}>{notice}<button onClick={()=>setNotice("")} aria-label="Dismiss message" style={{marginLeft:10,border:0,background:"none",cursor:"pointer"}}>×</button></div>}
    </div>
  </div>
}
