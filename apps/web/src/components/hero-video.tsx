'use client';
import {useEffect,useRef,useState} from 'react';
import {Action} from '@barber/design-system';
import type content from '../../content/pt-PT/site.json';
type Film=typeof content.heroVideo;
export function HeroVideo({content:c,basePath,bookingUrl,bookingLabel}:{content:Film;basePath:string;bookingUrl:string;bookingLabel:string}){
 const video=useRef<HTMLVideoElement>(null);
 const [playing,setPlaying]=useState(false),[muted,setMuted]=useState(true);
 const wantsPlayback=useRef(false),inView=useRef(true);
 useEffect(()=>{const el=video.current;if(!el)return;const media=matchMedia('(prefers-reduced-motion: reduce)');wantsPlayback.current=!media.matches;
 const sync=()=>{if(wantsPlayback.current&&inView.current&&!document.hidden)void el.play().catch(()=>{});else el.pause();};
 const motionChange=()=>{wantsPlayback.current=!media.matches;sync();};
 const observer=new IntersectionObserver(entries=>{inView.current=entries[0].isIntersecting;sync();},{threshold:0.15});observer.observe(el);document.addEventListener('visibilitychange',sync);media.addEventListener('change',motionChange);sync();
 return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',motionChange);el.pause();};},[]);
 function toggle(){const el=video.current;if(!el)return;wantsPlayback.current=el.paused;if(el.paused)void el.play().catch(()=>{});else el.pause();}
 return <section id="inicio" className="bg-primary pt-nav text-white"><div className="mx-auto grid max-w-site items-center lg:grid-cols-3"><div className="relative order-first min-w-0 bg-ink lg:order-last lg:col-span-2">
 <video ref={video} aria-label={c.label} poster={`${basePath}/media/${c.poster}`} src={`${basePath}/media/${c.file}`} muted={muted} playsInline loop preload="metadata" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onVolumeChange={()=>setMuted(video.current?.muted??true)} className="aspect-video h-auto w-full object-contain"/>
 <div className="absolute bottom-3 right-3 flex gap-2"><button onClick={toggle} aria-label={playing?c.pauseLabel:c.playLabel} className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">{playing?'Ⅱ':'▶'}</button><button onClick={()=>setMuted(!muted)} aria-label={muted?c.soundOnLabel:c.soundOffLabel} aria-pressed={!muted} className="min-h-11 rounded-full bg-ink/80 px-4 text-xs text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">{muted?c.soundOnLabel:c.soundOffLabel}</button></div></div>
 <div className="px-5 py-8 text-center lg:py-12 lg:pr-8 lg:text-left"><p className="text-xs tracking-widest text-white/80">{c.eyebrow}</p><h1 className="mt-4 whitespace-pre-line font-display text-4xl font-semibold leading-none md:text-5xl">{c.title}</h1><p className="mt-5 text-sm leading-7 text-white/80">{c.description}</p><Action href={bookingUrl} className="mt-6">{bookingLabel}</Action><p className="mt-5 text-[10px] text-white/60">{c.note}</p></div></div></section>;
}
