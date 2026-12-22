// 多层沙海与远景。
function palm(x,y,s){
 at(x,y,s);path('M-8 0Q12 -48 -7 -112Q23 -56 6 0Z','#582a46',null)
 for(let j=0;j<9;j++){at(3+3*sin(j*.5),-8-j*10,.85);path('M-5 0L4 -3L-6 -5Z','#b05443',null);end()}
 at(-6,-106)
 for(let i=-3;i<=3;i++){at(0,0,1,i*.64);path('M0 2Q-26 -59 44 -69L25 -58L27 -50L17 -50L18 -41L10 -42L11 -33L4 -35Z',i%2?'#26344b':'#29505a',null);path('M0 1Q-17 -49 44 -69Q-24 -57 0 1','#dd8850',null);end()}
 oval(-3,3,5,'#9c4e39');oval(5,1,5,'#693044');end();end()
}
function wrap(n,d){return (n%d+d)%d}
function glow(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffb13700');oval(x,y,r,g)
}
function palace(){
 const wall='#81405a',lit='#ed835f'
 for(let i=0;i<18;i++){
 let x=i*22-200,y=-35-29*sin(i*17)-60*cos(i*.22-2)
 c.fillStyle=wall;c.fillRect(x,y,32,160);c.fillStyle=lit;c.fillRect(x+24,y,6,140)
 if(i%3===0)oval(x+15,y,14,wall)
 for(let j=0;j<3;j++){c.fillStyle='#ffc181';c.fillRect(x+4+6*j,y+7,2,5)}
 }
 for(let i=-2;i<=2;i++){
 at(i*62,0,i===0?1.2:.68+.18*(i%2===0))
 path('M-16 0L-12 -146H-18V-154H-12V-177Q-20 -189 0 -211Q20 -189 12 -177V-154H17V-146H12L16 0Z',wall,null)
 path('M0 -211Q22 -188 11 -177H3Q10 -192 0 -211M8 -145L13 -145L17 -50H8Z',lit,null)
 path('M0 -202V-228L38 -223L0 -217','#b33352',wall,2)
 for(let j=-1;j<=1;j++)oval(j*6,-164,1.6,'#ffdb8c',null,0,5)
 end()}
}
function sky(cam){
 const u=min(H,W*1.36),k=u/800,sx=W*.708,sy=H*.345
 c.fillStyle=grad(0,H*.63,'#464057','#905f6a','#c47e67','#e3aa71','#edd3a1');c.fillRect(0,0,W,H)
 glow(sx,sy,u*.56,'#f6c885db')
 for(let i=0;i<64;i++){let x=wrap(i*173.47-cam*.008,W),y=wrap(i*i*3.9,H*.235)
 oval(x,y,i%9?1:1.65,'#fff4caac');if(i%9===0)oval(x,y,.65,cream,null,0,4)}
 oval(sx,sy,u*.112,grad(sy-u*.11,sy+u*.11,'#fffde2','#f2cb88'))
 for(let i=0;i<11;i++){
 at(wrap(i*219-cam*.024,W+550)-210,H*(.12+wrap(i*3.721,.34)),k*(.52+i%4*.19))
 path('M-145 0Q-94 -6 -70 -4Q-52 -13 -22 -11Q6 -43 42 -20Q73 -22 88 -10L186 -3Z','#eec39261',null)
 path('M-156 5H56L-92 9Z M29 12H133L64 15Z','#fae1b786',null);end()}
 for(let j=0;j<2;j++){
 let p=new Path2D();p.moveTo(0,H)
 for(let x=0;x<W+10;x+=9){let a=(x+cam*(.045+.05*j))/k+j*703
 p.lineTo(x,H*(.484+j*.056)+k*(37*sin(a/83)+12*sin(a/16)+7*sin(a/7)))}
 p.lineTo(W,H);paint(p,j?'#97616a':'#bd7968')}
 for(let i=0;i<W/(1920*k)+1;i++){
 let x=(wrap(1190-cam*.14/k,1920)-350+1920*i)*k
 at(x,H*.57,k*.75);palace();end()
 at(x-670*k,H*.59,k)
 path('M-360 0L-234 -60L-183 -83L-145 -178L-108 -190L-99 -238L-64 -247L-42 -216L-29 -123L20 -95L37 -146L79 -144L100 -71L165 -34L308 4Z','#734858',null)
 path('M-64 -247L-42 -216L-29 -123L20 -95L-51 -105L-63 -163L-73 -138ZM79 -144L100 -71L165 -34L75 -56Z','#c88662',null);end()}
 for(let j=0;j<3;j++){
 let p=new Path2D();p.moveTo(0,H)
 let y=H*(.53+j*.066)
 for(let x=0;x<W+10;x+=6){let a=(x+cam*(.17+.12*j))/k+j*449;p.lineTo(x,y+k*(34*sin(a/158)+12*cos(a/78)))}
 p.lineTo(W,H);paint(p,grad(y-u*.052,y+u*.114,['#e5b47a','#dea266','#b17158'][j],['#a3645c','#884e55','#50394e'][j]),'#ebc78b',2)}
 c.fillStyle=grad(H*.29,H*.73,'#eab78600','#efc59652','#e5b78a00');c.fillRect(0,H*.29,W,H*.44)
 for(let i=0;i<6;i++){at(W*(.54+i*.038),H*(.222+.024*sin(i*5+t*.4)),k*(1-i*.09));path('M-15 -4Q-7 -5 0 3Q6 -5 16 -5',null,'#592b46',3);end()}
}
function sand(yAt){
 let p=new Path2D();p.moveTo(-8,H+10)
 for(let x=-8;x<W+10;x+=4)p.lineTo(x,yAt(x))
 p.lineTo(W+10,H+10)
 paint(p,grad(H*.62,H,'#ecc98a','#d69b5f','#ad634b','#583c52'),'#f5db9c',7)
 c.save();c.clip(p);c.fillStyle=mats.sand;c.fillRect(0,0,W,H)
 for(let j=0;j<6;j++){
 let q=new Path2D()
 for(let x=-8;x<W+12;x+=8)q.lineTo(x,yAt(x)+6+j*j*9+sin((x+X*scale())/147+j)*j*8)
 q.lineTo(W+10,H+10);q.lineTo(-8,H+10);paint(q,j%2?'#45284124':'#ecc18a23')}
 for(let i=0;i<36;i++){
 let x=wrap(i*119-X*scale(),W+150)-80
 at(x,yAt(x)+23+wrap(i*71,H*.32),.64+.33*sin(i),.11*sin(i))
 line('M-44 0Q-11 -6 0 -3T54 -6','#f6ce9177',1.5)
 line('M-25 4Q-11 0 7 1T46 -3','#75405844',1.3);end()}
 let step=max(1,scale())
 for(let i=0;i<160;i++){let x=wrap(i*137.1-X*scale(),W),y=yAt(x)+9+wrap(i*i*17.35,H*.36)
 oval(x,y,step*(1+i%7),i%2?'#9a39265c':'#fff1a872',null,0,1.3)}
 c.restore()
}
function spray(x,y,s,n=16){
 at(x,y,s)
 for(let i=0;i<n;i++){
 let a=wrap(i*.618+t*2.7,1)
 oval(-25-a*(58+i%7*14),-3-a*(1-a)*(i%7)*38,(1-a)*(1+i%4),i%3?'#f1ce90b5':'#edb962b0')}
 end()
}
function runner(i,x,y,s,angle=0){
 let fly=i===2||i===5
 let lift=fly?48+12*sin(t*6):Math.abs(sin(t*12))*6
 oval(x,y,49*s,'#77283666',null,0,5*s)
 if(!fly)spray(x,y,s*.7)
 at(x,y-lift*s,s,angle);beast(i,false,angle);end()
 if(i===0||i===1||i===3)spray(x+13*s,y,s*.48,11)
}
function menu(){
 let tall=W/H<.9,u=min(W,H),s=min(W/(tall?378:564),H/345)
 sky(t*18)
 let base=x=>H*(tall?.665:.79)+(x-W*.72)*.18+12*sin(x/W*5)
 palm(W*.96,base(W*.96),u/370);palm(W*.885,base(W*.885),u/610)
 sand(base)
 let x=W*(tall?.62:.765),y=base(x)
 at(x,y,s,.15);oval(0,3,76,'#b4382260',null,0,7)
 for(let j=0;j<3;j++){
 at(-48,-3,.9+j*.09,.03*sin(t*6+j))
 path('M0 0Q-41 4 -128 -32Q-74 4 0 4Z','#ffdeb355',null);end()
 }
 for(let i=0;i<90;i++){let a=(i*.618+t*1.8)%1;oval(-46-119*a,-a*a*(i%6)*12+sin(i)*5,.48+i%3*.54,'#efce8ebf')}
 girl();end()
 if(!tall&&W>760){let a=W*.49;runner(0,a,base(a),s*.58,.15)}
 for(let i=0;i<45;i++){let a=wrap(t*.19+i*.618,1);oval(a*W,H*(.55+.45*wrap(i*.717+t*.03,1)),i%3+1,'#ffedada6')}
 let size=min(W*(tall?.152:.078),H*.134)
 at(W*(tall?.5:.28),H*(tall?.245:.322),size/100)
 line('M-159 -88H-27M27 -88H159',ivory,1.4)
 sunmark(0,-88,16,10,ivory)
 for(let i=0;i<5;i++){
 let x=(i-2)*109
 c.font='900 94px "Noto Serif CJK SC","Songti SC",serif'
 c.textAlign='center';c.textBaseline='middle'
 c.shadowColor='#3d213488';c.shadowBlur=9;c.shadowOffsetY=4
 c.fillStyle=grad(-50,48,'#fff3d5','#f8deb2')
 c.fillText('滑沙大冒险'[i],x,0)
 }
 c.shadowColor='transparent'
 label('S  A  N  D      R  U  S  H',0,91,23,ivory,'#56354788',2);end()
}
function tent(){
 path('M-106 0L-36 -103L52 -89L104 0Z','#daa96b')
 path('M-106 0L-36 -103L12 0Z','#973b37')
 path('M-82 0L-38 -72L-11 0Z',ink)
 path('M-36 -102V-143L12 -132L-36 -121',red)
}
