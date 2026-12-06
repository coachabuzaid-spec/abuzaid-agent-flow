import test from 'node:test';import assert from 'node:assert/strict';
import {planTasks} from '../src/index.mjs';
const task=(id,dependsOn=[],capabilities=[])=>({id,dependsOn,capabilities});
test('dependency order',()=>assert.deepEqual(planTasks([task('b',['a']),task('a')]),['a','b']));
test('cycle rejected',()=>assert.throws(()=>planTasks([task('a',['b']),task('b',['a'])]),/cycle/));
test('unknown dependency rejected',()=>assert.throws(()=>planTasks([task('a',['b'])]),/unknown/));
test('duplicate rejected',()=>assert.throws(()=>planTasks([task('a'),task('a')])));
test('capability denied by default',()=>assert.throws(()=>planTasks([task('a',[],['send-email'])]),/denied/));
test('explicit capability allowed',()=>assert.deepEqual(planTasks([task('a',[],['read'])],['read']),['a']));
