const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..')
const rd=f=>fs.readFileSync(f,'utf8')
const gh='https://github.com/adept132',repo=gh+'/Kadr-AI',product='https://adept132.github.io/Kadr-AI/'
for(const mode of ['site','production']){
const dir=path.join(root,mode)
const live=mode==='production'
const map=live?rd(path.join(dir,'sitemap.xml')):''
const base=live?map.match(/<loc>(.*?)<\/loc>/)[1]:''
for(const file of ['index.html','ru/index.html','kadr/index.html','ru/kadr/index.html','404.html']){
 const f=path.join(dir,file),src=rd(f)
 const locale=file.startsWith('ru/')?'ru/':''
 const demo=product+locale+'#demo'
 assert.equal((src.match(/<h1>/g)||[]).length,1)
 assert(!src.includes('mailto:'))
 const index=live&&file!=='404.html'
 assert.equal(src.includes('noindex'),!index)
 for(let [,img] of src.matchAll(/<img ([^>]+)>/g))assert(img.includes('alt='))
 for(let [,name] of src.matchAll(/(?:src|href)="([^"]+)"/g)){
  if([gh,repo,repo+'/releases/latest',demo].includes(name)||name.startsWith('#'))continue
  const x=name.split('#')[0]
  if(x.startsWith('https://'))assert(live&&x.startsWith(base),x)
  const local=live&&x.startsWith(base)?path.join(dir,x.slice(base.length)):path.resolve(path.dirname(f),x)
  assert(fs.existsSync(local),local)
  if(!fs.statSync(local).isDirectory())assert(fs.readdirSync(path.dirname(local)).includes(path.basename(local)))
 }
 if(file.includes('kadr/')){
  for(const dest of [demo,repo,repo+'/releases/latest']) assert(src.includes('href="'+dest+'"'))
 }else if(file!=='404.html'){
  const actions=src.match(/<div class="destinations">([\s\S]*?)<\/div>/)?.[1]
  assert(actions,'Missing demo and case links in '+file)
  const home=new URL(file,base||'file:///preview/')
  const links=[...actions.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>new URL(m[1],home).href)
  assert.deepEqual(links,[demo,new URL(live?'kadr/':'kadr/index.html',home).href])
 }
 if(!index)continue
 assert(!src.includes('index.html'))
 assert.equal((map.match(/<loc>/g)||[]).length,4)
 const robots=rd(path.join(dir,'robots.txt'))
 for(const prefix of [base,product])assert(robots.includes('Sitemap: '+prefix+'sitemap.xml'))
 const ld=JSON.parse(src.match(/application\/ld\+json">(.+?)<\/script>/)[1])
 const url=base+file.replace('index.html','')
 assert.equal(ld.url,url);assert(src.includes('rel="canonical" href="'+url+'"'));assert(map.includes('<loc>'+url+'</loc>'))
 const person=ld.author||ld.mainEntity
 assert.deepEqual(person.sameAs,[gh]);assert.equal(person.name,'Adept');assert.equal(person.alternateName,'adept132');assert.equal(person['@id'],base+'#adept')
 for(let lang of ['ru','en','x-default']) assert(src.includes('hreflang="'+lang+'"'))
}
console.log(mode,'5 files passed')
}
