const id=x=>typeof x==='string'&&/^[a-zA-Z0-9._:-]{1,128}$/.test(x);
export function planTasks(tasks,allowedCapabilities=[]){if(!Array.isArray(tasks)||!Array.isArray(allowedCapabilities)||!Array.from(allowedCapabilities).every(id))throw new TypeError('invalid tasks or capabilities');const byId=new Map();for(const t of tasks){if(!t||!id(t.id)||byId.has(t.id)||!Array.isArray(t.dependsOn)||!Array.isArray(t.capabilities)||!Array.from(t.dependsOn).every(id)||!Array.from(t.capabilities).every(id))throw new TypeError('invalid or duplicate task');if(t.capabilities.some(c=>!allowedCapabilities.includes(c)))throw new Error('capability denied: '+t.id);byId.set(t.id,t)}const visited=new Set(),active=new Set(),ordered=[];for(const root of byId.keys()){if(visited.has(root))continue;const stack=[{key:root,next:0}];active.add(root);while(stack.length){const f=stack.at(-1),t=byId.get(f.key);if(f.next===t.dependsOn.length){stack.pop();active.delete(f.key);visited.add(f.key);ordered.push(f.key);continue}const dep=t.dependsOn[f.next++];if(active.has(dep))throw new Error('dependency cycle: '+dep);if(visited.has(dep))continue;if(!byId.has(dep))throw new Error('unknown dependency: '+dep);active.add(dep);stack.push({key:dep,next:0});}}return ordered}


// Derive executable waves from a validated graph and explicit execution records.
// A failed ancestor blocks descendants; no execution, permission grants or automatic retry.
export function executionState(tasks,allowedCapabilities,states={}){
 if(!Array.isArray(tasks)||tasks.length>5000||!states||Object.getPrototypeOf(states)!==Object.prototype)throw new TypeError('bounded tasks and state record required');
 const order=planTasks(tasks,allowedCapabilities),byId=new Map(tasks.map(t=>[t.id,t]));
 const valid=['pending','running','done','failed'];
 for(const [k,v] of Object.entries(states))if(!byId.has(k)||!valid.includes(v))throw new TypeError('unknown task or state');
 const get=k=>Object.hasOwn(states,k)?states[k]:'pending';
 const ready=[],blocked=[],waiting=[],running=[],done=[],failed=[],blockedSet=new Set();
 for(const k of order){
  const t=byId.get(k),s=get(k);
  if(s==='running'||s==='done'||s==='failed'){
   if(t.dependsOn.some(d=>get(d)!=='done'))throw new Error('inconsistent execution record: '+k);
   ({running,done,failed})[s].push(k);continue;
  }
  if(t.dependsOn.some(d=>get(d)==='failed'||blockedSet.has(d))){blocked.push(k);blockedSet.add(k);}
  else if(t.dependsOn.every(d=>get(d)==='done'))ready.push(k);
  else waiting.push(k);
 }
 return {ready,blocked,waiting,running,done,failed};
}
