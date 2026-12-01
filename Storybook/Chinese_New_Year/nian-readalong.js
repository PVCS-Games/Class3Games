(()=>{
const panel=document.getElementById('readerPanel'),counter=document.getElementById('counter'),reader=panel?.querySelector('.reader');
if(!panel||!counter||!reader||document.getElementById('nianSubtabs'))return;
const labels=['封面','年兽来了','老乞丐的办法','放鞭炮','年兽逃走了','过年'];
const paragraphs=[[["年的传说"]],[["每年，当月亮第12次变圆后没多久，“哇呀呀！”年兽就会从黑黑的海底跑到地上来。"],["村里的猪啊，牛啊，羊啊，统统被年兽吃掉了！"]],[["这一年，当村民打算逃命的时候，有个老乞丐敲着竹杖说：“我有办法！”"],["“在大门上贴红纸，挂红灯笼，保管年兽不敢来。”"]],[["“噼里啪啦……”","老乞丐还叫大家在外面放鞭炮。"]],[["“呜……什么东西呀？","好可怕，刺得眼睛好疼啊，震得耳朵也好疼啊，头都疼啦！","我不敢在这里待下去啦！”"]],[["后来，人们为了纪念打跑年兽的日子，就把那天叫作“过年”，并把放鞭炮和贴对联等习俗沿袭了下来。"]]];
const nianPinyin={
  "年的传说": [
    "nián",
    "de",
    "chuán",
    "shuō"
  ],
  "每年，当月亮第12次变圆后没多久，“哇呀呀！”年兽就会从黑黑的海底跑到地上来。": [
    "měi",
    "nián",
    "dāng",
    "yuè",
    "liang",
    "dì",
    "shí-èr",
    "cì",
    "biàn",
    "yuán",
    "hòu",
    "méi",
    "duō",
    "jiǔ",
    "wā",
    "yā",
    "yā",
    "nián",
    "shòu",
    "jiù",
    "huì",
    "cóng",
    "hēi",
    "hēi",
    "de",
    "hái",
    "dí",
    "pǎo",
    "dào",
    "dì",
    "shàng",
    "lái"
  ],
  "村里的猪啊，牛啊，羊啊，统统被年兽吃掉了！": [
    "cūn",
    "lǐ",
    "de",
    "zhū",
    "a",
    "niú",
    "a",
    "yáng",
    "a",
    "tóng",
    "tǒng",
    "bèi",
    "nián",
    "shòu",
    "chī",
    "diào",
    "le"
  ],
  "这一年，当村民打算逃命的时候，有个老乞丐敲着竹杖说：“我有办法！”": [
    "zhè",
    "yì",
    "nián",
    "dāng",
    "cūn",
    "mín",
    "dǎ",
    "suàn",
    "táo",
    "mìng",
    "de",
    "shí",
    "hou",
    "yǒu",
    "ge",
    "láo",
    "qǐ",
    "gài",
    "qiāo",
    "zhe",
    "zhú",
    "zhàng",
    "shuō",
    "wó",
    "yǒu",
    "bàn",
    "fǎ"
  ],
  "“在大门上贴红纸，挂红灯笼，保管年兽不敢来。”": [
    "zài",
    "dà",
    "mén",
    "shàng",
    "tiē",
    "hóng",
    "zhǐ",
    "guà",
    "hóng",
    "dēng",
    "long",
    "báo",
    "guǎn",
    "nián",
    "shòu",
    "bù",
    "gǎn",
    "lái"
  ],
  "“噼里啪啦……”": [
    "pī",
    "lǐ",
    "pā",
    "lā"
  ],
  "老乞丐还叫大家在外面放鞭炮。": [
    "láo",
    "qǐ",
    "gài",
    "hái",
    "jiào",
    "dà",
    "jiā",
    "zài",
    "wài",
    "miàn",
    "fàng",
    "biān",
    "pào"
  ],
  "“呜……什么东西呀？": [
    "wū",
    "shén",
    "me",
    "dōng",
    "xi",
    "ya"
  ],
  "好可怕，刺得眼睛好疼啊，震得耳朵也好疼啊，头都疼啦！": [
    "háo",
    "kě",
    "pà",
    "cì",
    "de",
    "yǎn",
    "jing",
    "hǎo",
    "téng",
    "a",
    "zhèn",
    "de",
    "ěr",
    "duo",
    "yé",
    "hǎo",
    "téng",
    "a",
    "tóu",
    "dōu",
    "téng",
    "la"
  ],
  "我不敢在这里待下去啦！”": [
    "wǒ",
    "bù",
    "gǎn",
    "zài",
    "zhè",
    "lǐ",
    "dāi",
    "xià",
    "qu",
    "la"
  ],
  "后来，人们为了纪念打跑年兽的日子，就把那天叫作“过年”，并把放鞭炮和贴对联等习俗沿袭了下来。": [
    "hòu",
    "lái",
    "rén",
    "men",
    "wèi",
    "le",
    "jì",
    "niàn",
    "dá",
    "pǎo",
    "nián",
    "shòu",
    "de",
    "rì",
    "zi",
    "jiù",
    "bǎ",
    "nà",
    "tiān",
    "jiào",
    "zuò",
    "guò",
    "nián",
    "bìng",
    "bǎ",
    "fàng",
    "biān",
    "pào",
    "hé",
    "tiē",
    "duì",
    "lián",
    "děng",
    "xí",
    "sú",
    "yán",
    "xí",
    "le",
    "xià",
    "lái"
  ]
};
function renderNianPinyin(line,sentence){
 const syllables=nianPinyin[sentence]||[];let i=0;
 for(const ch of sentence.match(/12|\p{Script=Han}|./gu)||[]){
  if(/^(?:12|\p{Script=Han})$/u.test(ch)){
   const ruby=document.createElement('ruby');ruby.append(document.createTextNode(ch));
   const rt=document.createElement('rt');rt.lang='zh-Latn';rt.textContent=(syllables[i++]||'').replace(/-/g,' ');ruby.append(rt);line.append(ruby);
  }else line.append(document.createTextNode(ch));
 }
}
const style=document.createElement('style');style.textContent=
'#nianSubtabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px;padding:0 0 10px;border-bottom:1px solid #dce7f2}'+
'#nianSubtabs[hidden],#nianBook[hidden],#nianBook .nian-image[hidden],#nianBook .nian-image-status[hidden]{display:none!important}'+
'#nianSubtabs button,#nianBook button{font:inherit;cursor:pointer;color:#245784;background:#fff;border:1px solid #a9c4dd;border-radius:9px;padding:9px 14px}'+
'#nianSubtabs button[aria-selected=true]{background:#205eac;color:#fff;border-color:#205eac}'+
'#nianBook{max-width:950px;margin:0 auto;text-align:center}#nianBook h2{font-family:KaiTi,STKaiti,serif;font-size:28px;color:#492c75;margin:8px 0 4px}'+
'#nianBook .nian-image{display:block;width:auto;max-width:100%;max-height:72vh;object-fit:contain;margin:12px auto;border-radius:8px}'+
'#nianBook .nian-controls{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px 0}'+
'#nianBook .nian-dots{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin:10px 0}#nianBook .nian-dots button{padding:7px 12px}#nianBook .nian-dots button[aria-current=page]{background:#5b3c8e;color:#fff}#nianBook button:disabled{opacity:.45;cursor:default}'+
'#nianBook .nian-reading{max-width:790px;text-align:left;margin:22px auto 18px;padding:20px clamp(14px,4vw,34px);border:1px solid #e4dfed;border-radius:14px;background:#fff;color:#252438}'+
'#nianBook .nian-reading-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid #ebe6f2;padding-bottom:14px;margin-bottom:17px}'+
'#nianBook .nian-reading-head h3{margin:0;color:#492c75;font:700 19px Arial,sans-serif}'+
'#nianBook .nian-audio-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#nianBook .nian-audio-tools button{font-size:14px;padding:8px 11px;min-height:40px}#nianBook .nian-audio-tools button[aria-pressed=true]{background:#654094;color:white;border-color:#654094}'+
'#nianBook .nian-paragraph{margin:0 0 19px;padding:0 0 16px;border-bottom:1px solid #eeeaf3}#nianBook .nian-paragraph:last-child{margin:0;padding:0;border:0}'+
'#nianBook .nian-sentence{display:grid;grid-template-columns:42px minmax(0,1fr);gap:12px;align-items:start;padding:7px 6px;border-radius:8px;transition:background .15s}'+
'#nianBook .nian-sentence-text{font-family:KaiTi,STKaiti,"Kaiti SC","Microsoft YaHei",serif;font-size:clamp(23px,3.2vw,30px);line-height:1.95;letter-spacing:.025em;overflow-wrap:anywhere}'+
'#nianBook .nian-paragraph .nian-sentence:first-child .nian-sentence-text{text-indent:2em}'+
'#nianBook button.nian-speaker{display:grid;place-items:center;width:42px;height:42px;padding:0;font-size:20px;margin-top:4px;border-color:#d8cce9;color:#492c75;background:#f7f3fc}'+
'#nianBook .nian-sentence.is-speaking{background:#f4effb}#nianBook .nian-sentence.is-speaking .nian-sentence-text{color:#492c75;text-decoration:underline;text-decoration-color:#9176bc;text-underline-offset:6px;text-decoration-thickness:2px}#nianBook .nian-sentence.is-speaking .nian-speaker{background:#654094;color:white}'+
'#nianBook .nian-audio-status,#nianBook .nian-image-status{font-size:13px;color:#67597b;margin:10px 0 0;min-height:1.3em}'+
'@media(max-width:600px){#nianBook .nian-reading{padding:14px 10px}#nianBook .nian-sentence{gap:8px;padding:5px 2px}#nianBook .nian-sentence-text{line-height:1.85;letter-spacing:0}#nianBook .nian-reading-head{padding-bottom:12px}#nianBook .nian-paragraph{margin-bottom:14px;padding-bottom:12px}}'+
'#nianBook .nian-note{font-size:13px;color:#68758a;margin:8px 0}#nianBook .nian-count{font-size:14px;color:#536b86}';
style.textContent+="#nianBook .nian-sentence-text ruby{display:inline-ruby;ruby-position:over;ruby-align:center;white-space:nowrap;vertical-align:baseline;min-width:1.08em;text-indent:0}#nianBook .nian-sentence-text rt{font:400 .43em/1.25 Arial,sans-serif;color:#587392;letter-spacing:0;text-align:center;text-indent:0}#nianBook .nian-sentence-text{line-height:2.4}body.hidePy #nianBook .nian-sentence-text{line-height:1.95}body.hidePy #nianBook .nian-sentence-text rt{display:none!important}#nianBook .nian-sentence.is-speaking rt{text-decoration:none;color:#587392}@media(max-width:600px){#nianBook .nian-sentence-text{line-height:2.3}body.hidePy #nianBook .nian-sentence-text{line-height:1.85}}";
document.head.append(style);
const tabs=document.createElement('div');tabs.id='nianSubtabs';tabs.hidden=true;tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Page 2 sub-tabs');
if(!reader.id)reader.id='nianOriginalReader';
tabs.innerHTML='<button type="button" id="nianOriginalTab" role="tab" aria-selected="true" aria-controls="'+reader.id+'">原文 Original</button><button type="button" id="nianStoryTab" role="tab" aria-selected="false" aria-controls="nianBook">📖 年的传说</button>';
panel.insertBefore(tabs,reader);
const book=document.createElement('div');book.id='nianBook';book.hidden=true;book.setAttribute('role','tabpanel');book.setAttribute('aria-labelledby','nianStoryTab');
book.innerHTML='<h2>年的传说</h2><div class="nian-count" aria-live="polite"></div><img class="nian-image" alt="" hidden><p class="nian-image-status" hidden>图片暂未上传 · Illustration not yet available.</p><div class="nian-controls"><button type="button" data-prev>← Previous</button><button type="button" data-next>Next →</button></div><div class="nian-dots" aria-label="Booklet pages"></div><section class="nian-reading" aria-label="Story reading"><div class="nian-reading-head"><h3>故事朗读 · Read Along</h3><div class="nian-audio-tools"><button type="button" data-nian-read aria-pressed="false">🔊 Read Page</button><button type="button" data-nian-slow aria-pressed="false">Slow 慢速</button><button type="button" data-nian-stop>■ Stop</button></div></div><div class="nian-text" lang="zh-CN"></div><p class="nian-audio-status" role="status" aria-live="polite"></p></section><p class="nian-note">The read-along text follows the original photos. Restored illustrations may contain different printed wording.</p>';
panel.append(book);
let page=0,open=false;
const original=tabs.querySelector('#nianOriginalTab'),story=tabs.querySelector('#nianStoryTab'),dots=book.querySelector('.nian-dots'),pic=book.querySelector('img'),imageStatus=book.querySelector('.nian-image-status'),prev=book.querySelector('[data-prev]'),next=book.querySelector('[data-next]');
const textBox=book.querySelector('.nian-text'),audioStatus=book.querySelector('.nian-audio-status'),readBtn=book.querySelector('[data-nian-read]'),slowBtn=book.querySelector('[data-nian-slow]'),stopBtn=book.querySelector('[data-nian-stop]');
let audioGeneration=0,activeUtterance=null,activeRow=null,slowReading=false;
function stopReading(clearStatus=true){audioGeneration++;if(activeUtterance)window.speechSynthesis?.cancel();activeUtterance=null;if(activeRow){activeRow.classList.remove('is-speaking');activeRow.querySelector('button').textContent='🔊';activeRow=null}readBtn.setAttribute('aria-pressed','false');if(clearStatus)audioStatus.textContent=''}
// Speech-only phonetic override: 同 (tóng) has the same initial and final as 统,
// and forces the first syllable of 统统 to the second tone in browser voices.
// The original Chinese sentence and displayed pinyin are never modified.
function nianSpeechText(zh){return zh.replace(/统统/g,'同统')}
function playRows(rows){stopReading();if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){audioStatus.textContent='Mandarin audio is unavailable in this browser.';return}window.speechSynthesis.cancel();const generation=audioGeneration;readBtn.setAttribute('aria-pressed','true');function play(i){if(generation!==audioGeneration)return;if(i>=rows.length){stopReading();return}const row=rows[i];activeRow=row;row.classList.add('is-speaking');row.querySelector('button').textContent='■';const utterance=new SpeechSynthesisUtterance(nianSpeechText(row.dataset.zh));activeUtterance=utterance;utterance.lang='zh-CN';const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>/^zh[-_]CN$/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang)&&!/HK/i.test(v.lang));if(voice)utterance.voice=voice;utterance.rate=slowReading?0.72:0.95;audioStatus.textContent=rows.length>1?'Reading sentence '+(i+1)+' of '+rows.length:'正在朗读 · Reading';utterance.onend=()=>{if(generation!==audioGeneration)return;row.classList.remove('is-speaking');row.querySelector('button').textContent='🔊';activeRow=null;activeUtterance=null;play(i+1)};utterance.onerror=()=>{if(generation!==audioGeneration)return;stopReading(false);audioStatus.textContent='Audio could not play. Check your device’s Mandarin speech settings.'};window.speechSynthesis.resume();window.speechSynthesis.speak(utterance)}play(0)}
function drawReading(){stopReading();textBox.replaceChildren();for(const paragraph of paragraphs[page]){const group=document.createElement('div');group.className='nian-paragraph';for(const sentence of paragraph){const row=document.createElement('div');row.className='nian-sentence';const button=document.createElement('button');button.type='button';button.className='nian-speaker';button.textContent='🔊';button.setAttribute('aria-label','Listen: '+sentence);button.title='Listen 听一听';const line=document.createElement('div');line.className='nian-sentence-text';row.dataset.zh=sentence;renderNianPinyin(line,sentence);button.onclick=()=>{if(activeRow===row)stopReading();else playRows([row])};row.append(button,line);group.append(row)}textBox.append(group)}}
function draw(){drawReading();pic.hidden=true;imageStatus.hidden=true;pic.onload=()=>{pic.hidden=false;imageStatus.hidden=true};pic.onerror=()=>{pic.hidden=true;imageStatus.hidden=false};pic.alt=labels[page];pic.src='./nian-'+(page+1)+'.webp';book.querySelector('.nian-count').textContent=labels[page]+' · '+(page+1)+' / '+labels.length;prev.disabled=page===0;next.disabled=page===labels.length-1;[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',i===page?'page':'false'))}
labels.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i===0?'封面':String(i);b.setAttribute('aria-label',label);b.onclick=()=>{page=i;draw()};dots.append(b)});
readBtn.onclick=()=>{if(activeUtterance)stopReading();else playRows([...textBox.querySelectorAll('.nian-sentence')])};slowBtn.onclick=()=>{slowReading=!slowReading;slowBtn.setAttribute('aria-pressed',String(slowReading));if(activeUtterance)stopReading()};stopBtn.onclick=()=>stopReading();
function toggle(on){if(!on)stopReading();open=on;original.setAttribute('aria-selected',String(!on));story.setAttribute('aria-selected',String(on));reader.hidden=on;reader.style.display=on?'none':'';book.hidden=!on;if(on){const whole=document.getElementById('readWholeBook');if(whole?.getAttribute('aria-pressed')==='true')whole.click();window.speechSynthesis?.cancel();draw()}}
function isPage2(){return /第\s*2\s*\/|Slide\s+2\s+of/i.test(counter.textContent)}
function sync(){const available=isPage2()&&!panel.classList.contains('hidden');tabs.hidden=!available;if(!available&&open)toggle(false)}
original.onclick=()=>toggle(false);story.onclick=()=>{if(isPage2())toggle(true)};prev.onclick=()=>{if(page>0){page--;draw()}};next.onclick=()=>{if(page<labels.length-1){page++;draw()}};
new MutationObserver(sync).observe(counter,{childList:true,characterData:true,subtree:true});new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['class']});
for(const id of ['readPage','readWholeBook'])document.getElementById(id)?.addEventListener('click',()=>{if(open)toggle(false)},true);
window.addEventListener('pagehide',()=>stopReading());sync();
})();