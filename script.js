
const c=document.getElementById('game'),x=c.getContext('2d');
function rs(){c.width=innerWidth;c.height=innerHeight}rs();onresize=rs;
let score=0;
const p={x:200,y:400,w:40,h:40,s:7},keys={},bullets=[],enemies=[],stars=[];
for(let i=0;i<120;i++)stars.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:Math.random()*2+1});
onkeydown=e=>keys[e.key]=1;onkeyup=e=>keys[e.key]=0;
addEventListener("click",shoot);
setInterval(()=>enemies.push({x:Math.random()*(c.width-40),y:-40,w:40,h:40,v:2+Math.random()*3}),800);
function shoot(){bullets.push({x:p.x+p.w/2-2,y:p.y,w:4,h:12,v:10});}
function hit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function loop(){
x.fillStyle="#000";x.fillRect(0,0,c.width,c.height);
x.fillStyle="#fff";
stars.forEach(s=>{s.y+=s.s;if(s.y>c.height)s.y=0;x.fillRect(s.x,s.y,s.s,s.s)});
if(keys.ArrowLeft||keys.a)p.x-=p.s;
if(keys.ArrowRight||keys.d)p.x+=p.s;
if(keys.ArrowUp||keys.w)p.y-=p.s;
if(keys.ArrowDown||keys.s)p.y+=p.s;
p.x=Math.max(0,Math.min(c.width-p.w,p.x));p.y=Math.max(0,Math.min(c.height-p.h,p.y));
x.fillStyle="#0ff";
x.beginPath();x.moveTo(p.x+p.w/2,p.y);x.lineTo(p.x,p.y+p.h);x.lineTo(p.x+p.w,p.y+p.h);x.fill();
x.fillStyle="#ff0";
for(let i=bullets.length-1;i>=0;i--){let b=bullets[i];b.y-=b.v;x.fillRect(b.x,b.y,b.w,b.h);if(b.y<0)bullets.splice(i,1);}
x.fillStyle="#f33";
for(let i=enemies.length-1;i>=0;i--){
 let e=enemies[i];e.y+=e.v;x.fillRect(e.x,e.y,e.w,e.h);
 if(e.y>c.height){alert("Game Over! Score: "+score);location.reload();}
 for(let j=bullets.length-1;j>=0;j--){
  if(hit(bullets[j],e)){enemies.splice(i,1);bullets.splice(j,1);score+=10;document.getElementById("score").textContent=score;break;}
 }
 if(hit(p,e)){alert("Game Over! Score: "+score);location.reload();}
}
requestAnimationFrame(loop)}
loop();
