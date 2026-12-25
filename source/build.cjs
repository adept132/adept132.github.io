const fs=require('fs'), path=require('path')
const root=path.resolve(__dirname,'..'), live=process.argv[2]||'', out=path.join(root,live?'production':'site')
if(live&&(!/^https:\/\/[^?#]+\/$/.test(live)||new URL(live).origin!=='https://adept132.github.io'||new URL(live).href!==live))throw Error('Expected HTTPS GitHub Pages base with trailing slash')
const gh='https://github.com/adept132',repo=gh+'/Kadr-AI',product='https://adept132.github.io/Kadr-AI/'
const page=live?'':'index.html'
const write=(file,content)=>{const p=path.join(out,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,content)}
fs.cpSync(path.join(__dirname,'assets'),path.join(out,'assets'),{recursive:true})
const names=['','ru/','kadr/','ru/kadr/']
function make(ru,study,miss=false){
 const l=(en,rus)=>ru?rus:en,lang=l('en','ru'),loc=l('','ru/'),sub=study?'kadr/':'',dir=miss?'':loc+sub
 const up=miss&&live?live:'../'.repeat(dir.split('/').length-1),asset=up+'assets/',home=up+loc+page||'./'
 const k={
 name:l('Kadr AI','Кадр AI'),role:l('Product design and development','Проектирование и разработка'),version:'3.4.4',
 issue:l('The data is on one screen. The questions are on the next.','Данные на одном экране. Вопросы на другом.'),
 detail:l('Kadr AI groups the screenshots as you take them and sends them together, so you can keep reading.','Кадр AI собирает связанные снимки в один запрос, пока вы продолжаете читать.'),
 limit:l('A fixed delay from the first capture can cut a question in half. A long delay makes every complete task feel slow.','Таймер от первого снимка может прервать сбор на середине задания. Длинная пауза замедлит ответ даже для полного условия.'),
 result:l('Two screenshots, one request','Два снимка, один запрос'),
 alt:l('Kadr AI app icon','Значок приложения Кадр AI'),
 title:l('How Kadr AI groups screenshots','Как Кадр AI объединяет снимки'),
 link:up+loc+'kadr/'+page, demo:product+loc+'#demo'
 }
 const title=miss?'404 · Adept':study?k.title+' — Adept (@adept132)':l('Adept (@adept132) — Android and Windows developer','Adept (@adept132) — разработчик приложений для Android и Windows')
 const bio=l('I build tools for Android and Windows. With Kadr AI, you can ask about a problem without leaving your textbook.','Создаю инструменты для Android и Windows. В Кадр AI можно разобрать задачу, не покидая учебник.')
 const desc=study?k.detail:bio
 const person={'@type':'Person','@id':live+'#adept',name:'Adept',alternateName:'adept132',url:live,image:live+'assets/avatar-420.png',sameAs:[gh],jobTitle:l('Independent software developer','Независимый разработчик приложений')}
 const ld={'@context':'https://schema.org','@type':study?'Article':'ProfilePage',inLanguage:lang,url:live+dir,...study?{headline:k.title,author:person,about:{'@type':'SoftwareApplication',name:k.name,operatingSystem:'Android, Windows',softwareVersion:k.version,url:product+loc},description:desc}:{mainEntity:person}}
 let meta=!live||miss?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${live+dir}"><link rel="alternate" hreflang="ru" href="${live}ru/${sub}"><link rel="alternate" hreflang="en" href="${live+sub}"><link rel="alternate" hreflang="x-default" href="${live+sub}"><meta property="og:url" content="${live+dir}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${live}assets/social.png"><meta property="og:image:alt" content="Adept"><meta property="og:type" content="${study?'article':'website'}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld)}</script>`
 if(live&&!miss&&!dir){
  const checks={
   'google-site-verification':process.env.GOOGLE_VERIFICATION,
   'yandex-verification':process.env.YANDEX_VERIFICATION,
   'msvalidate.01':process.env.BING_VERIFICATION
  }
  for(const [name,value] of Object.entries(checks)){
   if(!value)continue
   if(!/^[a-zA-Z0-9_-]{15,120}$/.test(value))throw Error('Unexpected verification value')
   meta+='<meta name="'+name+'" content="'+value+'">'
  }
 }
 const about=l('About','Об авторе'),work=l('Work','Проекты'),read=l('Read the case study','Читать разбор')
 let header=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}">${meta}<link rel="icon" href="${asset}avatar.svg"><link rel="stylesheet" href="${asset}style.css"></head>
 <body><a class="skip" href="#main">${l('Skip to content','К содержанию')}</a><header><div class="wrap bar"><a class="brand" href="${home}"><img src="${asset}avatar.svg" width="42" height="42" alt="">adept132</a>
 <nav><a href="${home}#work">${work}</a><a href="${home}#about">${about}</a><a class="gh" href="${gh}">GitHub ↗</a><a class="lang" hreflang="${l('ru','en')}" href="${up+l('ru/','')+sub+page}" aria-label="${l('RU · Русский','EN · English')}">${l('RU','EN')}</a></nav></div></header><main id="main">`
 const footer=`</main><footer><div class="wrap"><span>Adept &nbsp; / &nbsp; @adept132</span><a href="${gh}">GitHub ↗</a></div></footer></body></html>`
 const icon=`<div class="app"><img width="40" height="40" src="${asset}kadr.svg" alt="${k.alt}"> ${k.name}</div>`
 const sample=`<div class="sample"><div class="sheet"><div class="sheethead">${l('Econometrics','Эконометрика')} <span>01</span></div>
 <div class="table"><span>r</span><span>sₓ</span><span>sᵧ</span><b>−0.75</b><b>4</b><b>12</b></div></div>
 <div class="sheet question"><div class="sheethead">${l('Linear regression','Линейная регрессия')} <span>02</span></div>
 <p>1. ${l('Find the slope b.','Найдите наклон b.')}</p><p>2. ${l('Calculate R².','Вычислите R².')}</p></div>
 <div class="answer"><img src="${asset}kadr.svg" width="34" height="34" alt=""><div><b>${k.name}</b><div>1. b = −2.25 &nbsp; &nbsp; 2. R² = 56.25%</div></div></div></div>`
 let body=`<div class="hero wrap"><div><h1><img src="${asset}wordmark.svg" width="359" height="122" alt="Adept"></h1><p>${bio}</p>
 <div class="destinations">
 <a class="button" href="${k.demo}"><img src="${asset}kadr.svg" width="28" height="28" alt="">${l('Kadr AI demo','Демо Кадра AI')} <span aria-hidden="true">↗</span></a>
 <a class="more" href="${k.link}">${l('Auto-grouping','Об автосборе')} <span aria-hidden="true">→</span></a>
 </div></div><img class="art" src="${asset}axis.svg" width="760" height="600" alt=""></div>
 <section class="paper" id="work"><div class="wrap split"><div>${icon}<h2>${k.result}</h2><p>${k.issue} ${k.detail}</p>
 <a class="read" href="${k.link}">${read} →</a></div><div>${sample}<small>${l('Illustration with a prepared answer.','Иллюстрация с подготовленным ответом.')}</small></div></div></section>
 <section id="about" class="wrap about"><h2>${about}</h2><div><p>${l('I’m Adept, an independent developer. I work on screen capture, on-device text recognition and search. In Kadr AI, these pieces help students work through questions using their own notes.','Я Adept, независимый разработчик. Работаю с захватом экрана, локальным распознаванием текста и поиском. В Кадр AI эти технологии помогают разбирать задания с опорой на собственные конспекты.')}</p><a class="read" href="${gh}">@adept132 ↗</a></div></section>`
 if(study){
 const states=[
 ['0',l('First capture','Первый снимок'),l('The first screenshot contains the data. Collection starts.','На первом снимке данные. Начинается сбор.')],
 ['5',l('Second capture','Второй снимок'),l('A related screenshot completes the task. The ten-second timer starts again.','Второй снимок дополняет условие. Десятисекундный отсчёт начинается заново.')],
 ['10',l('Still collecting','Сбор продолжается'),l('Only five seconds have passed since the last image. Both screenshots are held.','С последнего снимка прошло всего пять секунд. В серии пока два кадра.')],
 ['15',l('Sent together','Отправлены вместе'),l('Ten seconds of quiet. Both images leave in one request. The answer below is illustrative.','Десять секунд без новых снимков. Два кадра отправляются одним запросом. Ниже показан пример ответа.')]
 ]
 body=`<div class="wrap case"><a href="${home}#work">← ${work}</a><h1>${k.title}</h1><div class="meta">${icon}<span>v${k.version}</span><span>Android / Windows</span></div></div>
 <article class="paper"><div class="wrap split intro"><div><h2>${k.result}</h2><p>${k.issue} ${k.detail}</p><small>Adept · ${k.role}</small></div><div><h3>${l('When should the app send?','Когда пора отправлять?')}</h3><p>${k.limit}</p><p>${l('The timer restarts after each related screenshot. For a complete task, the usual pause is ten seconds.','Каждый связанный снимок перезапускает таймер. Для полного условия обычная пауза составляет десять секунд.')}</p></div></div>
 <div class="wrap simulation"><div><h3>${l('Step through a capture','Как собирается серия')}</h3><p>${l('Choose a time. This local example uses prepared data and makes no AI requests.','Выберите момент. В примере используются готовые данные без запросов к нейросети.')}</p>
 <div class="times" role="group" aria-label="${l('Seconds','Секунды')}">${states.map(([num],i)=>`<button aria-pressed="${i===0}" data-step="${i}">${num} ${l('s','с')}</button>`).join('')}</div>
 <div aria-live="polite">${states.map(([num,title,text],i)=>`<div class="state" ${i?'hidden':''}><strong>${title}</strong><p>${text}</p></div>`).join('')}</div></div>
 <div id="frames" data-step="0">${sample}</div></div>
 <div class="wrap prose"><h3>${l('Where the rule changes','Когда правило меняется')}</h3><p>${l('If the text looks cut off, the app can wait up to 45 seconds. A fifth capture closes the batch. Incomplete batches are skipped. A false alarm can delay a valid question.','Если текст выглядит обрезанным, приложение может ждать до 45 секунд. Пятый кадр завершает сбор. Неполная серия пропускается. При ложном срабатывании полный вопрос может задержаться.')}</p>
 <p>${l('To send early, press Ctrl + Alt + Enter on Windows or choose Solve now in the Android notification. This bypasses the task filter. Check the screenshots before sending them.','Для досрочной отправки нажмите Ctrl + Alt + Enter в Windows или «Решить сейчас» в уведомлении Android. Это обходит фильтр заданий. Проверьте содержимое снимков перед отправкой.')}</p>
 <h3>${l('How I checked it','Как это проверялось')}</h3><p>${l('The offline FlowTest checks that two captures five seconds apart stay together. At ten seconds, five seconds remain. At fifteen seconds, the window closes. These checks cover timing logic. They do not measure model accuracy or response time.','Офлайн-тест FlowTest проверяет объединение двух снимков с интервалом в пять секунд. На десятой секунде остаётся ещё пять, на пятнадцатой окно закрывается. Тест охватывает логику таймера. Точность и скорость ответа модели здесь не измерялись.')}</p>
 <p>${l('In the example, simple linear regression with an intercept gives','В примере для простой линейной регрессии со свободным членом')} b = r × sᵧ / sₓ = −0.75 × 12 / 4 = −2.25, R² = (−0.75)² = 56.25%.</p>
 <div class="links"><a class="button" href="${k.demo}">${l('Try the demo','Открыть демо')} <span>↗</span></a>
 <a class="read" href="${repo}/releases/latest">${l('Download Kadr AI','Скачать Кадр AI')}</a>
 <a class="read" href="${repo}">${l('Source code','Исходный код')} ↗</a></div></div></article><script src="${asset}steps.js"></script>`
 }
 if(miss)body=`<div class="case wrap"><h1>404</h1><a href="${home}">Adept — Home</a> &nbsp; <a href="${up}ru/${page}">На главную</a></div>`
 write(dir+(miss?'404':'index')+'.html',header+body+footer)
}
for(let ru of [false,true])for(let study of [false,true])make(ru,study)
make(false,false,true)
if(live){write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+live+'sitemap.xml\nSitemap: '+product+'sitemap.xml\n')
const key=process.env.INDEXNOW_KEY
if(key){
 if(!/^[a-f0-9]{32}$/.test(key))throw Error('Unexpected IndexNow format')
 write(key+'.txt',key)
}
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+names.map(n=>'<url><loc>'+live+n+'</loc></url>').join('')+'</urlset>')}
write('.nojekyll','')
