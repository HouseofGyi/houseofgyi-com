'use strict';

// The graph is a view of the fictional Vendor Risk Snapshot, never a live lookup.
const graphNodes = [
  {name:"Supplier", icon:"company", x:304, y:218, type:"focus", title:"The bidder’s identity", status:"Verified", records:[1,2],
   body:"The supplier uses the same entity number, DEMO-041, in its bid and in the company register. That establishes which business submitted the bid."},
  {name:"Company register", icon:"registry", x:146, y:90, type:"above", title:"A public registration", status:"Verified", records:[1],
   body:"The company register lists the business as active. The address on this filing is for official notices."},
  {name:"Registered agent", icon:"person", x:424, y:75, type:"above", title:"Who receives the mail?", status:"Verified", records:[1],
   body:"An agent receives official notices on behalf of the bidder. The agent’s address can appear in a filing even when the supplier operates elsewhere."},
  {name:"Mailing address", icon:"pin", x:540, y:246, type:"", title:"The same address appears twice", status:"Verified", records:[1,2],
   body:"The supplier repeats the registered agent’s mailing address on its bid. These two records agree about where the company receives mail."},
  {name:"Warehouse", icon:"warehouse", x:383, y:387, type:"open", title:"Is there a staffed warehouse?", status:"Unresolved", records:[0,2],
   body:"The bid claims a local warehouse without giving its address. A lease or site permit and a staffing record would help the buyer test the claim."},
  {name:"Supplier bid", icon:"file", x:94, y:305, type:"", title:"A claim in the bid", status:"Documented claim", records:[2],
   body:"The supplier applies for a local preference. Its bid identifies the company by number and claims a warehouse in the area. The buyer needs independent support for that claim."}
];
const graphEdges = [
  [0,1,"M304 218 146 90"],[0,5,"M304 218 94 305"],[1,2,"M146 90 424 75"],
  [2,3,"M424 75 540 246"],[0,3,"M304 218 540 246"],[0,4,"M304 218 Q374 267 383 387"],
  [5,4,"M94 305 Q245 335 383 387"]
];

function graphHTML(selected=-1) {
  const paths = graphEdges.map(([a,b,d],i)=>{
    let hot = selected<0 ? i===0 || i===1 : [a,b].includes(selected);
    const state = (b===4?" unknown":"")+(hot?" hot":"")+(selected>=0 && !hot?" dim":"");
    return '<path class="edge'+state+'" d="'+d+'"/>';
  }).join('');
  const helpers = [
    'M-43 132 27 118 146 90 77 -24','M27 118 86 182 94 305 4 222 -32 229',
    'M86 182 146 90','M94 305 1 361 -41 432','M94 305 150 432 229 460 264 518',
    'M150 432 78 475','M383 387 489 422 555 405 666 442','M489 422 540 246 601 354 555 405',
    'M540 246 613 156 672 176','M424 75 519 51 558 -34','M519 51 613 156 632 39 710 2',
    'M424 75 347 -24','M304 218 292 133 223 38 244 -31','M223 38 146 90',
    'M-30 34 27 118 4 222','M383 387 365 467 407 505','M383 387 229 460',
    'M519 51 540 246 698 284','M519 51 632 39','M94 305 219 383 229 460'
  ];
  const satellites = [[27,118,3.7],[86,182,2.4],[4,222,2.8],[1,361,3.3],[150,432,4],[229,460,2.5],[489,422,4],[555,405,2.6],[613,156,3.9],[519,51,3.6],[632,39,2.5],[292,133,2.7],[223,38,3.5],[365,467,2.6],[219,383,2.8],[601,354,3]];
  const halo = helpers.map(d=>'<path d="'+d+'"/>').join('')+satellites.map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('');
  const leds = [[218,148,1],[190,265.3,1],[268,83.5,0],[486,166.4,0],[450,235.3,0]];
  const dots = leds.map(([x,y,t])=>'<circle class="lamp '+(t?'lit':'')+'" cx="'+x+'" cy="'+y+'" r="3.3"/>').join('');
  const links = '<svg class="network-svg" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 640 480"><g class="satellites">'+halo+'</g>'+paths+dots+'</svg>';
  const buttons = graphNodes.map((n,i)=>
    '<button class="node '+n.type+(i===selected?' chosen':'')+'" style="left:'+(100*n.x/640)+'%;top:'+(100*n.y/480)+'%" data-node="'+i+'" '+(selected<0?'aria-haspopup="dialog"':'aria-pressed="'+(selected===i)+'"')+'>'+
    '<span class="disc"><svg class="ico"><use href="#i-'+n.icon+'"/></svg></span><span class="node-name">'+n.name+'</span></button>'
  ).join('');
  return links+buttons;
}

document.querySelector('#hero-graph').innerHTML=graphHTML();

// Fine points in two folded ribbons behind the case. Render only when the layout changes.
(function drawField(){
  const canvas=document.getElementById('field');
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  function render(){
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio || 1,2);
    if(!w || !h) return;
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
    ctx.scale(dpr,dpr);
    let seed=71;
    function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
    const small=w<=900, base=small?h-w*.845:0;
    const height=small?w*.845:h;
    const xscale=Math.max(w,1050), xoff=small?w-xscale:0;
    const tau=2*Math.PI;
    function point(x,y,r,alpha,ink){
      if(x<-2||x>w+2||y<0||y>h||alpha<.01)return;
      ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=ink;ctx.globalAlpha=Math.min(1,alpha);ctx.fill();
    }
    for(let i=0;i<Math.round(w*height/510);i++){
      const x=random()*w, y=random()*height+base;
      const strength=small?1:Math.min(1, Math.max(.04, (x/w-.29)*3.8));
      point(x,y,.2+random()**4*1.2,(.14+random()*.45)*strength,random()>.8?'#f6bb56':'#7bb9fc');
    }
    const bands=[
      {pitch:0,ink:'#579bea',density:41},
      {pitch:.21,ink:'#86c4ff',density:23},
      {pitch:.52,ink:'#ffbe4b',density:35}
    ];
    for(const {pitch,ink,density} of bands){
      for(let j=0;j<density;j++){
        const f=j/(density-1),s=f-.5,amber=pitch>.4;
        const step=amber?5.7:6.4;
        for(let i=.4*(j%2); i<xscale/step+1;i++){
          const t=i*step/xscale;
          const x=t*xscale+xoff;
          let y;
          if(amber) y=.91-.47*t+.165*Math.sin(10.15*t-5.88+s*1.5)+.038*s+.16*Math.cos(t*6.65-3+s*1.17);
          else y=.90-.32*t+.18*Math.sin(t*9.48-5.33+s*2.08+pitch*1.7)+.045*s+.17*Math.cos(t*6-2.9+s*.72);
          const envelope=small?.76:Math.max(0,Math.min(1,(t-.23)*3.9));
          const emphasis=(small?.16:Math.pow(Math.min(1,Math.abs(t-.725)*4.0),1.8))+.16;
          const fade=(.18+.82*Math.cos(s*Math.PI))*(.5+random()*.5)*envelope*emphasis;
          const r=(.46+(.58+.31*Math.sin(t*14+f))*random())*(small?.74:1);
          point(x,base+height*y,r,fade*(amber?1.01:.7),ink);
          if(random()<.19)point(x+random()*10,base+height*y+(random()-.5)*125,r*.96,fade*.6,ink);
        }
      }
    }
    ctx.globalAlpha=1;
  }
  let frame;
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(render)}
  if('ResizeObserver'in window)new ResizeObserver(schedule).observe(canvas);
  else window.addEventListener('resize',schedule);
  render();
})();
