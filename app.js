const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="t">hello coding world</textarea><button id="go">Convert</button>';
function camel(s){return s.toLowerCase().replace(/[^a-z0-9]+(.)/g,(_,c)=>c.toUpperCase())}
function snake(s){return s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'_')}
function run(){const t=document.getElementById('t').value;out.textContent=`upper: ${t.toUpperCase()}\nlower: ${t.toLowerCase()}\nsnake: ${snake(t)}\ncamel: ${camel(t)}`}
ui.onclick=e=>{if(e.target.id==='go')run()};run();
