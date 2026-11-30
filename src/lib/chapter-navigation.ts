export const chapters = [
 {id:'anfang',label:'Einstieg',sections:['original-3']},
 {id:'fall',label:'01 Fall und Schauplätze',sections:['story-fall-opening','original-1','original-2','original-4']},
 {id:'kontext',label:'02 Berlin 1929',sections:['original-5']},
 {id:'aspekt',label:'03 Charlotte Ritter',sections:['original-7']},
 {id:'thema',label:'04 Polizei und Vertrauen',sections:['original-6']},
 {id:'gegenwart',label:'05 Berlin heute',sections:['original-8','story-finale']},
 {id:'quellen',label:'Quellen',sections:['original-9','original-10','story-home-after']}
] as const;
export type ChapterId=typeof chapters[number]['id'];
const aliases:Record<string,ChapterId>={auftakt:'fall',heute:'fall',fazit:'gegenwart',werkstatt:'quellen','online-quellen':'quellen','quelle-q1':'kontext','quelle-q2':'kontext','quelle-q3':'fall','quelle-q4':'aspekt'};
export function chapterForUrl(href:string):ChapterId {
 const url=new URL(href,'https://example.org');let hash='';try{hash=decodeURIComponent(url.hash.slice(1));}catch{/* Fall back to a valid chapter parameter. */}
 return chapters.find(c=>c.id===hash)?.id||aliases[hash]||chapters.find(c=>c.id===url.searchParams.get('chapter'))?.id||'anfang';
}
export function chapterHref(id:ChapterId,href:string){
 const url=new URL(href,'https://example.org');url.searchParams.set('chapter',id);
 if(!new URLSearchParams(url.hash.slice(1)).has('edit'))url.hash=id;
 return url.pathname+url.search+url.hash;
}
export function sectionInChapter(section:string,id:ChapterId){
 return ['original-0','chapter-pagination','original-11'].includes(section)||(chapters.find(c=>c.id===id)?.sections as readonly string[]).includes(section);
}
