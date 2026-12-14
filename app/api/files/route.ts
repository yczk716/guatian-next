import {root,db} from '@/lib/storage';
import {readFile} from 'node:fs/promises';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(req:Request){const key=new URL(req.url).searchParams.get('key')||'';if(!/^[0-9a-f-]{36}$/.test(key))return new Response(null,{status:404});const rows=db.prepare('SELECT files FROM posts WHERE files LIKE ?').all('%'+key+'%');let meta:any=null;for(const row of rows){meta=JSON.parse(String(row.files)).find((x:any)=>x.key===key);if(meta)break}if(!meta)return new Response(null,{status:404});try{const data=await readFile(root+'/uploads/'+key);const safe=/^image\/(png|jpeg|webp|gif)$/.test(meta.type);return new Response(data,{headers:{'Content-Type':safe?meta.type:'application/octet-stream','Content-Disposition':safe?'inline':"attachment; filename*=UTF-8''"+encodeURIComponent(meta.name),'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'}})}catch{return new Response(null,{status:404})}}
