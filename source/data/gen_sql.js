// Generates data/seed.sql from data/content.json
const fs=require('fs');const C=JSON.parse(fs.readFileSync(__dirname+'/content.json','utf8'));
const q=s=>s==null?'null':"'"+String(s).replace(/'/g,"''")+"'";const b=v=>v?'true':'false';const n=v=>v==null?'null':v;
let s=['begin;','delete from public.project_tools; delete from public.project_images; delete from public.projects; delete from public.tools; delete from public.categories; delete from public.experience; delete from public.page_sections;'];
s.push('insert into public.categories(name,slug,description,icon,color,sort_order) values '+C.categories.map(c=>`(${q(c.name)},${q(c.slug)},${q(c.description)},${q(c.icon)},${q(c.color)},${c.sort_order})`).join(',')+';');
s.push('insert into public.projects(title,slug,description,category_id,project_type,tagline,label,thumbnail_url,card_image_url,role_contributions,duration,video_url,status,show_on_work,sort_order,gallery_row,gallery_order,gallery_drop,gallery_tall,display) select v.a,v.b,v.c,c.id,v.e,v.f,v.g,v.h,v.i,v.j,v.k,v.l,\'published\'::project_status,v.m,v.o,v.p,v.r,v.t,v.u,v.w::jsonb from (values '+
 C.projects.map(p=>`(${q(p.title)},${q(p.slug)},${q(p.description)},${q(p.category)},${q(p.project_type)},${q(p.tagline)},${q(p.label)},${q(p.thumbnail_url)},${q(p.card_image_url)},${q(p.role_contributions)},${q(p.duration)},${q(p.video_url)},${b(p.show_on_work)},${p.sort_order},${n(p.gallery_row)}::int,${n(p.gallery_order)}::int,${n(p.gallery_drop)}::int,${b(p.gallery_tall)},${q(JSON.stringify(p.display))})`).join(',')+
 ') v(a,b,c,d,e,f,g,h,i,j,k,l,m,o,p,r,t,u,w) join public.categories c on c.name=v.d;');
s.push('insert into public.tools(name) values '+C.tools.map(t=>`(${q(t)})`).join(',')+';');
const im=[];C.projects.forEach(p=>p.images.forEach(i=>im.push(`(${q(p.slug)},${q(i.image_url)},${q(i.alt_text)},${i.sort_order})`)));
s.push('insert into public.project_images(project_id,image_url,alt_text,sort_order) select p.id,v.u,v.a,v.o from (values '+im.join(',')+') v(s,u,a,o) join public.projects p on p.slug=v.s;');
const pt=[];C.projects.forEach(p=>p.tools.forEach(t=>pt.push(`(${q(p.slug)},${q(t)})`)));
s.push('insert into public.project_tools(project_id,tool_id) select p.id,t.id from (values '+pt.join(',')+') v(s,n) join public.projects p on p.slug=v.s join public.tools t on t.name=v.n;');
s.push('insert into public.experience(organization,role,description,color,logo_url,sort_order) values '+C.experience.map(e=>`(${q(e.organization)},${q(e.role)},${q(e.description)},${q(e.color)},${q(e.logo_url)},${e.sort_order})`).join(',')+';');
s.push('insert into public.page_sections(page,section_key,title,body,data,sort_order) values '+C.page_sections.map(x=>`(${q(x.page)},${q(x.section_key)},${q(x.title)},${q(x.body)},${q(JSON.stringify(x.data))}::jsonb,${x.sort_order})`).join(',')+';');
s.push('commit;');
s.push('select (select count(*) from public.categories) c,(select count(*) from public.projects) p,(select count(*) from public.project_images) i,(select count(*) from public.tools) t,(select count(*) from public.project_tools) pt,(select count(*) from public.experience) e,(select count(*) from public.page_sections) s;');
fs.writeFileSync(__dirname+'/seed.sql',s.join('\n'));console.log(s.join('\n').length);
