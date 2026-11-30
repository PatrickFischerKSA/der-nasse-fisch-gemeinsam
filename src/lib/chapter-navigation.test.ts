import {describe,it,expect} from 'vitest';
import {chapters,chapterForUrl,chapterHref,sectionInChapter} from './chapter-navigation';
describe('chapter navigation',()=>{
 it('opens the introduction for existing public and edit links',()=>{
  expect(chapterForUrl('https://example.org/story/')).toBe('anfang');
  expect(chapterForUrl('https://example.org/story/#edit=existing-key')).toBe('anfang');
 });
 it('resolves chapter links, historical links and sources into their existing chapter',()=>{
  expect(chapterForUrl('https://example.org/story/?chapter=aspekt')).toBe('aspekt');
  expect(chapterForUrl('https://example.org/story/#thema')).toBe('thema');
  expect(chapterForUrl('https://example.org/story/#heute')).toBe('gegenwart');
  expect(chapterForUrl('https://example.org/story/#werkstatt')).toBe('quellen');
  expect(chapterForUrl('https://example.org/story/?chapter=thema#quelle-q2')).toBe('kontext');
  expect(chapterForUrl('https://example.org/story/#quelle-q3')).toBe('fall');
 });
 it('keeps existing edit credentials and page parameters when switching chapters',()=>{
  const href=chapterHref('kontext','https://example.org/story/?page=home#edit=existing-key');
  expect(href).toBe('/story/?page=home&chapter=kontext#edit=existing-key');
  expect(chapterForUrl('https://example.org'+href)).toBe('kontext');
 });
 it('gives public chapter links shareable URLs and falls back safely for unknown input',()=>{
  for(const chapter of chapters)expect(chapterForUrl('https://example.org'+chapterHref(chapter.id,'https://example.org/story/'))).toBe(chapter.id);
  expect(chapterForUrl('https://example.org/story/?chapter=unknown#%broken')).toBe('anfang');
 });
 it('mounts content in only its own chapter, while keeping the menu and navigation available',()=>{
  const all=chapters.flatMap(c=>[...c.sections]);
  expect(new Set(all).size).toBe(all.length);
  for(const section of all)expect(chapters.filter(c=>sectionInChapter(section,c.id))).toHaveLength(1);
  for(const chapter of chapters){expect(sectionInChapter('original-0',chapter.id)).toBe(true);expect(sectionInChapter('chapter-pagination',chapter.id)).toBe(true);}
  expect(sectionInChapter('original-1','gegenwart')).toBe(true);
  expect(sectionInChapter('original-1','anfang')).toBe(false);
 });
});
