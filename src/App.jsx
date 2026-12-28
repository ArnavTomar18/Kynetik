import {useState,useEffect,useRef,lazy,Suspense} from 'react'
import {MotionConfig,motion} from 'framer-motion'
import {Sun,Moon,X,Maximize2} from 'lucide-react'
import {SCREENS,HERO,STORES,FLOW,DOCS} from './data'
import privacy from './legal/privacy.txt?raw'
import terms from './legal/terms.txt?raw'
const Phone3D=lazy(()=>import('./Phone3D'))
const gl=()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch{return false}}
const sc=(id,t)=>id.endsWith('-dark')?id.replace('-dark',t==='warm'?'-warm':'-dark'):id
const gymImage=theme=>theme==='dark'?'./screens/gym-dark.png':'./screens/gym.webp'
const APK_URL=`${import.meta.env.BASE_URL}downloads/Kynetik.apk`
const useHash=()=>{const[h,s]=useState(location.hash);useEffect(()=>{const f=()=>{s(location.hash);if(/^#\/legal/.test(location.hash))scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return h}

function Hero(){
  const[i,setI]=useState(0);const scroll=useRef(0);const drag=useRef({y:0,zoom:0});const[ok]=useState(gl)
  useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%HERO.length),4500);const f=()=>{scroll.current=Math.min(scrollY/innerHeight,1)};addEventListener('scroll',f,{passive:true});return()=>{clearInterval(t);removeEventListener('scroll',f)}},[])
  const down=useRef(null)
  return <header className="hero" id="top"><div className="wrap">
    <div><h1>Your body.<br/>Your data.<br/>Your evolution.</h1>
    <p>Meet Kynetik. Record runs, walks and rides, log strength sessions and train at home with camera-guided pose feedback, all in one Android app.</p>
    <div className="btns"><a className="btn pri" href={APK_URL} download>Download Android APK</a><a className="btn" href="#explore">Explore Kynetik</a><a className="btn" href="#how">Discover the experience</a></div></div>
    <div className="stage" onPointerDown={e=>down.current=e.clientX} onPointerUp={()=>down.current=null} onPointerMove={e=>{if(down.current!=null){drag.current.y+=(e.clientX-down.current)*.01;down.current=e.clientX}}}>
      {ok?<Suspense fallback={null}><Phone3D src={`./tex/${HERO[i]}.webp`} scroll={scroll} drag={drag}/></Suspense>
        :<div className="cssphone"><div className="frame" style={{width:260}}><img src={`./tex/${HERO[i]}.webp`} alt="Kynetik app screen"/></div></div>}
      <div className="chip" style={{top:'12%',left:0}}>Distance<b>5.2 km</b>demo value</div>
      <div className="chip" style={{top:'46%',right:0,animationDelay:'-2s'}}>Streak<b>4 days</b>demo value</div>
      <div className="chip" style={{bottom:'12%',left:'4%',animationDelay:'-4s'}}>Weekly goal<b>62%</b>demo value</div>
      {ok&&<input className="zoom" type="range" min="0" max="1.5" step=".05" defaultValue="0" aria-label="Zoom phone" onChange={e=>drag.current.zoom=+e.target.value}/>}
    </div></div></header>
}

function Explorer({theme}){
  const[id,setId]=useState('home-dark');const[t,setT]=useState('dark');const[big,setBig]=useState(false)
  const cur=SCREENS.find(s=>s[0]===id);const src=id==='gym'?gymImage(theme):`./screens/${sc(id,t)}.webp`
  return <section id="explore"><div className="wrap">
    <h2>Explore the app,<br/>screen by screen.</h2>
    <p className="muted">Real screenshots from the Android app. This is a viewer, not a working copy. Scroll inside the phone to see the full screen.</p>
    <div className="explorer">
      <div className="frame f" tabIndex={0} aria-label="Scrollable app screenshot"><img src={src} alt={`${cur[1]} screen of Kynetik`}/></div>
      <div><h3 style={{fontSize:'2rem'}}>{cur[1]}</h3><p className="muted">{cur[2]}</p>
        <div className="tabs" role="group" aria-label="Screens">{SCREENS.map(s=><button key={s[0]} aria-pressed={s[0]===id} onClick={()=>setId(s[0])}>{s[1]}</button>)}</div>
        {id.endsWith('-dark')&&<div className="tabs" role="group" aria-label="Theme">{['dark','warm'].map(x=><button key={x} aria-pressed={t===x} onClick={()=>setT(x)}>{x==='dark'?'Dark theme':'Warm theme'}</button>)}</div>}
        <button className="btn" onClick={()=>setBig(true)}><Maximize2 size={14}/> Full screen</button>
        <p className="note">Estimates such as pace, speed, calories and elevation come from GPS and can differ from other apps.</p></div></div>
    {big&&<div className="modal" onClick={()=>setBig(false)}><button className="ico" style={{position:'fixed',top:16,right:16}} aria-label="Close"><X size={16}/></button><img src={src} alt={cur[1]}/></div>}
  </div></section>
}

const Story=({r,title,text,note,children})=><motion.div className={'story'+(r?' r':'')} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}}>
  <div><h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)'}}>{title}</h2><p>{text}</p><p className="note">{note}</p></div><div>{children}</div></motion.div>

function Features({theme}){
  const route='M20 150 C70 30 130 190 190 100 S300 40 340 110'
  const bars=[40,65,50,85,60,95,70]
  return <section id="features"><div className="wrap"><h2>Four ways to move.</h2>
    <Story title="Run, walk, cycle" text="Pick an activity and start. A foreground location service records time, distance, smoothed pace and route while the session runs, and the session is saved on your phone first." note="Illustrative route animation. Location is used only while a tracked session is active."><div className="viz"><svg viewBox="0 0 360 200" role="img" aria-label="Animated example route"><path d={route} fill="none" stroke="var(--b)" strokeWidth="8" strokeLinecap="round"/><path d={route} fill="none" stroke="var(--c)" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 10"/><circle r="9" fill="var(--a)"><animateMotion dur="6s" repeatCount="indefinite" path={route}/></circle></svg></div></Story>
    <Story r title="Gym log" text="Log exercises, sets, weight, reps and effort, save templates for repeat sessions and use the built-in rest timer. Gym time counts toward duration and activity totals, not distance." note="See the Gym log screen in the explorer above."><img className="frame" style={{width:260,margin:'auto',display:'block'}} src={gymImage(theme)} alt={`Kynetik gym log screen in ${theme} mode`} loading="lazy"/></Story>
    <Story title="Pose Coach" text="Open a home workout and the camera gives movement cues and repetition counts using on-device landmark detection. Frames stay on your phone. Counts are estimates and you can correct them." note="Illustrative skeleton animation, not a recording. Automatic counting is not available for every movement, and Pose Coach is not a safety supervisor."><div className="viz"><svg viewBox="0 0 200 220" style={{maxHeight:300}} role="img" aria-label="Illustrative skeleton"><g className="rep" stroke="var(--c)" strokeWidth="3" strokeLinecap="round"><path d="M100 50V110M100 110L115 150L100 195M100 70L78 95L108 100"/><circle cx="100" cy="32" r="14" fill="none"/>{[[100,55],[100,110],[115,150],[100,195],[78,95],[108,100]].map((p,k)=><circle key={k} cx={p[0]} cy={p[1]} r="5" fill="var(--a)" stroke="none"/>)}</g></svg></div></Story>
    <Story r title="Analytics" text="Switch between Day, Week, Month and Lifetime. See distance, duration, pace, streaks and a comparison with the previous period, all calculated from your saved activities." note="Chart shows demonstration values only."><div className="viz"><div className="bars" aria-hidden>{bars.map((b,k)=><i key={k} style={{height:b+'%',animationDelay:k*.1+'s'}}/>)}</div></div></Story>
  </div></section>
}

function Themes(){
  const themes=[['Dark','settings-dark.webp'],['Light','settings-light.png'],['Gen-Z','settings-gen-z.png'],['Warm','settings-warm.webp']]
  return <section id="themes"><div className="wrap"><h2>Four looks.</h2><p className="muted">Real settings screenshots from all four in-app themes.</p>
    <div className="themes">{themes.map(([n,src])=><figure key={n} style={{margin:0}}><div className="frame" style={{width:200,height:300,overflow:'hidden'}}><img src={`./screens/${src}`} alt={`${n} theme settings screen`} loading="lazy"/></div><figcaption>{n} theme</figcaption></figure>)}</div></div></section>
}

function How(){
  const[n,setN]=useState(0)
  return <section id="how"><div className="wrap"><h2>How Kynetik works.</h2><p className="muted">Select a step. This describes what the app does today, with no internal credentials or secrets.</p>
    <div className="flow">{FLOW.map((f,k)=><button key={k} className="node" aria-pressed={n===k} onClick={()=>setN(k)}>{f[0]}</button>)}</div>
    <div className="detail" aria-live="polite"><h3>{FLOW[n][0]}</h3><p className="muted">{FLOW[n][1]}</p></div></div></section>
}

const Stores=()=><section id="stores"><div className="wrap"><h2>Where to get it.</h2><p className="muted">Kynetik is available on Uptodown and as a direct Android APK download.</p>
  <div className="stores">
    <div className="store"><h3 style={{fontSize:'1.1rem'}}>Uptodown</h3><small>approved store</small><a className="btn pri" style={{display:'block',textAlign:'center'}} href="https://kynetik.en.uptodown.com/android" target="_blank" rel="noreferrer">Get Kynetik on Uptodown</a></div>
    <div className="store"><h3 style={{fontSize:'1.1rem'}}>PhonepeAppStore</h3><small>approved store</small><a className="btn pri" style={{display:'block',textAlign:'center'}} href="https://www.phonepeappstore.com/apps/health-and-fitness/kynetik/com.arnavtomar.personalfitness?page=details&id=com.arnavtomar.personalfitness" target="_blank" rel="noreferrer">Get Kynetik on PhonepeAppStore</a></div>
    <div className="store"><h3 style={{fontSize:'1.1rem'}}>Direct APK download</h3><small>Download from this website (to android phone)</small><a className="btn pri" style={{display:'block',textAlign:'center'}} href={APK_URL} download>Download APK file</a><p className="note">Android may ask you to allow installs from your browser. this is an android app only.</p></div>
    {STORES.map(s=><div className="store" key={s}><h3 style={{fontSize:'1.1rem'}}>{s}</h3><small>Coming soon</small><button disabled>Launch information coming soon</button></div>)}
  </div></div></section>

function Docs(){
  const[q,setQ]=useState('');const[p,setP]=useState(0)
  useEffect(()=>{const f=()=>setP(scrollY/(document.body.scrollHeight-innerHeight)*100);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
  const list=DOCS.filter(d=>(d[1]+d[2]).toLowerCase().includes(q.toLowerCase()))
  return <section id="docs"><div className="prog" style={{width:p+'%'}}/><div className="wrap"><h2>Documentation.</h2>
    <div className="docs"><div className="side"><input placeholder="Search docs" aria-label="Search docs" value={q} onChange={e=>setQ(e.target.value)}/>{list.map(d=><a key={d[0]} href={'#'+d[0]}>{d[1]}</a>)}</div>
    <div>{list.length?list.map(d=><article key={d[0]} id={d[0]}><h3>{d[1]}</h3><p className="muted">{d[2]}</p></article>):<p className="muted">No matching topics. Try a different word.</p>}</div></div></div></section>
}

const LEGAL=[['privacy','Privacy Policy','Version 2026-12-15'],['terms','Terms and Conditions','Version 2026-12-15'],['deletion','Account Deletion','How to remove your data'],['data','Data Protection Information','What is stored and where'],['contact','Contact and Grievance','Grievance officer and support']]
function Doc({raw}){return raw.trim().split(/\n\s*\n/).map((b,i)=>{const l=b.split('\n');return /^\d+\.\s/.test(l[0])&&l.length>1?<div key={i}><h3>{l[0]}</h3><p className="muted">{l.slice(1).join(' ')}</p></div>:<p key={i} className="muted">{b}</p>})}
const Short=({items})=>items.map(([h,t])=><div key={h}><h3>{h}</h3><p className="muted">{t}</p></div>)
const MAIL='kynetik.balafitness@gmail.com'
const PAGES={
 privacy:<Doc raw={privacy}/>,terms:<Doc raw={terms}/>,
 deletion:<Short items={[['In the app','Open Settings and choose "Permanently delete account", then confirm. You must be online. Account-linked profile, workout, route and device-token records are removed from the active database, then local data on your phone is cleared.'],['By email',`Email ${MAIL} from your registered address with the subject "Delete My Account". We aim to respond within one month.`],['Good to know','Signing out or uninstalling does not delete server records. Backup copies may persist until normal rotation, and data we must keep by law may be retained for the required period.']]}/>,
 data:<Short items={[['What we handle','Google account details, profile details, activity summaries, GPS route points for tracked outdoor sessions, exercise and set data, session information and notification tokens.'],['Camera','Pose Coach analyses camera frames on your device. Video is not intentionally recorded or uploaded.'],['Where it goes','Account and workout records, including routes, sync over HTTPS to the Kynetik backend and PostgreSQL database. Hosting and sign-in providers include Render, Neon, Google and Firebase. Map tiles may come from OpenStreetMap-based services.'],['Sharing','We do not sell personal information or share it for targeted advertising.']]}/>,
 contact:<Short items={[['Grievance Officer','Arnav Tomar, Developer and Grievance Officer, Bala Fitness (Kynetik), Bhopal, Madhya Pradesh, India.'],['Email',MAIL],['Privacy policy URL','https://arnavtomar18.github.io/kynetik/kynetik-legal/privacy.html (to be published)'],['Support topics','Sign-in, GPS, gym and home workouts, analytics, sync, notifications, privacy and deletion. Never send passwords, tokens or unredacted routes.']]}/>}
function Legal({id}){
  const e=LEGAL.find(l=>l[0]===id)
  return <main className="wrap legal"><a href="#/legal">&larr; Legal centre</a>
    {e?<><h2 style={{marginTop:16}}>{e[1]}</h2><p className="muted">Effective December 15, 2026 &middot; {e[2]}</p>{PAGES[id]}</>
    :<><h2 style={{marginTop:16}}>Legal centre</h2><div className="lgrid">{LEGAL.map(l=><a key={l[0]} href={'#/legal/'+l[0]}>{l[1]}<small>{l[2]}</small></a>)}</div><p className="note">No refund or subscription policy is published because Kynetik has no paid plans.</p></>}</main>
}

export default function App(){
  const[th,setTh]=useState(()=>localStorage.getItem('k-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'))
  useEffect(()=>{document.documentElement.dataset.theme=th;try{localStorage.setItem('k-theme',th)}catch{}},[th])
  const h=useHash();const legal=h.startsWith('#/legal')
  return <MotionConfig reducedMotion="user">
    <nav><div className="wrap"><a className="logo" href="#top" onClick={()=>{if(legal)location.hash=''}}><img src="./icon.png" alt=""/>Kynetik</a>
      <div className="links">{[['features','Features'],['explore','Explore'],['how','How it works'],['themes','Themes'],['stores','Stores'],['docs','Docs']].map(([i,n])=><a key={i} href={legal?'#'+i:'#'+i} onClick={()=>legal&&(location.hash='#'+i)}>{n}</a>)}<a href="#/legal">Legal</a></div>
      <button className="ico" aria-label={`Switch to ${th==='dark'?'light':'dark'} mode`} onClick={()=>setTh(th==='dark'?'light':'dark')}>{th==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button></div></nav>
    {legal?<Legal id={h.split('/')[2]}/>:<><Hero/><Explorer theme={th}/><Features theme={th}/><Themes/><How/><Stores/><Docs/></>}
    <footer><div className="wrap">Bala Fitness (Kynetik) &middot; {MAIL} &middot; <a href="#/legal">Legal centre</a><br/>Kynetik is a fitness aid, not medical care. Version 0.1.0, in development.</div></footer>
  </MotionConfig>
}

