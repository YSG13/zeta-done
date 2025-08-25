
(function(){
  const c=document.getElementById('binary-canvas');if(!c)return;const x=c.getContext('2d');
  let w,h,cols,drops;const cell=20,g='01'.split('');
  function R(){w=c.width=innerWidth;h=c.height=innerHeight;cols=Math.floor(w/cell);drops=Array(cols).fill(0).map(()=>Math.random()*h)}
  function D(){x.fillStyle='rgba(6,11,22,.22)';x.fillRect(0,0,w,h);x.font='16px monospace';x.fillStyle='rgba(221,106,31,.55)';
    for(let i=0;i<cols;i++){const t=g[Math.random()*g.length|0];x.fillText(t,i*cell,drops[i]);drops[i]+=12;if(drops[i]>h+Math.random()*240)drops[i]=-Math.random()*240}
    requestAnimationFrame(D)}
  addEventListener('resize',R);R();D();
})();
