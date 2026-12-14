// Builds data/content.json (single source of truth for the database seed and the offline preview snapshot)
const fs=require('fs');const t=fs.readFileSync(__dirname+'/../index.template.html','utf8');
const imgs=fs.readdirSync(__dirname+'/../img');const ext={};imgs.forEach(f=>{const k=f.replace(/\.[a-z]+$/,'');if(!ext[k]||f.endsWith('.webp'))ext[k]=f});
const url=k=>k&&ext[k]?'img/'+ext[k]:null;
function grab(start){const i=t.indexOf(start);let j=i,depth=0,began=false;for(;j<t.length;j++){const c=t[j];if(c=='['||c=='{'){depth++;began=true}else if(c==']'||c=='}'){depth--;if(began&&depth==0){j++;break}}else if(c=='"'||c=="'"){const q=c;j++;while(t[j]!=q){if(t[j]=='\\')j++;j++}}}return t.slice(i,j)}
const EMAIL='ali.gameel.hussein@gmail.com';
const IMG=new Proxy({},{get:(o,k)=>'@@'+String(k)});
const ev=s=>eval('('+s.replace(/^var \w+=/,'')+')');
const WORLDS=ev(grab('var WORLDS=['));const PROJECTS=ev(grab('var PROJECTS=['));const PD=ev(grab('var PD={'));const JOBS=ev(grab('var JOBS=['));const CV=ev(grab('var CV={'));
const categories=WORLDS.map((w,i)=>({name:w.n,slug:w.n.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/-+$/,''),description:w.d,icon:w.ic,color:w.bg,sort_order:i+1}));
categories.push({name:'Photography',slug:'photography',description:'Photography and editing work.',icon:'camera',color:'sky',sort_order:9});
const G={'desktop-ui':[1,2,40,0,'g_amg'],'egypt-silent-run':[0,1,60,1,'g_egypt'],'buffalo-burger':[1,3,330,0,'g_buffalo'],'jannah-heroes':[0,2,140,1,'g_jannah'],'shaqyan-kasban':[1,4,80,0,'g_tuk'],'flappy-bee':[0,3,30,1,'g_bee'],'samsung-tv':[1,5,350,0,'g_tv'],'interactive-3d':[1,6,30,0,'g_foodiq'],'kay-holding':[1,1,540,0,'g_kay']};
const types={'mobile-ui':'Mobile App','desktop-ui':'Website','graphic-design':'Social Media Post','photography':'Photography','interactive-3d':'Website','game-ui':'Mobile Games','shaqyan-kasban':'Desktop Game','buffalo-burger':'Website','flappy-bee':'Mobile Game','egypt-silent-run':'Mobile Game','samsung-tv':'TV App','jannah-heroes':'Mobile Game','kay-holding':'Website','foodiq':'Website','coding':'Website'};
const labels={'mobile-ui':'UI/UX / Mobile app','desktop-ui':'UI/UX / Website','graphic-design':'Brand Identity / Social media post','photography':'Photography / Photo editing','interactive-3d':'Interactive 3D / Website','game-ui':'Game UI/UX / Mobile games','coding':'Coding / Front-end development'};
const tags={'mobile-ui':'A mobile shopping interface for NORDÉ.','desktop-ui':'An interactive 3D Mercedes-Benz website.','graphic-design':'A promotional post for DEGATE dental academy.','photography':'Night architecture and city photography.'};
const toolFix={'JS':'JavaScript','3D':'Three.js'};
const HOME=['mobile-ui','desktop-ui','graphic-design','photography'];
const projects=PROJECTS.map((p,i)=>{const d=PD[p.id]||{};const g=G[p.id];
  const display={};['perrow','sar','tallshots','novideo'].forEach(k=>{if(d[k]!=null)display[k]=d[k]});if(p.cover)display.cover=1;if(p.bg)display.bg=p.bg;if(p.sch)display.sch=p.sch;if(HOME.includes(p.id))display.home_card=HOME.indexOf(p.id)+1;
  let cat=(p.w||[])[0];if(cat=='GAME')cat='Game UI/UX Design';if(!cat)cat='Photography';
  const tools=(d.tools||p.tools||'').split(',').map(s=>s.trim()).filter(Boolean).map(x=>toolFix[x]||x);
  const dur=d.dur||p.dur;
  return {title:d.title||p.t,slug:p.id,description:d.ov||p.d,category:cat,project_type:types[p.id],tagline:tags[p.id]||p.d,label:labels[p.id]||p.l,
    thumbnail_url:url(p.img),card_image_url:g?url(g[4]):null,role_contributions:d.role||p.role||null,duration:dur&&dur!='-'?dur:null,video_url:d.video||null,
    show_on_work:!p.hide||!!g,sort_order:i+1,gallery_row:g?g[0]:null,gallery_order:g?g[1]:null,gallery_drop:g?g[2]:null,gallery_tall:g?!!g[3]:false,display,
    images:(d.shots||[]).map((s,j)=>({image_url:url(s),alt_text:(d.title||p.t)+' screen '+(j+1),sort_order:j+1})),tools}});
const tools=[...new Set(CV.tools.concat(...projects.map(p=>p.tools)))];
const experience=JOBS.map((j,i)=>{const m=/@@(\w+)/.exec(j.logo);return {organization:j.o,role:j.r,description:j.d,color:j.c,logo_url:m?url(m[1]):null,sort_order:i+1}});
const page_sections=[
 {page:'profile',section_key:'main',title:'ALY GAMEEL',body:CV.summary,data:{role:'UI/UX DESIGNER',tagline:'UI/UX designer solving problems through thoughtful, user-centered digital design.',location:CV.loc,email:EMAIL,phone:CV.phone},sort_order:1},
 {page:'home',section_key:'skills',title:'SKILLS',body:null,data:{items:["UX/UI Design","Micro Animation","Contextual Research","CODING & Development","Brand Identity Design","Game UI/UX Design","Interactive 3d Design","XR Interaction Design"]},sort_order:2},
 {page:'resume',section_key:'cv',title:'Curriculum Vitae',body:CV.summary,data:{title:CV.title,education:CV.edu,tools:CV.tools,languages:CV.langs,interests:CV.interests},sort_order:3}];
fs.writeFileSync(__dirname+'/content.json',JSON.stringify({categories,projects,tools,experience,page_sections},null,1));
console.log(projects.length,'projects',tools.length,'tools',projects.filter(p=>p.show_on_work).length,'on work');
