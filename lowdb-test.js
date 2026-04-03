import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import fs from 'fs';
const file = 'db.json';
if (!fs.existsSync(file)) fs.writeFileSync(file, '');
const adapter = new JSONFile(file);
const db = new Low(adapter);
(async()=>{
 try{
   await db.read();
   console.log('data after read:', db.data);
   if (!db.data) db.data={users:[]};
   await db.write();
   console.log('saved ok');
 } catch(e){ console.log('err',e.message, e.stack); }
})();
