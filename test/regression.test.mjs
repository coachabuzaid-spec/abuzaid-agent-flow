import test from 'node:test';import assert from 'node:assert/strict';import {planTasks} from '../src/index.mjs';
test('sparse capability lists rejected',()=>{assert.throws(()=>planTasks([{id:'a',dependsOn:[],capabilities:Array(1)}]));assert.throws(()=>planTasks([],Array(1)))});
test('sparse dependencies rejected',()=>assert.throws(()=>planTasks([{id:'a',dependsOn:Array(1),capabilities:[]}])));
test('deep graph avoids recursive stack overflow',()=>{const tasks=Array.from({length:12000},(_,i)=>({id:'t'+i,dependsOn:i<11999?['t'+(i+1)]:[],capabilities:[]}));const r=planTasks(tasks);assert.equal(r.length,12000);assert.equal(r[0],'t11999');assert.equal(r.at(-1),'t0')});
test('self-cycle fails',()=>assert.throws(()=>planTasks([{id:'a',dependsOn:['a'],capabilities:[]}]),/cycle/));
