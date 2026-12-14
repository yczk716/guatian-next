import {db,root,owner} from '@/lib/storage';
import {writeFile,unlink} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(){const rows=db.prepare('SELECT id,title,category,content,files,created,updated,revisions FROM posts ORDER BY updated DESC').all();return Response.json(rows,{headers:{'Cache-Control':'no-store'}})}
export async function POST(req:Request){
 try{
 const who=owner(req);if(!who)return Response.json({error:'请刷新网页后重试'},{status:400});
 const f=await req.formData();const title=String(f.get('title')||'').trim(),content=String(f.get('content')||'').trim();
 const uploads=f.getAll('files').filter(x=>typeof x!=='string') as File[];
 if(!title||title.length>100||content.length>200000||(!content&&!uploads.length))return Response.json({error:'请填写标题并添加文字或文件'},{status:400});
 if(uploads.length>12||uploads.some(x=>x.size>10*1024*1024||!/\.(png|jpe?g|webp|gif|txt|json|pdf)$/i.test(x.name)))return Response.json({error:'最多12个文件，每个10MB，支持图片、TXT、JSON、PDF'},{status:400});
 const existing=String(f.get('id')||'');const old=existing?db.prepare('SELECT * FROM posts WHERE id=?').get(existing):null;
 if(existing&&!old)return Response.json({error:'故事不存在'},{status:404});
 if(old&&old.owner!==who)return Response.json({error:'仅原上传浏览器可修改此故事'},{status:403});
 const id=existing||randomUUID(),now=new Date().toISOString();const files=old?JSON.parse(String(old.files)):[];
 if(files.length+uploads.length>100)return Response.json({error:'附件数量已达上限'},{status:400});
 for(const file of uploads){const key=randomUUID();await writeFile(root+'/uploads/'+key,Buffer.from(await file.arrayBuffer()));files.push({key,name:file.name,type:file.type,size:file.size})}
 const cat=String(f.get('category')||'生活日常').slice(0,20);
 if(old){const text=old.content+'\n\n—— '+new Date().toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})+' 更新 ——\n'+content;db.prepare('UPDATE posts SET title=?,category=?,content=?,files=?,updated=?,revisions=revisions+1 WHERE id=? AND owner=?').run(title,cat,text,JSON.stringify(files),now,id,who)}
 else db.prepare('INSERT INTO posts VALUES(?,?,?,?,?,?,?,?,?)').run(id,title,cat,content,JSON.stringify(files),now,now,1,who);
 return Response.json({id});
 }catch(e){console.error('save failed',e);return Response.json({error:'保存失败，请稍后重试'},{status:500})}
}
export async function DELETE(req:Request){const id=new URL(req.url).searchParams.get('id');const who=owner(req);const old=db.prepare('SELECT * FROM posts WHERE id=?').get(id||'');if(!old)return Response.json({error:'不存在'},{status:404});if(!who||old.owner!==who)return Response.json({error:'仅原上传浏览器可删除此故事'},{status:403});db.prepare('DELETE FROM posts WHERE id=? AND owner=?').run(id!,who);for(const f of JSON.parse(String(old.files)))await unlink(root+'/uploads/'+f.key).catch(()=>{});return Response.json({ok:true})}
