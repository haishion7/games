function paint(canvas,tier,hit,avatar,cave=false){
 const c=canvas.getContext('2d')
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
 let seed=451
 const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 const sky=c.createLinearGradient(0,0,0,70)
 sky.addColorStop(0,'#50baf3');sky.addColorStop(1,'#fff3b9')
 box(0,0,360,92,sky)
 box(250,8,22,22,'#fff3a2');box(253,5,16,28,'#fffaca')
 for(let i=0;i<12;i++){
  let x=rand(360),y=rand(33)
  box(x,y,31,3,'#fffcef');box(x+6,y-4,17,4,'#fffcef')
 }
 for(let i=0;i<2;i++)for(let x=0;x<360;x+=3){
  let h=42-i*15+Math.floor(10*Math.sin(x/18+i)+7*Math.cos(x/10)+rand(3))
  box(x,76-h,3,h,i?'#529faf':'#86c7dc')
  if(h>50)box(x,76-h,3,h-49,'#edfaff')
 }
 for(let i=0;i<85;i++){
  let x=rand(360),y=44+rand(17)
  for(let j=0;j<6;j++)box(x-j,y+3*j,2*j+1,20,'#398c82')
 }
 for(let x of [0,14,28,41,94,305,322,346,356]){
  let y=8+rand(22)
  box(x-2,y+20,5,50-y+10,'#71464a')
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   let w=2*i+j*2+2
   box(x-w,y+9*j+i*3,w*2,4,'#185261');box(x-w,y+9*j+i*3,w,3,i%2?'#278264':'#35a46b')
  }
 }
 box(0,69,360,23,'#79424a');box(0,69,360,7,'#498b47');box(0,69,360,3,'#c5ed60')
 for(let i=0;i<230;i++)box(rand(360),77+rand(15),2+rand(5),3,['#573449','#9e5a43','#bc7347'][rand(3)])
 for(let i=0;i<60;i++)box(rand(360),67+rand(6),2,2,['#fdfa96','#659b32','#9ee14a'][rand(3)])
 if(cave===1){
  box(0,0,360,69,'#134256')
  for(let i=0;i<95;i++){
   const x=rand(360),h=rand(22)
   box(x,0,10,h,'#0a293e');box(x,69-h,8,h,'#116266')
   if(i%3===0){box(x,64-h,4,h+5,'#32b787');box(x+1,62-h,2,7,'#9ffba5')}
   box(rand(360),rand(63),1,1,'#ffe59a')
  }
 }
 if(cave>=2){
  const ice=cave===3
  box(0,0,360,69,ice?'#47609b':'#503474')
  for(let x=0;x<360;x+=3){
   const h=Math.floor(20+13*Math.cos(x/15)+rand(9))
   box(x,68-h,3,h,ice?'#729ada':'#9966bd')
   box(x,68-h,3,4,ice?'#cdefff':'#fab9ff')
   box(x,rand(30),1,1,'#fff2cf')
  }
  box(0,54,360,15,ice?'#a5e1ff':'#405ba3')
  for(let i=0;i<60;i++)box(rand(360),54+rand(14),rand(9),1,ice?'white':'#e6aaff')
  for(const x of [3,22,110,227,329,345]){
   const h=12+rand(30)
   box(x,69-h,10,h,ice?'#3678a6':'#a448bd')
   box(x+2,65-h,5,h,ice?'#79ddff':'#ea95ff')
   box(x+3,63-h,3,8,'#ffffff')
  }
  box(0,69,360,6,ice?'#efffff':'#c5a2ff')
 }
 if(cave>=4){
  const space=cave===5
  box(0,0,360,69,space?'#20255c':'#ffb070')
  for(let i=0;i<100;i++){
   const x=rand(360),y=rand(55)
   if(space)box(x,y,i%3+1,2,'#e9fafe')
   else box(x,50+rand(15),9,22,'#cd5c46')
  }
  for(const x of [0,25,95,235,314,347]){
   const h=18+rand(35)
   box(x,69-h,20,h,space?'#5865bc':'#983e42')
   box(x,69-h,6,h,space?'#83ccfc':'#e96d45')
   box(x-2,67-h,24,5,space?'#bcfff6':'#ffcf79')
  }
  box(0,69,360,7,space?'#84dfef':'#f7663c')
 }
 const colors={x:'#242444',y:'#ffbd28',w:'#fffbd8',r:'#db6434',s:avatar?'#c87c52':'#ffc38c',b:avatar?'#b951ac':'#258ade',h:'#663942',g:['#63de99','#63de99','#63de99','#68bfff','#dc85fc'][tier],d:'#237581',p:'#ff8998'}
 function sprite(lines,x,y,n){
  lines.split('/').forEach((row,j)=>[...row].forEach((v,i)=>{if(colors[v])box(x+n*i,y+n*j,n,n,colors[v])}))
 }
 sprite('...xxxxxx.../..xyyywwyx../.xyyrywwryx./.xyyyyyyyyx./xrrrrrrrrrrx/.xhhssssssx./.xhssxsxsxx./.xhssxsxssx./..xssssspsx./.xxbbbrrxx../xssxbyybyx../xssxbbbbxsx./.xxhhhhhhx../..xxbbxbbx../..xxx..xxx..',61,39,2)
 sprite('..xxxxx./.xwwwwwx/xwwhhxxx/xx.hx.../..xhx.../.xhx..../xhx.....',81,47,2)
 const n=tier===4?4:tier===3?3:2
 if(cave>=4){
  colors.g=cave===5?'#91eaff':'#ff9760'
  sprite(cave===5?'x..........x/xgx......xgx/xggxxxxxxggx/.xggwwwwggx./.xgxggggxgx./.xwxgxxgxwx./..xwwwwwwx../...xggggx.../..xggwwggx../..xxx..xxx..':'.xxx....xxx./xgggxxxxgggx/xggggggggggx/.xggggggggx./.xgxggggxgx./.xgwwxxwwgx./.xpgwwwwgpx./xggggyyggggx/.xggggggggx./..xxx..xxx..',282-6*n,70-10*n,n)
 }else if(cave===2){
  colors.g=tier===4?'#ffc745':'#e29bfa'
  sprite('gxg..x....x..gxg/ggg.xwx..xwx.ggg/.x..xxxxxxxx..x./.x.xggggggggx.x./..xggxggggxggx../..xggxggggxggx../.xxgppgwwgppgxx./x..xggggggggx..x/.xx.xxxxxxxx.xx./x..x........x..x',282-8*n,70-10*n,n)
 }else if(cave===3){
  colors.g=tier===4?'#ffe183':'#8de7ff'
  sprite('xx........xx/xgxxxxxxxxgx/xggggggggggx/xgwwwggwwwgx/xgwxwggwxwgx/xggwwyywwggx/xggggyyggggx/xggwwwwwwggx/.xggwwwwggx./..xyyxxyyx..',282-6*n,70-10*n,n)
 }else if(cave){
  colors.g=['#99ce57','#99ce57','#9bea86','#8ad8ff','#ffbb42'][tier]
  sprite('x...x......x...x/xx..xx....xx..xx/xgx.xxxxxxxx.xgx/xggxggggggggxggx/xgggxgxggxgxgggx/xgxgxxggggxxgxgx/xx.xggpwwpggx.xx/...xggggggggx.../....xxggggxx..../......xxxx......',282-8*n,70-10*n,n)
 }else sprite('...xxxxxx.../..xwwggggx../.xwgggggggx./.xggggggggx./xggxggggxggx/xggxggggxggx/xgpggxxggpgx/xggggggggggx/.xddddddddx./..xxxxxxxx..',282-6*n,70-10*n,n)
 if(tier===4)sprite('y..y..y/yy.y.yy/yyyyyyy/rrrrrrr',268,16,4)
 if(hit)for(let i=0;i<25;i++)box(246+rand(68),22+rand(40),3,3,'#fff89a')
}
