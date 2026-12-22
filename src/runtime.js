'use strict';
const $=id=>document.getElementById(id),screenCanvas=$('scene'),pi=Math.PI,{sin,cos,min,max}=Math
const boards=[['碧海','#439a91','#227d79',0],['赤霞','#9a373a','#962f3e',40],['鎏金','#c99149','#377f7c',120],['星砂','#438984','#8f3537',250]]
let wallet=0,chosen=0
try{wallet=Number(localStorage.sandGold)||0;chosen=Number(localStorage.sandBoard)||0;if(!boards[chosen]||boards[chosen][3]>wallet)chosen=0}catch{}
let c=screenCanvas.getContext('2d'),W,H,D,t=0,mode='menu',best=0,sound=true,ac
try{best=Number(localStorage.sandRushBest)||0}catch{}
function resize(){
 W=screenCanvas.clientWidth;H=screenCanvas.clientHeight;D=min(devicePixelRatio||1,2,Math.sqrt(2400000/(W*H)))
 screenCanvas.width=W*D;screenCanvas.height=H*D;c.scale(D,D);c.lineJoin=c.lineCap='round'
}
resize();onresize=()=>{resize();clean=false}
function tone(hz,d=.13){
 if(!sound)return
 try{ac??=new AudioContext();ac.resume();let o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*1.45,ac.currentTime+d);g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.start();o.stop(ac.currentTime+d)}catch{}
}
// 低通噪声随风墙距离和滑速变化
let breeze,filter
function wind(){
 if(!ac)return
 try{
 if(!breeze){
 const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const src=ac.createBufferSource();src.buffer=buf;src.loop=true
 filter=ac.createBiquadFilter();filter.type='lowpass'
 breeze=ac.createGain();breeze.gain.value=0
 src.connect(filter);filter.connect(breeze);breeze.connect(ac.destination);src.start()
 }
 const run=mode==='run'&&sound,pressure=run?max(0,min(1,1-gap/600)):0
 filter.frequency.setTargetAtTime(run?250+speed*.43+pressure*210:220,ac.currentTime,.12)
 breeze.gain.setTargetAtTime(run?.042+pressure*.26+(boost>0?.048:0):0,ac.currentTime,.08)
 }catch{}
}
function icon(){$('audio').innerHTML='<svg viewBox="0 0 24 24"><path d="M2 9h5l6-5v16l-6-5H2Z"/><path fill="none" stroke="white" stroke-width="2" d="'+(sound?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'M16 9l6 6m0-6-6 6')+'"/></svg>'}
icon();$('audio').onclick=()=>{sound=!sound;icon();tone(500);wind()}
const ink='#33293a',cream='#f8e8c7',red='#993839',gold='#F2C14E',teal='#348880'
function at(x,y,s=1,a=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(a)}
function end(){c.restore()}
function paint(p,f,b,w){if(f){c.fillStyle=f;c.fill(p)}if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(p)}}
const shapes=new Map()
function path(d,f,b=ink,w=3){
 let p=shapes.get(d)
 if(!p){p=new Path2D(d);if(shapes.size<250)shapes.set(d,p)}
 paint(p,f,b,w)
}
function oval(x,y,r,f,b=null,w=3,h=r){let p=new Path2D();p.ellipse(x,y,r,h,0,0,7);paint(p,f,b,w)}
function grad(y,z){const colors=Array.from(arguments).slice(2);let g=c.createLinearGradient(0,y,0,z);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
function label(str,x,y,size,color='white',border=ink,w=4){
 c.textAlign='center';c.textBaseline='middle';c.font='1000 '+size+'px "Microsoft YaHei", "Noto Sans CJK SC",sans-serif'
 if(border){c.lineWidth=w;c.strokeStyle=border;c.strokeText(str,x,y)}
 c.fillStyle=color;c.fillText(str,x,y)
}
