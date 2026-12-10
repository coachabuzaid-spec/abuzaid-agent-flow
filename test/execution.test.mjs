import test from 'node:test';import assert from 'node:assert/strict';import {executionState} from '../src/index.mjs';
const t=(id,dependsOn=[],capabilities=[])=>({id,dependsOn,capabilities});
const tasks=[t('render'),t('qa',['render']),t('publish',['qa']),t('archive')];
test('ready wave and waiting dependencies',()=>{const r=executionState(tasks,[]);assert.deepEqual(r.ready,['render','archive']);assert.deepEqual(r.waiting,['qa','publish']);});
test('failed ancestor blocks all descendants',()=>{const r=executionState(tasks,[],{render:'failed'});assert.deepEqual(r.blocked,['qa','publish']);assert.deepEqual(r.ready,['archive']);});
test('done unlocks next wave',()=>{assert.deepEqual(executionState(tasks,[],{render:'done'}).ready,['qa','archive']);});
test('inconsistent and unknown records rejected',()=>{assert.throws(()=>executionState(tasks,[],{qa:'done'}),/inconsistent/);assert.throws(()=>executionState(tasks,[],{other:'done'}),TypeError);});
test('capability enforcement remains fail closed',()=>{assert.throws(()=>executionState([t('post',[],['network'])],[]),/denied/);});
test('prototype-like ids remain data',()=>{assert.deepEqual(executionState([t('constructor')],[]).ready,['constructor']);});