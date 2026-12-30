'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Headphones, Play, Sparkles, Waves } from 'lucide-react'
import type { Track } from '@/lib/site'
import { kindLabel } from '@/lib/site'
import { useSite } from '@/components/site/site-context'

function playTrack(track: Track, tracks: Track[]) {
  window.dispatchEvent(new CustomEvent('gx:mood', { detail: { label: 'GEETQAR RADIO', ids: tracks.map((item) => item.id), play: track.id } }))
}
function art(track: Track, quality = 'hqdefault') { return `https://i.ytimg.com/vi/${track.id}/${quality}.jpg` }

function SoundObject({ tracks, featured }: { tracks: Track[]; featured?: Track }) {
  const orbit = tracks.slice(0, 3)
  return <div className="gq-cosmos" aria-label="Abstract generative music artwork">
    <div className="gq-cosmos-glow"/>
    <div className="gq-cosmos-grid"/>
    <svg className="gq-orbit-lines" viewBox="0 0 700 700" fill="none" aria-hidden="true">
      <ellipse cx="350" cy="350" rx="290" ry="112" transform="rotate(-28 350 350)" stroke="url(#orbitA)" strokeWidth="1.2"/>
      <ellipse cx="350" cy="350" rx="250" ry="180" transform="rotate(48 350 350)" stroke="url(#orbitB)" strokeWidth="1"/>
      <ellipse cx="350" cy="350" rx="190" ry="290" transform="rotate(75 350 350)" stroke="rgba(140,255,225,.16)" strokeWidth="1" strokeDasharray="3 10"/>
      <defs><linearGradient id="orbitA"><stop stopColor="#48e4db" stopOpacity="0"/><stop offset=".5" stopColor="#48e4db"/><stop offset="1" stopColor="#a6ffcb" stopOpacity="0"/></linearGradient><linearGradient id="orbitB"><stop stopColor="#7c91ff" stopOpacity="0"/><stop offset=".55" stopColor="#7c91ff" stopOpacity=".7"/><stop offset="1" stopColor="#7c91ff" stopOpacity="0"/></linearGradient></defs>
    </svg>
    <div className="gq-sonic-core"><div className="gq-core-rings"/><div className="gq-core-disc"><span>GQ</span><i/></div><div className="gq-core-wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
    {orbit.map((t,i)=><button key={t.id} className={`gq-orbit-cover gq-orbit-cover-${i+1}`} onClick={()=>playTrack(t,tracks)} aria-label={`Play ${t.name}`}><img src={art(t,'mqdefault')} alt=""/><span><b>{t.name}</b><small>{kindLabel(t.kind)}</small></span><i><Play size={13} fill="currentColor"/></i></button>)}
    <div className="gq-cosmos-coordinate gq-coordinate-a">SOUND / MATTER / MEMORY</div><div className="gq-cosmos-coordinate gq-coordinate-b">GQ—∞ · 001</div>
    <div className="gq-cosmos-spark gq-spark-a"/><div className="gq-cosmos-spark gq-spark-b"/><div className="gq-cosmos-spark gq-spark-c"/>
  </div>
}

export function Hero({ latest, tracks }: { latest?: Track; tracks: Track[] }) {
  const { links, hero } = useSite()
  const featured = latest || tracks[0]
  return <section className="gq-universe" id="top">
    <div className="gq-universe-noise"/>
    <div className="gq-universe-inner">
      <div className="gq-hero-topline"><span><i/> AN INDEPENDENT MUSIC UNIVERSE</span><span>HINDI · ENGLISH · EVERYTHING IN BETWEEN</span></div>
      <div className="gq-hero-layout">
        <div className="gq-hero-copy">
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="gq-hero-eyebrow"><Sparkles size={14}/> FOR THE ONES WHO FEEL SOUND.</motion.div>
          <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.08}}>Not just heard.<br/><em>Felt.</em></motion.h1>
          <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.18}}>A living universe of songs, stories and sounds. Find the frequency that feels like yours.</motion.p>
          <div className="gq-hero-actions">
            {featured && <button className="gq-hero-primary" onClick={()=>playTrack(featured,tracks)}><Play size={15} fill="currentColor"/> PLAY THE LATEST <ArrowUpRight size={15}/></button>}
            <a className="gq-hero-secondary" href="#music">EXPLORE THE UNIVERSE <ArrowDown size={14}/></a>
          </div>
          <div className="gq-hero-footnote"><span><Waves size={14}/> {tracks.length} SOUNDS IN THE UNIVERSE</span><span>MADE TO MOVE YOU.</span></div>
        </div>
        <SoundObject tracks={tracks} featured={featured}/>
      </div>
      <div className="gq-hero-bottom"><span>01 / DISCOVER YOUR FREQUENCY</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
    </div>
    <div className="gq-universe-wordmark" aria-hidden="true">GEETQAR</div>
  </section>
}

const WORDS = ['SONGWRITERS','SOUND SEEKERS','HINDI','ENGLISH','R&B','SOUL','INDIE','STORIES','FEEL SOMETHING']
export function Marquee() {
  const row=[...WORDS,...WORDS]
  return <div className="gx-marquee gq-new-marquee" aria-hidden="true"><div className="gx-marquee-track">{row.map((word,i)=><span key={i}>{word}<b>✳</b></span>)}</div></div>
}
