/* hub-ver.js v1.0 — чип версии в хабе берётся из самого файла игры, а не только
   из манифеста. Манифест в паке может отставать; здесь версия читается прямо
   из index.html игры и перезаписывает чип, поэтому расхождение уходит. */
(function(){
var RE=/(?:var|const|let)\s+VER\s*=\s*['"]([^'"]+)['"]/,cache={},busy={},timer=0;
function chip(btn){var c=btn.querySelector('.game-ver');
if(!c){c=document.createElement('span');c.className='game-ver';btn.appendChild(c)}return c}
function put(btn,v){var c=chip(btn);if(c.textContent!=='v'+v)c.textContent='v'+v}
function probe(btn){var id=btn.getAttribute('data-game');
if(!id||cache[id]||busy[id])return;busy[id]=1;
fetch('./'+id+'/index.html?cb='+Date.now(),{cache:'no-store'})
.then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()})
.then(function(t){var m=t.match(RE);if(m){cache[id]=m[1];put(btn,m[1])}busy[id]=0})
.catch(function(){busy[id]=0})}
function scan(){var l=document.querySelectorAll('.game-btn[data-game]');
for(var i=0;i<l.length;i++){var b=l[i],id=b.getAttribute('data-game');
if(cache[id])put(b,cache[id]);else probe(b)}}
function schedule(){clearTimeout(timer);timer=setTimeout(scan,80)}
scan();addEventListener('load',schedule);setTimeout(schedule,700);setTimeout(schedule,2400);
try{var list=document.getElementById('gamesList');
if(list&&window.MutationObserver)new MutationObserver(schedule).observe(list,{childList:true,subtree:true,characterData:true})}catch(e){}
})();