// Builds data/snapshot.json in the same shape the Supabase REST API returns (offline preview + tests)
const fs=require('fs');const C=JSON.parse(fs.readFileSync(__dirname+'/content.json','utf8'));
const categories=C.categories.map((c,i)=>Object.assign({id:'c'+(i+1)},c));
const cat=n=>categories.find(c=>c.name==n);
const projects=C.projects.map((p,i)=>{const c=cat(p.category);const o=Object.assign({id:'p'+(i+1),category_id:c.id,status:'published'},p);
  o.categories={name:c.name,slug:c.slug};o.project_images=p.images;o.project_tools=p.tools.map(t=>({tools:{name:t}}));delete o.images;delete o.tools;delete o.category;return o});
const S={categories,projects,experience:C.experience.map((e,i)=>Object.assign({id:'e'+(i+1)},e)),page_sections:C.page_sections.map((s,i)=>Object.assign({id:'s'+(i+1)},s))};
fs.writeFileSync(__dirname+'/snapshot.json',JSON.stringify(S));console.log('snapshot',JSON.stringify(S).length);
