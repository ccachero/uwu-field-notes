const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const source = readFileSync(join(__dirname, '..', 'index.html'), 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];

test('all 384 schematic Predation patterns show all four cues and preserve valid role goals', () => {
  new vm.Script(source);
  const result = vm.runInNewContext(source.split('let phase=0')[0] + `
    const patterns=new Set(); let roleChecks=0;
    function delta(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
    for(let seed=0;seed<384;seed++){
      const p=predationPattern(seed);
      patterns.add([p.gar,p.titan,p.titanPos.join(','),p.ifrit,p.ultima].join('|'));
      if(p.ifrit===p.ultima||!p.candidates.length||!p.candidates.includes(p.preferred))throw Error('invalid pattern');
      for(const c of p.candidates){
        if(!predOpposite[p.gar].includes(c)||c===p.titan)throw Error('invalid cardinal');
        const a=at(c),b=predationBrace(c,p.ultima);
        if(delta(b,[50,50])>46)throw Error('target outside board');
        if(predAdjacent[c].includes(p.ultima)&&delta(b,p.ultimaPos)<=delta(a,p.ultimaPos))throw Error('target not offset away from Ultima');
      }
      for(const stage of build(1,seed).slice(0,2)){
        if(stage.nodes.map(n=>n.label).sort().join(',')!=='Garuda,Ifrit,Titan,Ultima')throw Error('missing boss cue');
        for(const r of roles){
          const a=at(stage.targets[r]);
          if(!stage.accepted.some(t=>delta(a,t)===0))throw Error('invalid role target');
          roleChecks++;
        }
      }
    }
    ({patterns:patterns.size,roleChecks})
  `);
  assert.equal(result.patterns, 384);
  assert.equal(result.roleChecks, 6144);
});
