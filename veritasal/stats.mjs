// Optional standalone aggregate pageview collector for a same-origin proxy.
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
const db=new DatabaseSync(process.env.DB_PATH||'views.db')
db.exec('CREATE TABLE IF NOT EXISTS views(day TEXT, page TEXT, hits INTEGER,PRIMARY KEY(day,page))')
const record=db.prepare("INSERT INTO views VALUES(date('now'),?,1) ON CONFLICT(day,page) DO UPDATE SET hits=hits+1")
if(process.argv.includes('--report')){
 console.table(db.prepare('SELECT page,sum(hits) AS total FROM views GROUP BY page').all())
 console.table(db.prepare('SELECT day,sum(hits) AS total FROM views GROUP BY day ORDER BY day DESC LIMIT 30').all())
 console.log('Total',db.prepare('SELECT coalesce(sum(hits),0) AS n FROM views').get().n)
}else createServer((req,res)=>{
 const match=req.url.match(/^\/views\/(home|blog|explore|works|about|search)$/)
 if(match&&req.method==='POST'){record.run(match[1]);res.writeHead(204)}
 else res.writeHead(404)
 res.end()
}).listen(Number(process.env.PORT||8787),'127.0.0.1')
