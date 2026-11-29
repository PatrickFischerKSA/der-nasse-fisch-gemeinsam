import {EditableText} from '@/components/shared-editor';
import materials from '@/lib/story-sources.json';
export function SourceCredit({id}:{id:string}) {
 const source=materials.sources[id as keyof typeof materials.sources];
 return source?<EditableText id={`source-${id}-credit`} value={source.credit}/>:null;
}
export function SourceNotes({id}:{id:string}) {
 const source=materials.sources[id as 'Q2'|'Q3'|'Q4'];
 if(!source?.why)return null;
 return <><p className="border-l-2 border-coral pl-3 text-muted-foreground"><strong className="text-foreground">Warum diese Quelle? </strong><EditableText id={`source-${id}-why`} value={source.why}/></p>
 <details className="group"><summary className="kicker cursor-pointer text-forest">Quellenkritik</summary><dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-3">{Object.entries(source.critique).map(([label,text])=><div key={label} className="contents"><dt className="font-medium">{label}</dt><dd className="text-muted-foreground"><EditableText id={`source-${id}-${label}`} value={text}/></dd></div>)}</dl></details></>;
}
export function MediaCredit({id}:{id:string}) {
 const credit=materials.mediaCredits[id as keyof typeof materials.mediaCredits];
 return credit?<span className="mt-2 block text-xs leading-relaxed text-muted-foreground"><EditableText id={`media-${id}-credit`} value={credit}/></span>:null;
}
