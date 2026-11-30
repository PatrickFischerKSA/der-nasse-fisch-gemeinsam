import {it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {parse} from '@babel/parser';
import {chapters} from '../components/story/ProgressBar';
const ast=parse(readFileSync('src/Article.tsx','utf8'),{sourceType:'module',plugins:['typescript','jsx']});
function walk(node:any,fn:(n:any)=>void){if(!node||typeof node!=='object')return;fn(node);for(const [key,value] of Object.entries(node)){if(['loc','start','end'].includes(key))continue;if(Array.isArray(value))value.forEach(v=>walk(v,fn));else walk(value,fn);}}
function name(node:any){return node.openingElement?.name?.name;}
function attr(node:any,key:string){return node.openingElement?.attributes.find((a:any)=>a.name?.name===key)?.value?.value;}
const sections:any[]=[];walk(ast,n=>{if(name(n)==='HomeSection')sections.push(n);});
function within(section:string,component:string){const matches:any[]=[];walk(sections.find(s=>attr(s,'id')===section),n=>{if(name(n)===component)matches.push(n);});return matches;}
it('follows the approved narrative and connects the police comparison directly to its analysis',()=>{
 expect(sections.map(s=>attr(s,'id')).filter(id=>['original-3','original-2','original-4','original-5','original-7','original-6','original-8','original-1','story-finale'].includes(id))).toEqual(['original-3','original-2','original-4','original-5','original-7','original-6','original-8','original-1','story-finale']);
 expect(within('original-6','Comparison')).toHaveLength(1);
 expect(within('original-8','Comparison')).toHaveLength(0);
 expect(chapters.map(c=>c.id)).toEqual(['anfang','fall','kontext','aspekt','thema','gegenwart','quellen']);
});
it('preserves every uploaded media slot exactly once and puts sources beside the relevant subject',()=>{
 const slots:string[]=[];walk(ast,n=>{if(['MediaPlaceholder','AtmoPlaceholder','SourceFigure'].includes(name(n)))slots.push(attr(n,'id'));});
 expect(slots.sort()).toEqual(['F1','F2','F3','K1','Q1','Q2','Q3','Q4','T1','T2','V1','V2']);
 expect(within('original-4','SourceFigure').map(n=>attr(n,'id'))).toEqual(['Q3']);
 expect(within('original-5','SourceFigure').map(n=>attr(n,'id'))).toEqual(['Q1','Q2']);
 expect(within('original-7','SourceFigure').map(n=>attr(n,'id'))).toEqual(['Q4']);
 expect(within('original-8','MediaPlaceholder').map(n=>attr(n,'id'))).toEqual(['V2']);
});
it('has one main title and integrates the existing editable introduction there',()=>{
 const headings:any[]=[];walk(ast,n=>{if(name(n)==='h1')headings.push(n);});expect(headings).toHaveLength(1);
 expect(within('original-3','HomePageContent')).toHaveLength(1);
});
