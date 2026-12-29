'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play, Youtube } from 'lucide-react'
import type { Track } from '@/lib/site'
import { subscribeUrl } from '@/lib/site-config'
import { useSite } from '@/components/site/site-context'

function DropChip() {
  const { drop } = useSite()
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 30000)
    return () => window.clearInterval(timer)
  }, [])
  if (!drop.enabled || !drop.date || now === null) return null
  const ms = Date.parse(drop.date) - now
  if (!(ms > 0)) return null
  const d = Math.floor(ms / 864e5), hr = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4)
  const body = <><span className="gx-dot" /> NEXT DROP {drop.title && <strong>{drop.title}</strong>} IN {d > 0 ? `${d}D ` : ''}{hr}H {m}M{drop.url ? ' ↗' : ''}</>
  return drop.url ? <a className="gx-latest" href={drop.url} target="_blank" rel="noreferrer">{body}</a> : <span className="gx-latest">{body}</span>
}

export function Hero({ latest }: { latest?: Track }) {
  const { hero, links, announcement } = useSite()
  return (
    <section id="top" className="gq-cinema" aria-labelledby="hero-title">
      <div className="gq-cinema-image" aria-hidden="true">
        {latest?.id && <img src={`https://i.ytimg.com/vi/${latest.id}/maxresdefault.jpg`} onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${latest.id}/hqdefault.jpg` }} alt="" />}
      </div>
      <div className="gq-cinema-grain" aria-hidden="true" />
      <div className="gq-cinema-top"><span>INDEPENDENT MUSIC UNIVERSE</span><span>HINDI / ENGLISH · INDIA</span></div>
      <div className="gq-cinema-inner">
        <motion.div className="gq-cinema-copy" initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2,0.8,0.2,1] }}>
          <div className="gq-cinema-kicker"><i /> {hero.roles.slice(0,3).join(' / ')}</div>
          <h1 id="hero-title">GEET<span>qar</span><b lang="hi">गीतकार</b></h1>
          <p className="gq-cinema-tag">{hero.tagline}</p>
          <div className="gq-cinema-actions">
            <a className="gq-cinema-primary" href="#music"><Play size={15} fill="currentColor" /> ENTER THE SOUND</a>
            <a className="gq-cinema-secondary" href={subscribeUrl(links.youtube)} target="_blank" rel="noreferrer"><Youtube size={17}/> YOUTUBE <ArrowUpRight size={14}/></a>
          </div>
          <div className="gq-cinema-notices">
            {announcement.enabled && announcement.text && <span>{announcement.url ? <a href={announcement.url} target="_blank" rel="noreferrer">{announcement.text} ↗</a> : announcement.text}</span>}
            <DropChip />
            {latest && <a href="#music" className="gq-cinema-latest"><i/> LATEST RELEASE <strong>{latest.name}</strong> ↗</a>}
          </div>
        </motion.div>
        <motion.div className="gq-cinema-art" initial={{ opacity: 0, scale: .94, x: 35 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.2, delay: .18 }}>
          <div className="gq-art-frame">
            {latest?.id ? <img src={`https://i.ytimg.com/vi/${latest.id}/hqdefault.jpg`} alt={`${latest.name} artwork`} /> : <div className="gq-art-placeholder"><span>GEETQAR</span><b lang="hi">गीतकार</b></div>}
            <div className="gq-art-overlay"><span>NOW IN ROTATION</span><strong>{latest?.name || 'A WORLD OF SOUND'}</strong><a href="#music" aria-label="Explore music"><Play size={18} fill="currentColor"/></a></div>
          </div>
          <div className="gq-art-index">GQ—001 <span>THE SOUND IS ALWAYS IN MOTION</span></div>
        </motion.div>
      </div>
      <div className="gq-cinema-bottom"><span>01 — LISTEN WITHOUT LABELS</span><a href="#music">SCROLL TO EXPLORE <ArrowDown size={14}/></a><div className="gq-wave" aria-hidden="true">{Array.from({length:42},(_,i)=><i key={i} style={{'--i':i} as React.CSSProperties}/>)}</div></div>
    </section>
  )
}

const WORDS = ['Songwriter', 'Vocals', 'Producer', 'Mix & Master', 'Covers', 'Mixtapes', 'R&B', 'Soul', 'Drill', 'Lo-fi', 'Classical', 'Sensual']

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return <div className="gx-marquee" aria-hidden="true"><div className="gx-marquee-track">{row.map((word,i)=><span key={i}>{word}</span>)}{row.map((word,i)=><span key={`b${i}`}>{word}</span>)}</div></div>
}
