import {createContext,useContext,useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {chapterForUrl,chapterHref,type ChapterId} from '@/lib/chapter-navigation';
type Navigation={active:ChapterId;select:(id:ChapterId)=>void};
const ChapterContext=createContext<Navigation|null>(null);
export const useChapterNavigation=()=>useContext(ChapterContext);
export function ChapterReader({children}:{children:ReactNode}) {
 const [active,setActive]=useState<ChapterId>(()=>chapterForUrl(location.href));
 const root=useRef<HTMLDivElement>(null),initial=useRef(true);
 const select=(id:ChapterId)=>{history.pushState(null,'',chapterHref(id,location.href));initial.current=false;setActive(id);if(id===active)root.current?.scrollIntoView({behavior:'instant',block:'start'});};
 useEffect(()=>{const changed=()=>{initial.current=false;setActive(chapterForUrl(location.href));};window.addEventListener('hashchange',changed);window.addEventListener('popstate',changed);return()=>{window.removeEventListener('hashchange',changed);window.removeEventListener('popstate',changed);};},[]);
 useLayoutEffect(()=>{
  if(initial.current&&active==='anfang')return;
  const frame=requestAnimationFrame(()=>{
   let hash='';try{hash=decodeURIComponent(location.hash.slice(1));}catch{/* Open the chapter at its start. */}
   const target=hash&&hash!==active&&!hash.startsWith('edit=')?document.getElementById(hash):null;
   (target||root.current)?.scrollIntoView({behavior:'instant',block:'start'});
  });return()=>cancelAnimationFrame(frame);
 },[active]);
 return <ChapterContext.Provider value={{active,select}}><div ref={root} className="chapter-reader">{children}</div></ChapterContext.Provider>;
}
