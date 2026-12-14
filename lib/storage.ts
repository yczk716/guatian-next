import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
export const root=process.env.DATA_DIR||'/srv/guatian/data';
mkdirSync(root+'/uploads',{recursive:true});
const db=new DatabaseSync(root+'/stories.sqlite');
db.exec(`PRAGMA busy_timeout=10000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,title TEXT NOT NULL,category TEXT NOT NULL,content TEXT NOT NULL,files TEXT NOT NULL,created TEXT NOT NULL,updated TEXT NOT NULL,revisions INTEGER NOT NULL,owner TEXT NOT NULL);`);
export {db};
export function owner(req:Request){const k=req.headers.get('X-Owner-Key');if(!k||k.length<20||k.length>200)return null;return createHash('sha256').update(k).digest('hex')}

