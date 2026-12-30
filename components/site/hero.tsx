'use client'

import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Disc3, Headphones, Instagram, Play, Radio, Sparkles, Youtube } from 'lucide-react'
import type { Track } from '@/lib/site'
import { kindLabel } from '@/lib/site'
import { useSite } from '@/components/site/site-context'

function playTrack(track: Track, tracks: Track[]) {
  window.dispatchEvent(new CustomEvent('gx:mood', {
    detail: { label: 'GEETQAR RADIO', ids: tracks.map((item) => item.id), play: track.id },
  }))
}

function artwork(track: Track, quality = 'hqdefault') {
  return `https://i.ytimg.com/vi/${track.id}/${quality}.jpg`
}

export function Hero({ latest, tracks }: { latest?: Track; tracks: Track[] }) {
  const { links, hero } = useSite()
  const featured = latest || tracks[0]
  const rotation = tracks.slice(0, 5)
  const shelves = tracks.slice(0, 4)

  return (
    <section className="gq-experience" id="top" aria-label="Geetqar music universe">
      <div className="gq-app">
        <header className="gq-app-top">
          <a className="gq-brand" href="#top" aria-label="Geetqar home"><span>GEET</span><i>qar</i><b lang="hi">गीतकार</b></a>
          <div className="gq-app-crumb"><span>THE MUSIC UNIVERSE</span><i>/</i><strong>DISCOVER</strong></div>
          <nav className="gq-app-toplinks" aria-label="Main navigation">
            <a href="#music">Listen</a><a href="#moods">Moods</a><a href="#lyrics">Lyrics</a><a href="#craft">The craft</a>
          </nav>
          <div className="gq-app-social">
            <a href={links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16}/></a>
            <a href={links.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17}/></a>
          </div>
        </header>

        <div className="gq-app-grid">
          <aside className="gq-sidebar">
            <div className="gq-side-group"><span className="gq-side-label">EXPLORE</span>
              <a className="gq-side-link active" href="#top"><Disc3 size={16}/> Discover <b>01</b></a>
              <a className="gq-side-link" href="#music"><Radio size={16}/> All tracks <b>{String(tracks.length).padStart(2,'0')}</b></a>
              <a className="gq-side-link" href="#moods"><Sparkles size={16}/> Mood rooms</a>
              <a className="gq-side-link" href="#lyrics"><Headphones size={16}/> Lyric cards</a>
            </div>
            <div className="gq-side-divider"/>
            <div className="gq-side-group"><span className="gq-side-label">THE GEETQAR WORLD</span>
              <a className="gq-side-link" href="#craft">Behind the sound</a>
              <a className="gq-side-link" href="#songs">Track index</a>
              <a className="gq-side-link" href="#follow">Stay connected</a>
            </div>
            <div className="gq-side-note"><span className="gq-live-dot"/> INDEPENDENT. ALWAYS.<p>Made for the ones who listen a little closer.</p></div>
          </aside>

          <main className="gq-main-panel">
            <div className="gq-main-eyebrow"><span><i/> NOW PLAYING IN THE UNIVERSE</span><span>HINDI / ENGLISH · NO LABELS</span></div>
            <motion.div className="gq-feature" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.75,ease:[.2,.8,.2,1]}}>
              <div className="gq-feature-art" style={featured ? {backgroundImage:`linear-gradient(90deg,rgba(10,10,10,.92) 0%,rgba(10,10,10,.52) 48%,rgba(10,10,10,.06) 100%),url(${artwork(featured,'maxresdefault')})`} : undefined}>
                <div className="gq-feature-meta"><span>GEETQAR SELECTS</span><span>VOL. 001 — THE CURRENT FREQUENCY</span></div>
                <div className="gq-feature-copy">
                  <p className="gq-feature-kicker">LATEST RELEASE / FEATURED SOUND</p>
                  <h1>{featured?.name || 'Find your frequency.'}</h1>
                  <p className="gq-feature-description">{hero.tagline || 'A home for songs, stories and sounds that stay with you.'}</p>
                  <div className="gq-feature-actions">
                    {featured && <button onClick={()=>playTrack(featured,tracks)} className="gq-play-button"><Play size={15} fill="currentColor"/> PLAY THE SOUND</button>}
                    <a href="#music" className="gq-outline-button">EXPLORE CATALOGUE <ArrowUpRight size={14}/></a>
                  </div>
                </div>
                <div className="gq-feature-index"><span>GQ / 001</span><span>TURN IT UP <ArrowDownRight size={13}/></span></div>
              </div>
            </motion.div>

            <div className="gq-shelf-heading"><div><span className="gq-side-label">HANDPICKED FROM THE CATALOGUE</span><h2>In the <em>rotation.</em></h2></div><a href="#music">VIEW ALL <ArrowUpRight size={13}/></a></div>
            <div className="gq-release-grid">
              {shelves.map((track,index)=>(
                <motion.button key={track.id} className="gq-release-card" onClick={()=>playTrack(track,tracks)} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.08*index,duration:.5}}>
                  <span className="gq-release-image"><img src={artwork(track,'mqdefault')} alt="" loading="lazy"/><i><Play size={16} fill="currentColor"/></i><small>0{index+1}</small></span>
                  <strong>{track.name}</strong><span>{kindLabel(track.kind)}</span>
                </motion.button>
              ))}
            </div>
            <div className="gq-room-callout">
              <div className="gq-room-disc"><div><span>GQ</span></div></div>
              <div className="gq-room-copy"><span className="gq-side-label">A DIFFERENT KIND OF LISTENING ROOM</span><h3>Stay for the <em>feeling.</em></h3><p>Pick a mood. Let the sound take it from there.</p></div>
              <a href="#moods" aria-label="Enter mood rooms"><ArrowUpRight size={20}/></a>
            </div>
          </main>

          <aside className="gq-right-rail">
            <div className="gq-rail-head"><span className="gq-side-label">UP NEXT</span><span className="gq-rail-live"><i/> LIVE CATALOGUE</span></div>
            <div className="gq-rail-feature">
              {featured && <img src={artwork(featured,'mqdefault')} alt="" loading="lazy"/>}
              <div><span>FEATURED TRACK</span><strong>{featured?.name || 'Discover Geetqar'}</strong><small>{featured ? kindLabel(featured.kind) : 'Independent music'}</small></div>
              {featured && <button onClick={()=>playTrack(featured,tracks)} aria-label="Play featured track"><Play size={15} fill="currentColor"/></button>}
            </div>
            <div className="gq-rail-list-title"><span className="gq-side-label">FRESH FROM THE FEED</span><a href="#music">ALL <ArrowUpRight size={12}/></a></div>
            <div className="gq-rail-list">
              {rotation.slice(1).map((track,index)=>(
                <button key={track.id} onClick={()=>playTrack(track,tracks)} className="gq-rail-track">
                  <span className="gq-rail-number">0{index+2}</span><img src={artwork(track,'default.jpg')} alt="" loading="lazy"/><span className="gq-rail-track-copy"><strong>{track.name}</strong><small>{kindLabel(track.kind)}</small></span><Play size={13}/>
                </button>
              ))}
              {!rotation.length && <p className="gq-rail-empty">New sounds are on the way.</p>}
            </div>
            <div className="gq-rail-bottom"><span className="gq-side-label">FOLLOW THE FREQUENCY</span><p>New music, moods and moments.</p><div><a href={links.instagram} target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12}/></a><a href={links.youtube} target="_blank" rel="noreferrer">YOUTUBE <ArrowUpRight size={12}/></a></div></div>
          </aside>
        </div>
        <section className="gq-studio" id="room">
          <div className="gq-studio-heading"><div><span className="gq-side-label">GEETQAR AFTER HOURS / ROOM 01</span><h2>Step inside the <em>sound.</em></h2><p>A little room for the things that happen between the tracks.</p></div><span className="gq-studio-coordinate">28° 36' N — LISTENING FREQUENCY</span></div>
          <div className="gq-studio-scene">
            <div className="gq-room-wall"><div className="gq-room-window"><i/><i/><i/></div><div className="gq-room-poster"><span>GQ—001</span><b lang="hi">गीत<br/>कार</b><small>NO LABELS / JUST FEELING</small></div><div className="gq-room-neon">SOUND<br/>LIVES HERE</div></div>
            <div className="gq-room-sidewall"/>
            <div className="gq-room-floor"/>
            <div className="gq-room-desk"><div className="gq-room-screen"><span>GEETQAR RADIO</span><i/><b>PLAY<br/>WHAT<br/>YOU FEEL.</b><small>NOW TRANSMITTING</small></div><div className="gq-room-speaker"><i/><b/></div><div className="gq-room-vinyl"><i/></div><div className="gq-room-keys"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
            <a className="gq-hotspot gq-hotspot-one" href="#music"><span>01</span> THE PLAYER <ArrowUpRight size={12}/></a>
            <a className="gq-hotspot gq-hotspot-two" href="#moods"><span>02</span> MOOD CONSOLE <ArrowUpRight size={12}/></a>
            <a className="gq-hotspot gq-hotspot-three" href="#lyrics"><span>03</span> LYRIC WALL <ArrowUpRight size={12}/></a>
            <div className="gq-studio-caption"><span>AN INTERACTIVE SPACE FOR SOUND & STORY</span><span>SCROLL / EXPLORE / LISTEN</span></div>
          </div>
        </section>
        <footer className="gq-app-footer"><span>© GEETQAR — AN INDEPENDENT MUSIC UNIVERSE</span><span>BUILT FOR LISTENING, NOT SCROLLING</span><a href="#music">ENTER THE PLAYER ↓</a></footer>
      </div>
    </section>
  )
}

const WORDS = ['Songwriter', 'Vocals', 'Producer', 'Mix & Master', 'Covers', 'Mixtapes', 'R&B', 'Soul', 'Drill', 'Lo-fi', 'Classical', 'Sensual']

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return <div className="gx-marquee" aria-hidden="true"><div className="gx-marquee-track">{row.map((word,i)=><span key={i}>{word}</span>)}{row.map((word,i)=><span key={`b${i}`}>{word}</span>)}</div></div>
}
