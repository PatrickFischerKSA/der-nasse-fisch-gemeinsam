import {useEffect,useRef,useState,type MouseEvent} from 'react';
import {chapters,chapterHref,type ChapterId} from '@/lib/chapter-navigation';
import {useChapterNavigation} from './ChapterReader';
import {useHomeSectionLayouts} from '@/components/site-manager';
import './chapter-reader.css';
export {chapters} from '@/lib/chapter-navigation';
function useVisibleChapters(){const layouts=useHomeSectionLayouts();return chapters.filter(c=>c.sections.some(id=>layouts.find(l=>l.id===id)?.visible!==false));}
function useChapterClick(){const navigation=useChapterNavigation();return (event:MouseEvent<HTMLAnchorElement>,id:ChapterId)=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();navigation?.select(id);}};}
export function ProgressBar(){
 const navigation=useChapterNavigation(),visible=useVisibleChapters(),click=useChapterClick(),nav=useRef<HTMLElement>(null),[progress,setProgress]=useState(0);
 useEffect(()=>{const element=nav.current;if(!element)return;const size=new ResizeObserver(()=>{const height=element.getBoundingClientRect().height;element.closest<HTMLElement>('.chapter-reader')?.style.setProperty('--chapter-menu-height',height+'px');});size.observe(element);return()=>size.disconnect();},[]);
 useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0);};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};},[navigation?.active]);
 return <nav ref={nav} aria-label="Kapitel auswählen" className="chapter-menu"><div className="chapter-menu-heading"><span className="font-display italic">Der nasse Fisch</span><span>Kapitel auswählen</span></div><div className="chapter-menu-items">{visible.map(c=>{const number=c.label.match(/^\d+/)?.[0];return <a key={c.id} href={chapterHref(c.id,location.href)} aria-current={navigation?.active===c.id?'page':undefined} onClick={e=>click(e,c.id)}>{number&&<span className="chapter-menu-number">{number}</span>}<span>{c.label.replace(/^\d+ /,'')}</span></a>;})}</div><div className="chapter-menu-progress" aria-hidden="true"><span style={{width:progress+'%'}}/></div></nav>;
}
export function ChapterPagination(){
 const navigation=useChapterNavigation(),visible=useVisibleChapters(),click=useChapterClick();if(!navigation)return null;
 const index=visible.findIndex(c=>c.id===navigation.active),previous=visible[index-1],next=visible[index+1];
 return <nav aria-label="Zwischen Kapiteln wechseln" className="chapter-pagination">{previous?<a rel="prev" href={chapterHref(previous.id,location.href)} onClick={e=>click(e,previous.id)}><small>← Vorheriges Kapitel</small><span>{previous.label}</span></a>:<span/>}<span className="chapter-pagination-count">{index+1} / {visible.length}</span>{next?<a rel="next" href={chapterHref(next.id,location.href)} onClick={e=>click(e,next.id)}><small>Nächstes Kapitel →</small><span>{next.label}</span></a>:<a href={chapterHref('anfang',location.href)} onClick={e=>click(e,'anfang')}><small>Zurück zum Anfang ↑</small><span>Einstieg</span></a>}</nav>;
}
