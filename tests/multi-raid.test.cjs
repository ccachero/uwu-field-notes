const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const source = readFileSync(join(__dirname, '..', 'index.html'), 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];

// Small DOM fixture tests navigation and shared grading without a browser dependency.
const fixture = "\nclass Element {\n constructor(){this.style={};this.children=[];this.classList={toggle(){}};this.checked=true;this.attributes={};}\n append(...e){this.children.push(...e)}\n replaceChildren(...e){this.children=e}\n setAttribute(k,v){this.attributes[k]=v}\n addEventListener(){}\n click(){this.onclick?.()}\n}\nconst elements=new Map();\nconst document={getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id)},createElement(){return new Element()},createTextNode(t){return t}};\n";
test('all raid tabs, modules, steps and roles support guide and practice', () => {
  const result=vm.runInNewContext(fixture + source + `
  let checks=0, newStages=0, counts={};
  for (const raid of Object.keys(raidDefs)) {
    $('raids').children[Object.keys(raidDefs).indexOf(raid)].click();
    if (raidOf(phase)!==raid || $('tabs').children.length!==modulesOf(raid).length) throw Error('navigation '+raid);
    counts[raid]=modulesOf(raid).length;
    for (const i of modulesOf(raid)) {
      $('tabs').children[modulesOf(raid).indexOf(i)].click();
      if (phase!==i) throw Error('wrong tab');
      if (i>=4) newStages+=list.length;
      if (raid!=='UWU' && $('source').href!==raidDefs[raid].macro) throw Error('wrong macro');
      for (let k=0;k<roles.length;k++) {
        $('roles').children[k].click();
        $('guide').click();
        for (let j=0;j<list.length;j++) {
          $('stages').children[j].click();
          if (!isCorrect()) throw Error('guide goal '+phase+' '+role+' '+j);
          if (!curr().why(role)) throw Error('missing role feedback');
          const t=safeTarget();
          if(t && Math.hypot(t[0]-50,t[1]-50)>46) throw Error('goal outside board');
          $('practice').click();
          moved(safeTarget());
          $('check').click();
          if (result!=='good') throw Error('practice goal');
          $('guide').click();
          checks++;
        }
      }
    }
  }
  JSON.stringify({checks,newStages,counts})
  `);
  assert.deepEqual(JSON.parse(result),{checks:320,newStages:23,counts:{UWU:4,TEA:4,DSR:4,FRU:5}});
});

test('new module links and raid strategy sources are not Elemental-specific', () => {
  const result=vm.runInNewContext(source.split('let phase=0')[0]+`
    pdefs.slice(4).every(p => p.source.includes('/character/34120564/blog/') && !p.source.includes('/elemental/'))
  `);
  assert.equal(result,true);
});
