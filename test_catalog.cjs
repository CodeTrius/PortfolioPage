const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const data=new Function(fs.readFileSync(path.join(__dirname,'projetos-data.js'),'utf8')+'\nreturn {PROJECTS,AREAS};')();
const script=fs.readFileSync(path.join(__dirname,'script.js'),'utf8');
const begin=script.indexOf('  function escapeHtml('),end=script.indexOf('  function initHomePage(',begin);
const render=new Function('AREAS',script.slice(begin,end)+'\nreturn renderProjectCard;')(data.AREAS);
test('private project has no inaccessible code link',()=>{
  const project=data.PROJECTS.find(p=>p.name==='engenharia-simulador-submarino');
  assert.equal(project.repoUrl,null);
  const card=render(project);
  assert.ok(card.includes('Repositório privado'));
  assert.ok(!card.includes('href="null"'));
  assert.ok(!card.includes('github.com/CodeTrius/engenharia-simulador-submarino'));
});
test('public code link is preserved',()=>{
  const project=data.PROJECTS.find(p=>p.repoUrl);
  assert.ok(render(project).includes(project.repoUrl));
});
