// Four Things. Your entries live in the docs table in Supabase, one row per day.
import {url,key} from './config.js';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const L=[['Number of Islands','number-of-islands','Graph traversal. When you find land, how do you avoid counting it twice?'],['Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Sliding window. When does the left edge move?'],['Coin Change','coin-change','Dynamic programming. What is the smallest version of this question?'],['Two Sum','two-sum','Hash map. What do you wish you had already seen?'],['Top K Frequent Elements','top-k-frequent-elements','Heap or buckets. Count first.'],['Course Schedule','course-schedule','Cycle detection in a directed graph.'],['Merge Intervals','merge-intervals','Sort first. By which end?'],['Binary Search','binary-search','Write the loop condition before the body.'],['Kth Largest Element in an Array','kth-largest-element-in-an-array','Keep a heap of size k.'],['Word Break','word-break','Dynamic programming over prefixes.'],['Clone Graph','clone-graph','Traversal with a map from old node to new.'],['Product of Array Except Self','product-of-array-except-self','Prefix and suffix products.'],['LRU Cache','lru-cache','Hash map and linked list together.'],['House Robber','house-robber','At each house: take it or skip it?']];
const P=[['Attention Is All You Need','1706.03762','Read the abstract and figures, then section 3 slowly.'],['Adam: A Method for Stochastic Optimization','1412.6980','Focus on Algorithm 1 and why bias correction exists.'],['Deep Residual Learning for Image Recognition','1512.03385','Focus on why deeper plain networks trained worse.'],['Layer Normalization','1607.06450','Compare what is averaged here with batch norm.'],['BERT','1810.04805','Focus on the masked language model objective.'],['Language Models are Few-Shot Learners','2005.14165','It is long. Read sections 1 and 2 only.'],['Training Compute-Optimal Large Language Models','2203.15556','Find how model size and data should grow together.'],['LoRA','2106.09685','Focus on section 4 and the low-rank update.'],['Retrieval-Augmented Generation','2005.11401','Trace one question from retriever to answer.'],['RoFormer: Rotary Position Embedding','2104.09864','Work the two-dimensional case by hand.'],['Chain-of-Thought Prompting','2201.11903','Look at when it helps, and when it does not.'],['ReAct','2210.03629','Follow one full thought, action, observation trace.'],['Training Language Models to Follow Instructions','2203.02155','Draw the three training steps from memory.'],['Direct Preference Optimization','2305.18290','Ask what it removes compared with RLHF.']];
const C=[['Scaled dot-product attention','Each output row should be a weighted average of V.','import numpy as np\n\ndef attention(Q, K, V):\n    d = K.shape[-1]\n    # TODO: scores = Q times K transposed, over sqrt(d)\n    # TODO: softmax over the last axis\n    # TODO: return weights @ V, weights\n    ...\n\nQ = K = V = np.random.randn(4, 8)\nout, w = attention(Q, K, V)\nassert out.shape == (4, 8)\nassert np.allclose(w.sum(-1), 1)'],
['Adam from scratch','Minimise a simple bowl and watch x approach 3.','import numpy as np\n\ndef adam_step(x, g, m, v, t, lr=.1, b1=.9, b2=.999):\n    # TODO: update m and v\n    # TODO: correct their bias\n    # TODO: return new x, m, v\n    ...\n\nx, m, v = 0.0, 0.0, 0.0\nfor t in range(1, 501):\n    x, m, v = adam_step(x, 2 * (x - 3), m, v, t)\nassert abs(x - 3) < .1'],
['A residual block','With zero weights, the block should return its input.','import numpy as np\n\ndef block(x, W1, W2):\n    # TODO: linear, ReLU, linear, then add x\n    ...\n\nx = np.random.randn(2, 8)\nZ = np.zeros((8, 8))\nassert np.allclose(block(x, Z, Z), x)'],
['Layer normalization','Every row should end with mean 0 and variance 1.','import numpy as np\n\ndef layer_norm(x, eps=1e-5):\n    # TODO: normalise each row by its own mean and variance\n    ...\n\ny = layer_norm(np.random.randn(4, 64) * 9 + 5)\nassert np.allclose(y.mean(-1), 0, atol=1e-6)\nassert np.allclose(y.var(-1), 1, atol=1e-3)'],
['Mask tokens for training','Hide about 15% of tokens and keep the answers.','import numpy as np\nMASK = 0\n\ndef mask_tokens(ids, p=.15):\n    # TODO: choose positions with probability p\n    # TODO: labels = original id where hidden, -100 elsewhere\n    # TODO: return masked ids, labels\n    ...\n\nids = np.random.randint(1, 1000, 10000)\nx, y = mask_tokens(ids)\nhid = y != -100\nassert (x[hid] == MASK).all() and (y[hid] == ids[hid]).all()\nassert .12 < hid.mean() < .18'],
['Top-k sampling','Only the k most likely tokens may ever be picked.','import numpy as np\n\ndef sample(logits, k=2, temp=1.0):\n    # TODO: divide by temp, keep the top k\n    # TODO: softmax, then draw one index\n    ...\n\nz = np.array([5., 1., 4., 0.])\nassert {int(sample(z)) for _ in range(200)} <= {0, 2}'],
['Size a model for a budget','Use C = 6ND and the rule of thumb D = 20N.','def best_size(flops):\n    # TODO: solve for N (parameters) and D (tokens)\n    ...\n\nN, D = best_size(1.2e23)\nassert abs(D / N - 20) < 1e-6\nassert abs(6 * N * D / 1.2e23 - 1) < 1e-6'],
['A LoRA layer','At the start, it must match the frozen layer exactly.','import numpy as np\n\nclass LoRA:\n    def __init__(self, W, r=4, alpha=8):\n        self.W, self.scale = W, alpha / r\n        # TODO: A is small random, B is zeros\n\n    def __call__(self, x):\n        # TODO: frozen output plus the scaled low-rank path\n        ...\n\nW = np.random.randn(16, 32)\nx = np.random.randn(2, 16)\nassert np.allclose(LoRA(W)(x), x @ W)'],
['Retrieve by similarity','Return the k closest document vectors, best first.','import numpy as np\n\ndef search(q, docs, k=2):\n    # TODO: cosine similarity, then the top k indices\n    ...\n\ndocs = np.array([[1., 0.], [0., 1.], [3., 1.]])\nassert list(search(np.array([1., 0.]), docs)) == [0, 2]'],
['Rotary embedding in 2D','Dot products should depend only on relative position.','import numpy as np\n\ndef rotate(x, pos, theta=.1):\n    # TODO: rotate the 2D vector x by pos * theta\n    ...\n\na, b = np.random.randn(2), np.random.randn(2)\nassert np.isclose(rotate(a, 3) @ rotate(b, 5),\n                  rotate(a, 10) @ rotate(b, 12))'],
['Vote across answers','Pull out each final answer and return the most common.','import re\nfrom collections import Counter\n\ndef vote(texts):\n    # TODO: take the last number in each text\n    # TODO: return the most common one, as a string\n    ...\n\nassert vote(["2+3 so 5", "I get 6", "answer: 5"]) == "5"'],
['A tiny agent loop','Run tools until the model gives a final answer.','def run(model, tools, question, limit=5):\n    history = [question]\n    # TODO: call model(history), which returns (action, value)\n    # TODO: "final" returns value, else run the tool, add result\n    ...\n\ndef fake(h):\n    return ("final", h[-1]) if len(h) > 1 else ("double", 21)\n\nassert run(fake, {"double": lambda x: x * 2}, "21 x 2?") == 42'],
['Reward model loss','Loss is small when the chosen answer scores higher.','import numpy as np\n\ndef reward_loss(chosen, rejected):\n    # TODO: mean of -log(sigmoid(chosen - rejected))\n    ...\n\nassert np.isclose(reward_loss(np.zeros(1), np.zeros(1)), np.log(2))\nassert reward_loss(np.array([5.]), np.array([0.])) < .01'],
['The DPO loss','Compare the policy with a frozen reference.','import numpy as np\n\ndef dpo(pc, pr, rc, rr, beta=.1):\n    # p = policy, r = reference; c = chosen, r = rejected\n    # TODO: margin = (pc - pr) - (rc - rr)\n    # TODO: return -log(sigmoid(beta * margin))\n    ...\n\nassert np.isclose(dpo(-1, -2, -1, -2), np.log(2))\nassert dpo(-1, -9, -1, -2) < np.log(2)']];
const Q={leet:L,paper:P,code:C},K=['leet','paper','code','book'],NAME={leet:'Problems',paper:'Papers',code:'Code',book:'Book'},ONE={leet:'Coding problem',paper:'Paper',code:'Code exercise',book:'Book'},HASH={leet:'problem',paper:'paper',code:'exercise',book:'book'},SHORT={leet:'Problem',paper:'Paper',code:'Code',book:'Book'};
const PT={leet:20,paper:30,code:30,book:0},RANK=[[1,'Token'],[3,'Embedding'],[5,'Attention Head'],[8,'Encoder'],[12,'Transformer'],[17,'Fine-Tuned'],[23,'Reasoner'],[30,'Frontier Model']],SAVE=100;
const cells=(f)=>Array.from({length:16},(_,i)=>f(i%4,i>>2)).join('');
const IC={
leet:'<svg viewBox="0 0 32 32">'+cells((x,y)=>'<rect x="'+(2+x*7.200)+'" y="'+(2+y*7.200)+'" width="6.200" height="6.200" rx="1.600" fill="'+('1100100000110111'[y*4+x]==='1'?'#6fd68f':'#2b4fc4')+'"/>')+'</svg>',
paper:'<svg viewBox="0 0 32 32">'+cells((x,y)=>'<circle cx="'+(5+x*7.300)+'" cy="'+(5+y*7.300)+'" r="'+[3.3,2.2,1.4,1][Math.abs(x-y)]+'" fill="#f0835c"/>')+'</svg>',
code:'<svg viewBox="0 0 32 32" fill="none" stroke="#f5f5f5" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"><path d="M10 9l-7 7 7 7M22 9l7 7-7 7M18.500 5l-5 22"/></svg>',
book:'<svg viewBox="0 0 32 32"><path d="M15 8C11 5 6 5 2 6.500v19C6 24 11 24 15 27z" fill="#f0b44c"/><path d="M17 8c4-3 9-3 13-1.500v19C26 24 21 24 17 27z" fill="#c9862a"/></svg>',
fire:'<svg viewBox="0 0 32 32"><path d="M17 2c1 6 9 9 9 18a10 10 0 0 1-20 0c0-5 3-7 4-11 2 1 3 3 3 5 3-3 5-7 4-12z" fill="#f2793a"/><path d="M16 17c1 3 5 4 5 8a5 5 0 0 1-10 0c0-3 4-4 5-8z" fill="#ffd166"/></svg>'};
const st=(p)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
Object.assign(IC,{charts:st('<path d="M5 20v-7M12 20V4M19 20v-11"/>'),rewards:st('<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>'),sync:st('<path d="M4 11a8 8 0 0 1 14-4.500L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.500L4 15M4 20v-5h5"/>'),f:st('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9 2h6"/>'),d:st('<path d="M3 9c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0"/>'),n:st('<path d="M5 12l4.500 4.500L19 7"/>')});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),now=()=>iso(new Date()),at=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)},plus=(k,n)=>{const d=at(k);d.setDate(d.getDate()+n);return iso(d)},gap=(a,b)=>Math.round((at(b)-at(a))/864e5);
const fmt=(k,o)=>at(k).toLocaleDateString([],o||{weekday:'short',day:'numeric',month:'short'}),S=(n,w)=>n.toLocaleString()+' '+w+(n===1?'':'s'),time=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const blank=()=>({title:'',author:'',page:0,total:0,pace:10,by:''});
let days={},book=blank(),shelf={books:[]},rew={list:[],claimed:[],saved:[]},ext={lc:null,nc:null,days:{},at:0},ready=false,shown='',timer=null,peek=false,sb=null,uid='',sel=now(),range=30,naming=false,finding=null,cur='',syncing=false,say0;const dirty={},busy={};
const DOC={book:()=>book,shelf:()=>shelf,rew:()=>rew,ext:()=>ext};
const fix=d=>({...d,done:{...d?.done},idx:{...d?.idx},more:{...d?.more},log:[...(d?.log||[])],mins:+d?.mins||0,pages:+d?.pages||0,note:d?.note||'',idea:d?.idea||'',tom:d?.tom||''}),NONE=fix({});
const fixR=d=>({list:[...(d?.list||[])],claimed:[...(d?.claimed||[])],saved:[...(d?.saved||[])]}),fixE=d=>({lc:d?.lc?{...d.lc}:null,nc:d?.nc?{...d.nc}:null,at:+d?.at||0,days:Object.fromEntries(Object.entries(d?.days||{}).map(([k,v])=>[k,{s:+v.s||0,a:[...(v.a||[])],n:[...(v.n||[])]}]))});
const day=(k=now())=>days[k]||(days[k]=fix({})),see=k=>days[k]||NONE,solved=k=>{const e=ext.days[k];if(!e)return[];const o=[],low=new Set();for(const x of[...e.a,...e.n.map(n=>ALIAS[n.toLowerCase()]||n)])if(!low.has(x.toLowerCase())){low.add(x.toLowerCase());o.push(x)}return o};
// NeetCode renames some LeetCode problems. Mapping them back stops one problem counting twice in a day.
const ALIAS={'duplicate integer':'Contains Duplicate','is anagram':'Valid Anagram','two integer sum':'Two Sum','anagram groups':'Group Anagrams','top k elements in list':'Top K Frequent Elements','products of array discluding self':'Product of Array Except Self','longest substring without duplicates':'Longest Substring Without Repeating Characters','buy and sell crypto':'Best Time to Buy and Sell Stock','binary tree diameter':'Diameter of Binary Tree','depth of binary tree':'Maximum Depth of Binary Tree','invert a binary tree':'Invert Binary Tree','same binary tree':'Same Tree','eating bananas':'Koko Eating Bananas','count number of islands':'Number of Islands','time based key value store':'Time Based Key-Value Store'};
function cnt(k,s){const d=see(k);if(s==='lc')return ext.days[k]?.s||0;if(!s)return K.reduce((a,x)=>a+cnt(k,x),0);const n=(d.done[s]?1:0)+(d.more[s]?.length||0);return s==='leet'?Math.max(n,solved(k).length||(ext.days[k]?.s?1:0)):n}
const drifts=d=>d.log.filter(e=>e.k==='d'||e.x==='Drifted, then came back');
const names=(k,s)=>{const d=see(k);if(s==='book')return d.done.book?[(d.bk||'Reading')+(d.pages?', '+S(d.pages,'page'):'')]:[];const m=[...(d.more[s]||[]),...(d.done[s]?[d.idx[s]]:[])].map(i=>Q[s][i]?.[0]||ONE[s]);return s==='leet'?[...new Set([...m,...solved(k)])]:m};
const every=()=>[...new Set([...Object.keys(days),...Object.keys(ext.days)])].filter(k=>k<=now()).sort();
const earned=k=>{const d=see(k);return K.reduce((a,s)=>a+cnt(k,s)*PT[s],0)+Math.min(50,d.pages)+Math.min(240,d.mins)+(K.every(s=>cnt(k,s))?50:0)};
const xp=()=>{const u=Object.keys(days).sort()[0];return u?every().filter(k=>k>=u).reduce((a,k)=>a+earned(k),0):0},spent=()=>rew.claimed.reduce((a,c)=>a+c.cost,0)+rew.saved.length*SAVE,bal=()=>Math.max(0,xp()-spent());
const need=l=>75*l*(l-1),level=x=>{let l=1;while(x>=need(l+1))l++;return l},rank=l=>RANK.filter(r=>r[0]<=l).pop()[1];
function say(t,hold){clearTimeout(say0);$('msg').textContent=t;if(t&&!hold)say0=setTimeout(()=>$('msg').textContent='',5000)}
function save(id){
  if(!ready)return;dirty[id]=1;
  if(busy[id])return;busy[id]=1;delete dirty[id];
  sb.from('docs').upsert({user_id:uid,id,data:JSON.parse(JSON.stringify(DOC[id]?DOC[id]():days[id.slice(4)])),updated_at:new Date().toISOString()}).then(({error})=>{if(error)throw error;if($('msg').textContent.startsWith('Not saved'))say('Saved.')}).catch(()=>{dirty[id]=1;say('Not saved. Check your connection, then make any change to try again.',1);return 1}).then(bad=>{delete busy[id];if(dirty[id]&&!bad)save(id)});
}
const saveDay=(k=now())=>save('day-'+k);
function gain(fn){const a=xp(),all=K.every(s=>cnt(now(),s));fn();const b=xp();render();if(b<=a)return;const l=level(b),full=!all&&K.every(s=>cnt(now(),s));say(l>level(a)?'Level '+l+': '+rank(l)+'. +'+(b-a)+' points':full?'All four done. +'+(b-a)+' points':'+'+(b-a)+' points');if(full||l>level(a))burst()}
function burst(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#1f5a36','#2f8f50','#4fc472','#a4f2b7','#5f86f7','#f0b44c'];for(let i=0;i<70;i++){const b=document.createElement('i');b.className='bit';b.style.background=c[i%6];b.style.left='50%';b.style.top='38%';document.body.append(b);const a=Math.random()*6.28,r=140+Math.random()*340;b.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+Math.sin(a)*r*.7+'px) rotate('+Math.random()*300+'deg)',opacity:1,offset:.55},{transform:'translate('+Math.cos(a)*r*1.1+'px,'+(Math.sin(a)*r*.7+240)+'px) rotate(500deg)',opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>b.remove()}}
function pick(s,after){
  const k0=now(),t=see(k0);if(after===undefined&&t.idx[s]!==undefined)return t.idx[s];
  const used=[];for(const k in days){if(k>k0)continue;used.push(...(days[k].more[s]||[]));if(k<k0&&days[k].done[s])used.push(days[k].idx[s])}
  const n=Q[s].length,from=after===undefined?0:after+1;
  for(let i=0;i<n;i++){const j=(from+i)%n;if(!used.includes(j)&&j!==after)return j}
  return after===undefined?used.length%n:(after+1)%n;
}
const put=(id,v)=>{const e=$(id);if(document.activeElement!==e){e.value=v??'';e.dataset.k=now()}};
function runs(s=''){
  const ks=every();let best=0,r=0,k=now(),c=0;const on=x=>cnt(x,s)>0,held=x=>!s&&rew.saved.includes(x);
  if(ks.length)for(let x=ks[0];x<=k;x=plus(x,1)){if(on(x))best=Math.max(best,++r);else if(!held(x)&&x!==k)r=0}
  if(!on(k))k=plus(k,-1);while(on(k)||held(k)){if(on(k))c++;k=plus(k,-1)}
  return{cur:c,best};
}
function lost(){const y=plus(now(),-1);if(cnt(y)||rew.saved.includes(y))return 0;let k=plus(y,-1),c=0;while(cnt(k)||rew.saved.includes(k)){if(cnt(k))c++;k=plus(k,-1)}return c}
function plan(){
  const t=see(now()),start=Math.min(book.page,t.from??book.page),left=Math.max(0,book.total-start);
  const n=book.by&&book.by>=now()?Math.max(1,Math.ceil(left/(gap(now(),book.by)+1))):Math.max(1,book.pace||10);
  return{left:Math.max(0,book.total-book.page),n,goal:Math.min(book.total,start+n),end:plus(now(),Math.max(0,Math.ceil(left/n)-1))};
}
const next=()=>K.find(s=>!cnt(now(),s)),top_=s=>s==='book'?(book.title||'Pick your book'):Q[s][pick(s)][0];
const VIEWS=['streak','charts','rewards','sync'],task=()=>K.find(s=>HASH[s]===cur);
function route(){const h=location.hash.slice(1);cur=VIEWS.includes(h)||K.some(s=>HASH[s]===h)?h:HASH[next()||'leet'];render();$('scroll').scrollTop=0}
function render(){
  const k=now(),t=see(k),r=runs(),n=next(),me=task();shown=k;
  for(const v of VIEWS)$('v-'+v).hidden=cur!==v;$('v-task').hidden=!me;$('say').hidden=!me;for(const s of K)$('a-'+s).hidden=s!==me;
  $('date').textContent=new Date().toLocaleDateString([],{weekday:'long',day:'numeric',month:'long'});
  $('its').innerHTML=K.map(s=>{const c=cnt(k,s);return'<a class="it'+(c?' done':'')+'" href="#'+HASH[s]+'"'+(s===me?' aria-current="page"':'')+'>'+IC[s]+'<span><b>'+esc(top_(s))+'</b><small>'+SHORT[s]+'</small></span><span class="badge'+(c?' ok">✓ '+(c>1?c:'Done'):s===n?' nx">Next':'">')+'</span></a>'}).join('');
  $('nav').innerHTML=[['streak','fire','Streak',r.cur?S(r.cur,'day'):''],['charts','charts','Charts',''],['rewards','rewards','Rewards',bal().toLocaleString()],['sync','sync','Connect',ext.lc||ext.nc?'On':'']].map(([h,i,l,x])=>'<a class="it" href="#'+h+'"'+(cur===h?' aria-current="page"':'')+'>'+IC[i]+'<b>'+l+'</b><span>'+x+'</span></a>').join('');
  $('crumb').textContent=me?ONE[me]+' / '+(ready?top_(me):''):{streak:'Streak',charts:'Charts',rewards:'Rewards',sync:'Connect'}[cur]||'';
  for(const s in Q){const x=Q[s][pick(s)];$(s+'T').textContent=ready?x[0]:'Loading your day';$(s+'D').textContent=s==='code'?x[1]:x[2];$(s+'S').hidden=!!t.done[s];$(s+'M').hidden=!t.done[s]}
  for(const s of K){const b=$(s+'B');b.setAttribute('aria-pressed',!!t.done[s]);b.textContent=t.done[s]?'Done, undo':PT[s]?'Mark done, +'+PT[s]:'Mark done'}
  document.querySelectorAll('.nxt').forEach(e=>{e.hidden=!me||!cnt(k,me)||!n;if(n){e.href='#'+HASH[n];e.textContent='Next: '+SHORT[n].toLowerCase()}});
  const sv=solved(k);$('leetX').hidden=!ext.days[k];$('leetX').textContent=sv.length?'Synced today: '+sv.join(', '):'LeetCode shows '+S(ext.days[k]?.s||0,'submission')+' today, so this counts as done.';
  $('leetL').href='https://leetcode.com/problems/'+L[pick('leet')][1]+'/';$('paperL').href='https://arxiv.org/abs/'+P[pick('paper')][1];$('codeP').textContent=C[pick('code')][2];
  put('note',t.note);put('idea',t.idea);put('tom',t.tom);
  const has=!!book.title,p=plan();
  $('find').hidden=has&&!naming;$('bk').hidden=!has||naming;$('findX').hidden=!has;$('findT').textContent=has?'What are you reading next?':'What are you reading?';
  $('bookT').textContent=book.title;$('bookA').textContent=book.author||'';$('bookA').hidden=!book.author;$('bookI').style.width=(book.total?Math.min(100,book.page/book.total*100):0)+'%';
  $('bookD').textContent=!book.total?'Add the page count to get a daily page goal.':!p.left?'Finished. Pick the next one.':(book.page>=p.goal&&t.from!==undefined?'Today\'s pages are done. ':'Read to page '+p.goal+' today. ')+S(p.left,'page')+' left, finishing '+fmt(p.end,{day:'numeric',month:'long',year:p.end.slice(0,4)===k.slice(0,4)?undefined:'numeric'})+'.';
  put('page',book.page);put('total',book.total||'');put('pace',p.n);put('by',book.by);
  $('shelf').textContent=shelf.books.length?'Shelf: '+shelf.books.map(b=>b.title+(b.total&&b.page>=b.total?' (finished)':' (stopped at page '+b.page+')')).join(', '):'';
  const y=Object.keys(days).filter(d=>d<k&&days[d].tom).sort().pop();
  $('logs').innerHTML=(y?'<li><span class="ic">'+IC.rewards+'</span><span>'+esc(days[y].tom)+'<small>You told yourself, '+esc(fmt(y))+'</small></span></li>':'')+(t.log.length?t.log.map((e,i)=>'<li><span class="ic">'+(IC[e.k==='p'?'book':e.k]||IC.n)+'</span><span>'+esc(e.x)+'<small>'+esc(time(e.t))+'</small></span><button data-i="'+i+'" aria-label="Delete this entry">Delete</button></li>').join(''):y?'':'<li style="display:block" class="mid">Nothing logged yet. Lock in for ten minutes and it starts itself.</li>');
  const x=xp(),l=level(x),a=need(l),b=need(l+1),pc=(x-a)/(b-a)*100;
  $('lv').innerHTML='<p><span><b>Level '+l+'</b> '+rank(l)+'</span><span>'+(b-x)+' to go</span></p><div class="bar"><i style="width:'+pc+'%"></i></div>';
  if(cur==='streak')drawStreak(r);if(cur==='charts')drawCharts();if(cur==='rewards')drawRewards(x,l,b,pc);if(cur==='sync')drawSync();
}
function drawStreak(r){
  const t=cnt(now()),g=[3,7,14,30,50,100,200,365,500,1000].find(x=>x>r.cur),was=lost();
  $('stk').textContent=r.cur?r.cur+' day streak':'Start day one';$('stk2').textContent=!t?'Finish one thing today to make it '+(r.cur+1)+'.':g?S(g-r.cur,'more day')+' to reach '+g+'.':'';
  $('svr').hidden=!was;$('svb').textContent='Save my '+was+' day streak, '+SAVE+' points';$('svb').disabled=bal()<SAVE;
  $('miles').innerHTML=[3,7,14,30,50,100,365].map((m,i)=>'<div class="tile'+(r.best>=m?'':' off')+'" style="rotate:'+[-6,4,-3,6,-5,3,-4][i]+'deg">'+IC.fire+m+' days</div>').join('');drawCal(r);
}
function drawCal(all){
  const k0=now(),v=$('view').value,years=[...new Set([k0,...every()].map(k=>k.slice(0,4)))].sort().reverse(),per=$('per').value||'y';
  $('per').innerHTML='<option value="y">Past year</option>'+years.map(y=>'<option>'+esc(y)+'</option>').join('');$('per').value=per;
  const a=per==='y'?plus(k0,-364):per+'-01-01',b=per==='y'?k0:per+'-12-31'<k0?per+'-12-31':k0,r=v?runs(v):all;
  let h='',m='',sum=0,act=0;
  for(let k=a;k<=b;k=plus(k,1)){const c=cnt(k,v);sum+=c;act+=c>0;const mo=k.slice(0,7);if(mo!==m){if(m)h+='</div>'+lab(m)+'</div>';h+='<div class="mo"><div>';m=mo;h+=cell(k,c,at(k).getDay()+1)}else h+=cell(k,c)}
  $('cal').innerHTML=h+'</div>'+lab(m)+'</div>';$('calS').scrollLeft=9999;
  $('sN').textContent=sum.toLocaleString();$('sL').textContent=(v==='lc'?'LeetCode submissions ':(v?{leet:'problems',paper:'papers',code:'exercises',book:'reading days'}[v]:sum===1?'thing':'things')+' finished ')+(per==='y'?'in the past year':'in '+per);
  $('sA').textContent=act;$('sC').textContent=r.cur;$('sM').textContent=r.best;info();
}
const lab=m=>at(m+'-01').toLocaleDateString([],{month:'short'}),cell=(k,c,row)=>{const cl=(k===sel?'sel ':'')+(rew.saved.includes(k)?'sv':'');return'<i data-k="'+k+'" data-l="'+Math.min(4,c)+'"'+(cl?' class="'+cl+'"':'')+(row?' style="grid-row-start:'+row+'"':'')+'></i>'};
function info(){
  const d=see(sel),li=K.flatMap(s=>names(sel,s).map(x=>ONE[s]+': '+x)).concat(d.note?['Claim: '+d.note]:[],d.idea?['Approach: '+d.idea]:[],d.log.filter(e=>!e.k||e.k==='n').map(e=>time(e.t)+' '+e.x)),e=ext.days[sel]?.s;
  $('info').innerHTML='<b>'+esc(fmt(sel,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'</b><br>'+S(cnt(sel),'thing')+' finished, '+S(d.mins,'focused minute')+', '+S(d.pages,'page')+', '+S(drifts(d).length,'drift')+(e?', '+S(e,'LeetCode submission'):'')+(rew.saved.includes(sel)?', streak saved':'')+(li.length?'<ul>'+li.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'');
}
function setSel(k){sel=k;document.querySelectorAll('#cal .sel').forEach(e=>e.classList.remove('sel'));const c=document.querySelector('#cal [data-k="'+k+'"]');if(c){c.classList.add('sel');const s=$('calS'),x=c.getBoundingClientRect(),b=s.getBoundingClientRect();if(x.left<b.left+20)s.scrollLeft-=80;if(x.right>b.right-20)s.scrollLeft+=80}info()}
const nice=m=>[2,4,10,20,30,60,90,120,180,240,360,480,600,960,1440].find(x=>x>=m)||Math.ceil(m/1000)*1000;
function cols(id,b,w,labs){
  const m=nice(Math.max(...b.map(x=>x.v)));
  $(id).innerHTML='<div class="plot" role="img" aria-label="'+esc(b.filter(x=>x.v).map(x=>x.n+': '+S(x.v,w)).join('; ')||'No data yet')+'">'+[1,.5,0].map(f=>'<u style="bottom:'+f*100+'%"><span>'+m*f+'</span></u>').join('')+b.map(x=>'<s data-a="'+esc(S(x.v,w))+'" data-b="'+esc(x.n)+'"><i style="height:'+x.v/m*100+'%"></i></s>').join('')+'</div><div class="x">'+labs.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>';
}
function drawCharts(){
  const k0=now(),ks=[],step=range===90?7:1;for(let i=range===90?90:range-1;i>=0;i--)ks.push(plus(k0,-i));
  const sum=f=>ks.reduce((a,k)=>a+f(k),0),bk=f=>{const o=[];for(let i=0;i<ks.length;i+=step){const g=ks.slice(i,i+step);o.push({v:g.reduce((a,k)=>a+f(k),0),n:(step>1?'Week of ':'')+fmt(g[0])})}return o};
  const ends=[fmt(ks[0],{day:'numeric',month:'short'}),fmt(ks[ks.length>>1],{day:'numeric',month:'short'}),step>1?'This week':'Today'],by=step>1?' by week':' by day';
  const m=sum(k=>see(k).mins),p=sum(k=>see(k).pages),hr=Array(24).fill(0);for(const k of ks)for(const e of drifts(see(k)))hr[new Date(e.t).getHours()]++;
  const dn=hr.reduce((a,b)=>a+b,0),H=h=>new Date(2026,0,1,h).toLocaleTimeString([],{hour:'numeric'}),pk=hr.indexOf(Math.max(...hr));
  document.querySelectorAll('#rng button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===range));
  $('c1s').textContent=m?S(m,'minute')+','+by:'Your first lock-in shows up here.';cols('c1',bk(k=>see(k).mins),'minute',ends);
  $('c2s').textContent=p?S(p,'page')+','+by:'Update the page you\'re on and it shows up here.';cols('c2',bk(k=>see(k).pages),'page',ends);
  $('c3s').textContent=dn>=5?S(dn,'drift')+', most often around '+H(pk)+'.':dn?S(dn,'drift')+' so far. Five or more start to show a pattern.':'Press "I drifted" while locked in to find your weak hours.';cols('c3',hr.map((v,h)=>({v,n:H(h)+' to '+H((h+1)%24)})),'drift',[H(0),H(12),H(23)]);
  const q=K.map(s=>[s,sum(k=>cnt(k,s))]),mx=Math.max(1,...q.map(x=>x[1]));$('c4s').textContent='Last '+range+' days';
  $('c4').innerHTML=q.map(([s,v])=>'<div class="h">'+(s==='book'?'Reading days':s==='code'?'Exercises':NAME[s])+'<div><i style="width:'+v/mx*100+'%"></i></div><span>'+v+'</span></div>').join('');
  $('tb').innerHTML=Array.from({length:14},(_,i)=>plus(k0,-i)).map(k=>{const d=see(k);return'<tr><td>'+esc(fmt(k))+'</td>'+[cnt(k),d.mins,d.pages,drifts(d).length].map(v=>'<td'+(v?'':' style="color:var(--dim)"')+'>'+v+'</td>').join('')+'</tr>'}).join('');
}
const IDEAS=[['Guilt-free gaming hour',200],['Movie night',400],['Dinner out',800],['Something from my wishlist',2500]];
function drawRewards(x,l,b,pc){
  const m=bal(),nr=RANK.find(r=>r[0]>l);$('rkI').innerHTML=IC.rewards;$('rk').textContent='Level '+l;$('rkT').textContent=rank(l);$('rkB').style.width=pc+'%';$('rkN').textContent=S(b-x,'point')+' to level '+(l+1)+(nr?'. '+nr[1]+' unlocks at level '+nr[0]+'.':'.');
  $('bal').textContent=m.toLocaleString();
  $('rl').innerHTML=rew.list.map((w,i)=>'<div class="rw"><div><b>'+esc(w.name)+'</b><div class="bar"><i style="width:'+Math.min(100,m/w.cost*100)+'%"></i></div></div><button data-c="'+i+'"'+(m>=w.cost?' class="main"':' disabled')+'>'+(m>=w.cost?'Claim for '+w.cost.toLocaleString():(w.cost-m).toLocaleString()+' to go')+'</button><button data-r="'+i+'" aria-label="Remove '+esc(w.name)+'">Remove</button></div>').join('');
  $('rh').hidden=rew.list.length>0;$('rh').textContent='Pick things you\'d enjoy anyway, then earn them. Here are a few to start with.';
  $('ideas').innerHTML=rew.list.length>2?'':IDEAS.map((w,i)=>rew.list.some(x=>x.name===w[0])?'':'<button type="button" data-i="'+i+'">'+w[0]+', '+w[1].toLocaleString()+'</button>').join('');
  $('earn').innerHTML=[['Coding problem',PT.leet],['Paper',PT.paper],['Code exercise',PT.code],['Focused minute',1],['Page read',1],['All four in a day',50]].map(([a,b])=>'<p><span class="mid">'+a+'</span><b>+'+b+'</b></p>').join('');
  $('hist').innerHTML=rew.claimed.length?'<h2 style="margin-bottom:10px">Claimed</h2>'+rew.claimed.slice().reverse().map(c=>'<p class="mid">'+esc(c.name)+', '+esc(fmt(iso(new Date(c.t)),{day:'numeric',month:'long'}))+'</p>').join(''):'';
}
function drawSync(){
  put('lcu',ext.lc?.user||'');put('ncr',ext.nc?.repo||'');$('syB').textContent=syncing?'Syncing':'Save and sync';$('syB').disabled=syncing||!ready;
  const ks=Object.keys(ext.days),a=[];if(ext.lc)a.push(['LeetCode',ext.lc.ok?(ext.lc.total||0).toLocaleString():'0','problems solved in total',ext.lc]);if(ext.nc)a.push(['NeetCode',(ext.nc.total||new Set(ks.flatMap(k=>ext.days[k].n)).size).toLocaleString(),'problems found in your repo',ext.nc]);
  $('syS').innerHTML=a.map(([n,v,w,o])=>'<div class="card"><h3>'+n+'</h3><p class="pts" style="font-size:38px;margin:14px 0 4px">'+v+'</p><p class="mid sm">'+w+'</p><p class="mid sm">'+(o.ok?'Synced '+esc(fmt(iso(new Date(o.ok))))+', '+esc(time(o.ok)):'Not synced yet')+'</p></div>').join('');
}
function log(x,k=now(),kind='n'){day(k).log.push({t:Date.now(),x,k:kind})}
function keep(){try{timer?localStorage.setItem('four-timer',JSON.stringify(timer)):localStorage.removeItem('four-timer')}catch{}}
function finish(full){const m=full?timer.m:Math.floor((Date.now()-timer.s)/6e4),k=timer.k,x=timer.x;timer=null;peek=false;keep();gain(()=>{if(m>0){day(k).mins+=m;log('Focused for '+m+' min on '+x,k,'f');saveDay(k)}});tick();if(!m)say('Stopped before a full minute, so nothing was logged.');if(full&&document.hidden&&window.Notification?.permission==='granted')new Notification('Time is up',{body:m+' minutes done on '+x+'.',icon:'icon-192.png'})}
function tick(){
  if(ready&&timer&&Date.now()>=timer.s+timer.m*6e4)return finish(true);
  const s=timer?Math.max(0,Math.ceil((timer.s+timer.m*6e4-Date.now())/1e3)):0,c=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  $('lock').hidden=!timer||peek||!ready;$('clock').textContent=c;$('mini').textContent=c;$('mini').hidden=!timer;$('mins').hidden=!!timer;$('go').textContent=timer?'Back to timer':'Lock in';if(timer)$('lkT').textContent=timer.x;
  document.title=timer?c+' left':'Four Things';
  if(ready&&shown!==now()){if(sel===shown)sel=now();render()}
}
$('go').onclick=()=>{if(timer)peek=false;else{const s=task()||next();if(window.Notification?.permission==='default')Notification.requestPermission();timer={s:Date.now(),m:+$('mins').value,k:now(),x:s?top_(s):'extra work'};peek=false;keep()}tick();$('pk').focus()};
$('stop').onclick=()=>finish(false);$('peek').onclick=()=>{peek=true;tick()};
const drifted=()=>{log('Drifted, then came back',now(),'d');saveDay();render();say('Logged. Back to it, the timer is still running.')};$('drift').onclick=drifted;
$('park').onsubmit=e=>{e.preventDefault();const x=$('pk').value.trim();if(!x)return;log('Parked: '+x);$('pk').value='';saveDay();render();say('Parked. It will be in your log when you finish.')};
const mark=s=>gain(()=>{const t=day();if(Q[s])t.idx[s]=pick(s);t.done[s]=!t.done[s];if(s==='book')t.bk=book.title;saveDay()});
for(const s of K)$(s+'B').onclick=()=>mark(s);
for(const s in Q){$(s+'S').onclick=()=>{day().idx[s]=pick(s,pick(s));saveDay();render()};$(s+'M').onclick=()=>{const t=day();(t.more[s]=[...(t.more[s]||[])]).push(t.idx[s]);delete t.idx[s];t.done[s]=false;saveDay();render()}}
$('copy').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText($('codeP').textContent)}catch{ok=0}$('copy').textContent=ok?'Copied':'Select it to copy';setTimeout(()=>$('copy').textContent='Copy code',1800)};
$('say').onsubmit=e=>{e.preventDefault();const x=$('logt').value.trim();if(!x)return;log(x);$('logt').value='';saveDay();render();$('scroll').scrollTo({top:1e6,behavior:'smooth'})};
$('logs').onclick=e=>{const b=e.target.closest('button');if(b){day().log.splice(+b.dataset.i,1);saveDay();render()}};
for(const i of['note','idea','tom']){let h;const e=$(i),go=()=>{clearTimeout(h);h=0;saveDay(e.dataset.k||now())};e.oninput=()=>{const k=e.dataset.k||now();day(k)[i]=e.value;dirty['day-'+k]=1;clearTimeout(h);h=setTimeout(go,600)};e.onblur=()=>{if(h)go()}}
$('page').onchange=()=>gain(()=>{const t=day();let v=Math.max(0,Math.floor(+$('page').value||0));if(book.total)v=Math.min(v,book.total);
  t.from=Math.min(t.from??book.page,v);t.prev??=t.pages;book.page=v;t.pages=t.prev+v-t.from;t.done.book=t.pages>0;t.bk=book.title;t.log=t.log.filter(e=>e.k!=='p'||e.b!==book.title);if(v>t.from){log('Read '+S(v-t.from,'page')+' of '+book.title+', now on page '+v,now(),'p');t.log[t.log.length-1].b=book.title}
  $('page').value=v;save('book');saveDay()});
$('total').onchange=()=>{const v=Math.max(0,Math.floor(+$('total').value||0));book.total=v;if(v)book.page=Math.min(book.page,v);$('total').value=v||'';save('book');render()};
$('pace').onchange=()=>{book.pace=Math.max(1,Math.floor(+$('pace').value||1));book.by='';$('pace').value=book.pace;$('by').value='';save('book');render()};
$('by').onchange=()=>{const v=$('by').value;if(v&&v<now()){say('Pick a date that hasn\'t passed.');$('by').value=book.by;return}book.by=v;save('book');render()};
$('bookN').onclick=()=>{naming=true;$('bq').value='';$('findM').textContent='';$('hits').innerHTML='';render();$('bq').focus()};
$('findX').onclick=()=>{finding?.abort();naming=false;render()};
function setBook(b){
  if(book.title&&book.page>0){shelf.books.push({title:book.title,author:book.author||'',page:book.page,total:book.total,ended:now()});save('shelf')}
  const pg=Math.max(0,Math.floor(+$('bp').value||0));book={...blank(),...b,page:b.total?Math.min(pg,b.total):pg};const t=day();t.prev=t.pages;delete t.from;saveDay();$('bp').value='';naming=false;$('hits').innerHTML='';$('findM').textContent='';$('bq').value='';save('book');render();
}
$('find').onsubmit=async e=>{
  e.preventDefault();const q=$('bq').value.trim();if(!q||finding)return;$('hits').innerHTML='';
  const c=finding=new AbortController(),t0=Date.now(),b=$('findB'),clk=setInterval(()=>$('findM').textContent='Looking up the author and page count, '+Math.round((Date.now()-t0)/1e3)+' seconds',1000);
  b.disabled=true;$('findX').hidden=false;$('findM').textContent='Looking up the author and page count';let hits=[],why='';
  try{
    const r=await get('https://openlibrary.org/search.json?limit=3&fields=title,author_name,first_publish_year,number_of_pages_median&q='+encodeURIComponent(q),{signal:AbortSignal.any([c.signal,AbortSignal.timeout(20000)])});
    hits=(r.docs||[]).filter(x=>x&&typeof x.title==='string').map(x=>({title:x.title.slice(0,200),author:(x.author_name||[]).slice(0,3).join(', ').slice(0,160),year:Number.isInteger(x.first_publish_year)?x.first_publish_year:'',total:Number.isInteger(x.number_of_pages_median)&&x.number_of_pages_median<20000?x.number_of_pages_median:0}));
    why=hits.length?'Which one? Check the page count against your copy.':'No match found. You can use the name as you typed it.';
  }catch{why='Lookup didn\'t work. You can use the name as typed and add the pages yourself.'}
  clearInterval(clk);finding=null;b.disabled=false;$('findX').hidden=!book.title;if(c.signal.aborted){$('findM').textContent='';return}
  $('findM').textContent=why;const box=$('hits');
  for(const x of[...hits,{title:q,typed:1}]){const o=document.createElement('button'),l=document.createElement('span'),m=document.createElement('span');o.type='button';m.className='mid sm';m.style.flex='none';l.textContent=x.typed?'Use "'+q+'" as typed':x.title+(x.author?', '+x.author:'')+(x.year?' ('+x.year+')':'');m.textContent=x.typed?'':x.total?x.total+' pages':'pages unknown';o.append(l,m);o.onclick=()=>setBook({title:x.title,author:x.author||'',total:x.total||0});box.append(o)}
};
$('view').onchange=$('per').onchange=()=>drawCal(runs());
$('cal').onclick=e=>{const k=e.target.dataset?.k;if(k)setSel(k)};
$('cal').onkeydown=e=>{const n={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key];if(!n)return;e.preventDefault();const k=plus(sel,n);if(document.querySelector('#cal [data-k="'+k+'"]'))setSel(k)};
$('svb').onclick=()=>{if(!lost()||bal()<SAVE)return;const n=lost();rew.saved.push(plus(now(),-1));save('rew');render();say('Your '+n+' day streak is safe.')};
$('rng').onclick=e=>{const n=+e.target.dataset?.n;if(n){range=n;drawCharts()}};
const addRew=(name,cost)=>{rew.list.push({name,cost});rew.list.sort((a,b)=>a.cost-b.cost);save('rew');render()};
$('ideas').onclick=e=>{const w=IDEAS[e.target.dataset?.i];if(w)addRew(...w)};
$('addr').onsubmit=e=>{e.preventDefault();const n=$('rn').value.trim(),c=Math.floor(+$('rc').value);if(!n||!(c>=10))return say('Give it a name and at least 10 points.');addRew(n,Math.min(c,1e6));$('rn').value='';$('rc').value=''};
$('rl').onclick=e=>{const d=e.target.dataset||{};if(d.r){rew.list.splice(+d.r,1);save('rew');render()}else if(d.c){const w=rew.list[+d.c];if(!w||bal()<w.cost)return;rew.claimed.push({name:w.name,cost:w.cost,t:Date.now()});save('rew');render();burst();say('Enjoy it. You earned '+w.name+'.')}};
document.addEventListener('pointermove',e=>{
  const c=e.target.closest?.('#cal i,.plot s'),t=$('tip');if(!c){t.hidden=true;return}
  const k=c.dataset.k,v=$('view').value;t.innerHTML='<b></b><span></span>';t.firstChild.textContent=k?cnt(k,v)+(v==='lc'?' submitted':' finished'):c.dataset.a;t.lastChild.textContent=k?fmt(k,{weekday:'short',day:'numeric',month:'short',year:'numeric'}):c.dataset.b;t.hidden=false;
  t.style.left=Math.max(8,Math.min(innerWidth-t.offsetWidth-8,e.clientX-t.offsetWidth/2))+'px';t.style.top=(e.clientY>70?e.clientY-t.offsetHeight-12:e.clientY+18)+'px'});
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!$('lock').hidden)return;const h=[...K.map(s=>HASH[s]),...VIEWS][+e.key-1];if(h)location.hash=h});

// LeetCode blocks calls from other sites, so that request goes through /api/leetcode. GitHub allows them, so NeetCode is read directly.
const get=async(u,o={})=>{const r=await fetch(u,{signal:AbortSignal.timeout(25000),...o});if(!r.ok)throw new Error(r.status);return r.json()};
const slot=k=>ext.days[k]||(ext.days[k]={s:0,a:[],n:[]}),addTo=(a,x)=>{if(x&&!a.includes(x))a.push(x)};
function takeLC(d){
  const u=d?.data?.matchedUser;if(!u)throw new Error('nouser');const cal=JSON.parse(u.userCalendar?.submissionCalendar||'{}');
  for(const s in cal){const k=new Date(s*1000).toISOString().slice(0,10);slot(k).s=Math.max(slot(k).s,+cal[s]||0)}
  for(const r of d.data.recentAcSubmissionList||[])addTo(slot(iso(new Date(r.timestamp*1000))).a,String(r.title).slice(0,160));
  ext.lc.total=+u.submitStatsGlobal?.acSubmissionNum?.find(x=>x.difficulty==='All')?.count||0;ext.lc.ok=Date.now();
}
function takeNC(list){for(const c of list){const m=/^Add: (.+?) - submission-\d+/.exec(c?.commit?.message||'');if(m)addTo(slot(iso(new Date(c.commit.author?.date||c.commit.committer.date))).n,m[1].split('-').map(w=>w[0]?.toUpperCase()+w.slice(1)).join(' ').slice(0,160))}}
async function sync(quiet){
  if(syncing||!ready||!(ext.lc||ext.nc))return;syncing=true;if(cur==='sync')drawSync();const bad=[];
  const jobs=[];
  if(ext.lc)jobs.push(sb.auth.getSession().then(({data})=>get('/api/leetcode?user='+encodeURIComponent(ext.lc.user),{headers:{authorization:'Bearer '+data.session?.access_token}})).then(d=>['lc',d],e=>{bad.push('LeetCode');return e}));
  if(ext.nc)jobs.push((async()=>{const all=[];for(let p=1;p<=5;p++){const r=await get('https://api.github.com/repos/'+ext.nc.repo+'/commits?per_page=100&page='+p);all.push(...r);if(r.length<100)break}const tr=await get('https://api.github.com/repos/'+ext.nc.repo+'/git/trees/HEAD?recursive=1').catch(()=>null);return['nc',all,tr]})().catch(e=>{bad.push('NeetCode');return e}));
  const got=await Promise.all(jobs);
  gain(()=>{for(const g of got)if(Array.isArray(g))try{if(g[0]==='lc')takeLC(g[1]);else{takeNC(g[1]);const n=new Set((g[2]?.tree||[]).map(x=>/^(.+)\/submission-\d+\.\w+$/.exec(x.path)?.[1]).filter(Boolean)).size;if(n)ext.nc.total=n;ext.nc.ok=Date.now()}}catch{bad.push(g[0]==='lc'?'LeetCode':'NeetCode')}ext.at=Date.now();save('ext')});
  syncing=false;if(cur==='sync')drawSync();
  $('syM').textContent=bad.length?'Couldn\'t read '+bad.join(' or ')+'. Check the '+(bad[0]==='LeetCode'?'username, and that your profile is public.':'repo name, and that the repo is public.'):'Up to date.';if(!quiet&&!bad.length)say('Synced.');
}
$('cn').onsubmit=e=>{
  e.preventDefault();const u=$('lcu').value.trim().replace(/^.*leetcode\.com\/(u\/)?/,'').replace(/\/.*$/,''),r=$('ncr').value.trim(),m=/^(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([\w-]+\/[\w.-]+?)(?:\.git)?\/?$/.exec(r);
  if(u&&!/^[\w-]{1,40}$/.test(u))return $('syM').textContent='That doesn\'t look like a LeetCode username.';if(r&&!m)return $('syM').textContent='Write the repo as yourname/reponame.';
  if((ext.lc?.user||'')!==u){for(const k in ext.days){ext.days[k].s=0;ext.days[k].a=[]}ext.lc=u?{user:u}:null}
  if((ext.nc?.repo||'')!==(m?.[1]||'')){for(const k in ext.days)ext.days[k].n=[];ext.nc=m?{repo:m[1]}:null}
  for(const k in ext.days){const d=ext.days[k];if(!d.s&&!d.a.length&&!d.n.length)delete ext.days[k]}
  document.activeElement?.blur();save('ext');$('syM').textContent='Saved.';render();sync();
};
// Excel file: plain Office Open XML in an uncompressed zip, so no library is needed.
const X=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),HD='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',A=i=>String.fromCharCode(65+i);
const serial=k=>{const[y,m,d]=k.split('-').map(Number);return(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5};
const D=k=>({v:serial(k),s:1}),T=t=>{const d=new Date(t);return{v:(d.getHours()*60+d.getMinutes())/1440,s:4}};
function zip(files){
  const te=new TextEncoder(),tab=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),out=[],dir=[],d=new Date(),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();let off=0,n=0;
  const pack=a=>{const b=new DataView(new ArrayBuffer(a.reduce((x,[z])=>x+z,0)));let o=0;for(const[z,v]of a){z===2?b.setUint16(o,v,true):b.setUint32(o,v,true);o+=z}return new Uint8Array(b.buffer)};
  for(const[name,txt]of files){const nb=te.encode(name),b=te.encode(txt);let c=0xffffffff;for(const x of b)c=tab[(c^x)&255]^(c>>>8);c=(c^0xffffffff)>>>0;
    const com=[[2,20],[2,0x800],[2,0],[2,0],[2,dt],[4,c],[4,b.length],[4,b.length],[2,nb.length],[2,0]],h=pack([[4,0x04034b50],...com]);
    out.push(h,nb,b);dir.push(pack([[4,0x02014b50],[2,20],...com,[2,0],[2,0],[2,0],[4,0],[4,off]]),nb);off+=h.length+nb.length+b.length;n++}
  const dl=dir.reduce((a,x)=>a+x.length,0);return new Blob([...out,...dir,pack([[4,0x06054b50],[2,0],[2,0],[2,n],[2,n],[4,dl],[4,off],[2,0]])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function sheet(head,rows,widths,extra=''){
  const c=(v,i,r,s)=>{const f=A(i)+r;if(v===''||v==null)return'';if(typeof v==='object')return'<c r="'+f+'" s="'+v.s+'"><v>'+v.v+'</v></c>';if(typeof v==='number')return'<c r="'+f+'"><v>'+v+'</v></c>';return'<c r="'+f+'" s="'+(s||3)+'" t="inlineStr"><is><t xml:space="preserve">'+X(v)+'</t></is></c>'};
  return HD+'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"'+(head.length?'><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView>':' showGridLines="0"/>')+'</sheetViews>'+(widths.length?'<cols>'+widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols>':'')+'<sheetData>'+[head,...rows].filter(r=>r.length).map((r,j)=>'<row r="'+(j+1)+'">'+r.map((v,i)=>c(v,i,j+1,j?0:2)).join('')+'</row>').join('')+'</sheetData>'+(head.length?'<autoFilter ref="A1:'+A(head.length-1)+(rows.length+1)+'"/>':'')+extra+'</worksheet>';
}
function chartXml(title,c,rows,color){
  const n=rows.length,ref=(l,f,vals)=>'<c:numRef><c:f>Days!$'+l+'$2:$'+l+'$'+(n+1)+'</c:f><c:numCache><c:formatCode>'+f+'</c:formatCode><c:ptCount val="'+n+'"/>'+vals.map((v,i)=>'<c:pt idx="'+i+'"><c:v>'+v+'</c:v></c:pt>').join('')+'</c:numCache></c:numRef>',ax='<c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>';
  return HD+'<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:pPr><a:defRPr sz="1400" b="1"/></a:pPr><a:r><a:rPr lang="en-US" sz="1400" b="1"/><a:t>'+title+'</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/><c:barChart><c:barDir val="col"/><c:grouping val="clustered"/><c:varyColors val="0"/><c:ser><c:idx val="0"/><c:order val="0"/><c:tx><c:strRef><c:f>Days!$'+A(c)+'$1</c:f><c:strCache><c:ptCount val="1"/><c:pt idx="0"><c:v>'+title+'</c:v></c:pt></c:strCache></c:strRef></c:tx><c:spPr><a:solidFill><a:srgbClr val="'+color+'"/></a:solidFill></c:spPr><c:invertIfNegative val="0"/><c:cat>'+ref('A','yyyy\\-mm\\-dd',rows.map(r=>r[0].v))+'</c:cat><c:val>'+ref(A(c),'General',rows.map(r=>r[c]))+'</c:val></c:ser><c:gapWidth val="40"/><c:axId val="111"/><c:axId val="222"/></c:barChart><c:dateAx><c:axId val="111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:numFmt formatCode="d\\ mmm" sourceLinked="0"/>'+ax+'<c:crossAx val="222"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblOffset val="100"/><c:baseTimeUnit val="days"/></c:dateAx><c:valAx><c:axId val="222"/><c:scaling><c:orientation val="minMax"/><c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="E3E3E3"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="General" sourceLinked="0"/>'+ax+'<c:crossAx val="111"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx></c:plotArea><c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart></c:chartSpace>';
}
function workbook(){
  const k0=now(),first=[k0,...Object.keys(days).filter(k=>k<=k0)].concat(every()).sort()[0],ks=[];for(let k=first;k<=k0;k=plus(k,1))ks.push(k);
  const rows=ks.map(k=>{const d=see(k),j=s=>names(k,s).join('; ');return[D(k),cnt(k),d.mins,d.pages,drifts(d).length,j('leet'),j('paper'),j('code'),d.pages||d.done.book?d.bk||'':'',d.idea,d.note,d.tom,ext.days[k]?.s||0,earned(k)]});
  const logs=ks.flatMap(k=>see(k).log.map(e=>[D(k),T(e.t),{f:'Focus',d:'Drift',p:'Reading'}[e.k]||(e.x==='Drifted, then came back'?'Drift':'Note'),e.x]));
  const bks=[...shelf.books.map(b=>[b.title,b.author,b.page,b.total||'',b.total&&b.page>=b.total?'Finished':'Stopped',D(b.ended)]),...(book.title?[[book.title,book.author||'',book.page,book.total||'',book.total&&book.page>=book.total?'Finished':'Reading','']]:[])];
  const R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',PR='http://schemas.openxmlformats.org/package/2006/relationships',rel=a=>HD+'<Relationships xmlns="'+PR+'">'+a.map(([t,x],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+R+'/'+t+'" Target="'+x+'"/>').join('')+'</Relationships>',CT='application/vnd.openxmlformats-officedocument.',tabs=['Days','Log','Books','Charts'];
  const ch=[['Focus minutes',2,'4169E8'],['Things finished',1,'2F8F50'],['Pages read',3,'C9862A']];
  return zip([
    ['[Content_Types].xml',HD+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+CT+'spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="'+CT+'spreadsheetml.styles+xml"/>'+tabs.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="'+CT+'spreadsheetml.worksheet+xml"/>').join('')+'<Override PartName="/xl/drawings/drawing1.xml" ContentType="'+CT+'drawing+xml"/>'+ch.map((_,i)=>'<Override PartName="/xl/charts/chart'+(i+1)+'.xml" ContentType="'+CT+'drawingml.chart+xml"/>').join('')+'</Types>'],
    ['_rels/.rels',rel([['officeDocument','xl/workbook.xml']])],
    ['xl/workbook.xml',HD+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="'+R+'"><bookViews><workbookView/></bookViews><sheets>'+tabs.map((t,i)=>'<sheet name="'+t+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels',rel([...tabs.map((_,i)=>['worksheet','worksheets/sheet'+(i+1)+'.xml']),['styles','styles.xml']])],
    ['xl/styles.xml',HD+'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="18" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet1.xml',sheet(['Date','Things finished','Focus minutes','Pages read','Drifts','Problems','Papers','Code','Book','Approach','Paper claim','Tomorrow','LeetCode submissions','Points'],rows,[12,15,14,12,8,30,34,28,26,36,36,30,20,10])],
    ['xl/worksheets/sheet2.xml',sheet(['Date','Time','Type','Entry'],logs,[12,11,11,70])],
    ['xl/worksheets/sheet3.xml',sheet(['Title','Author','Page','Total pages','Status','Ended'],bks,[40,28,8,12,11,12])],
    ['xl/worksheets/sheet4.xml',sheet([],[],[],'<drawing r:id="rId1"/>')],['xl/worksheets/_rels/sheet4.xml.rels',rel([['drawing','../drawings/drawing1.xml']])],
    ['xl/drawings/drawing1.xml',HD+'<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'+ch.map(([t],i)=>'<xdr:twoCellAnchor><xdr:from><xdr:col>1</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>'+(1+i*18)+'</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>13</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>'+(18+i*18)+'</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="'+(i+2)+'" name="'+t+'"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="'+R+'" r:id="rId'+(i+1)+'"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>').join('')+'</xdr:wsDr>'],
    ['xl/drawings/_rels/drawing1.xml.rels',rel(ch.map((_,i)=>['chart','../charts/chart'+(i+1)+'.xml']))],
    ...ch.map(([t,c,k],i)=>['xl/charts/chart'+(i+1)+'.xml',chartXml(t,c,rows,k)])]);
}
$('xl').onclick=()=>{
  const data=workbook(),filename='four-things-'+now()+'.xlsx';
  const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
};
const lock=v=>document.querySelectorAll('#app button,#app input,#app textarea,#app select').forEach(e=>e.disabled=v);
function open(){const first=!ready;if(first){ready=true;lock(false);route()}else render();tick()}
async function load(){
  const all=[];for(let i=0;;i+=1000){const{data,error}=await sb.from('docs').select('id,data').order('id').range(i,i+999);if(error)throw error;all.push(...data);if(data.length<1000)break}
  for(const{id,data:v}of all){if(dirty[id]||busy[id])continue;if(id==='book')book={...blank(),...v};else if(id==='shelf')shelf={books:[...(v.books||[])]};else if(id==='rew')rew=fixR(v);else if(id==='ext')ext=fixE(v);else if(id.startsWith('day-'))days[id.slice(4)]=fix(v)}
  loaded=Date.now();open();if(Date.now()-ext.at>6e5)sync(true);
}
let loaded=0;
const failed=()=>say('Could not load your saved data. Check your connection, then reload the page.',1);
async function enter(user){if(uid===user.id)return;uid=user.id;$('login').hidden=true;$('app').hidden=false;$('where').textContent='Signed in as '+user.email+'.';lock(true);render();await load().catch(failed)}
function showLogin(){$('app').hidden=true;$('lock').hidden=true;$('login').hidden=false;$('em').focus()}
$('lg').onsubmit=async e=>{
  e.preventDefault();$('lgB').disabled=true;$('lgM').textContent='';
  const{data,error}=await sb.auth.signInWithPassword({email:$('em').value.trim(),password:$('pw').value}).catch(error=>({error}));
  $('lgB').disabled=false;if(error){$('lgM').textContent=error.status===400?'That email and password don\'t match.':error.status===429?'Too many tries. Wait a minute, then try again.':'Could not reach the login service. Try again in a moment.';return}
  $('pw').value='';enter(data.user);
};
$('out').onclick=async()=>{if(Object.keys(dirty).length||Object.keys(busy).length)return say('Still saving. Try again in a second.');await sb.auth.signOut({scope:'local'});try{localStorage.removeItem('four-timer')}catch{}location.hash='';location.reload()};
async function boot(){
  try{timer=JSON.parse(localStorage.getItem('four-timer'))}catch{}
  if(!url||!key){showLogin();$('lgT').textContent='Almost there. Add your Supabase address and key to config.js to turn on sign-in.';$('lg').querySelectorAll('label,button').forEach(x=>x.hidden=true);return}
  sb=supabase.createClient(url,key);sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&uid)location.reload()});
  const{data}=await sb.auth.getSession().catch(()=>({}));data?.session?enter(data.session.user):showLogin();
  const back=()=>{if(ready&&!document.hidden&&Date.now()-loaded>3e4){loaded=Date.now();load().catch(()=>{})}};addEventListener('focus',back);document.addEventListener('visibilitychange',back);
}
document.querySelectorAll('.kind[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',IC[e.dataset.i]));
$('fls').innerHTML=$('fl2').innerHTML=[['leet',120,-12,'left:7%;top:12%'],['paper',150,10,'right:8%;top:9%'],['code',96,14,'right:15%;bottom:14%'],['book',112,12,'left:12%;bottom:11%']].map(([k,w,a,p])=>'<div class="fl" style="width:clamp(60px,11vw,'+w+'px);aspect-ratio:1;rotate:'+a+'deg;'+p+'">'+IC[k]+'</div>').join('');
cur=HASH.leet;setInterval(()=>{if(ready)tick()},500);addEventListener('hashchange',()=>{if(ready)route()});boot();
const calRo=new ResizeObserver(()=>$('calS').scrollLeft=9999);calRo.observe($('calS'));
// Snow: small sharp specks and a few soft, blurred flakes. Drawn at about 30 frames a second, and stopped while the page is hidden.
let snowOn=!matchMedia('(prefers-reduced-motion:reduce)').matches,flakes=[],snowT=0,snowR=0,snowW='';try{const v=localStorage.getItem('four-snow');if(v)snowOn=v==='on'}catch{}
const cv=$('snow'),cx=cv.getContext('2d'),puff=document.createElement('canvas');puff.width=puff.height=32;{const g=puff.getContext('2d'),q=g.createRadialGradient(16,16,2,16,16,16);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,255,255,.75)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32)}
const flake=(soft,y,z=Math.random())=>({soft,x:Math.random()*innerWidth,y:y??Math.random()*innerHeight,r:soft?5+z*3:.5+z*.75,a:soft?.07+Math.random()*.08:.3+z*.5,v:soft?34+z*16:24+z*32,w:Math.random()*6.28,d:3+Math.random()*6,ux:0,uy:0});
// The cursor barely stirs the snow: nearby flakes lean with it, then settle. Flakes always keep falling.
const mouse={x:-999,y:-999,vx:0,vy:0,t:0},cap=(v,m)=>Math.max(-m,Math.min(m,v));
addEventListener('pointermove',e=>{const t=performance.now(),dt=(t-mouse.t)/1e3;if(dt>0&&dt<.12){mouse.vx=mouse.vx*.6+cap((e.clientX-mouse.x)/dt,1800)*.4;mouse.vy=mouse.vy*.6+cap((e.clientY-mouse.y)/dt,1800)*.4}mouse.x=e.clientX;mouse.y=e.clientY;mouse.t=t},{passive:true});
function sizeSnow(){snowW=innerWidth+'x'+innerHeight;const p=Math.min(2,devicePixelRatio||1),a=innerWidth*innerHeight;cv.width=innerWidth*p;cv.height=innerHeight*p;cx.setTransform(p,0,0,p,0,0);const n=Math.min(190,Math.round(a/8000)),m=Math.min(28,Math.round(a/52000));flakes=[...Array.from({length:n},()=>flake(false)),...Array.from({length:m},()=>flake(true))]}
function snowStep(t){
  if(!snowOn||document.hidden){snowR=0;return}snowR=requestAnimationFrame(snowStep);const e=t-snowT;if(e<30)return;snowT=t;drawSnow(Math.min(.1,e/1e3));
}
function drawSnow(dt){
  if(!flakes.length||snowW!==innerWidth+'x'+innerHeight)sizeSnow();
  cx.clearRect(0,0,innerWidth,innerHeight);cx.fillStyle='#fff';
  const speed=Math.hypot(mouse.vx,mouse.vy),still=Math.exp(-dt*7),ease=Math.exp(-dt*1.9);
  for(const f of flakes){
    if(speed>8){const dx=f.x-mouse.x,dy=f.y-mouse.y,q=Math.hypot(dx,dy)||1,near=Math.max(0,1-q/170)**2,k=f.soft?.6:1;f.ux+=(mouse.vx*(near*.9+.006)+dx/q*speed*near*.35)*k*dt;f.uy+=(mouse.vy*(near*.5+.002)+dy/q*speed*near*.35)*k*dt}
    f.ux=cap(f.ux*ease,48);f.uy=cap(f.uy*ease,20);f.w+=dt*.7;f.y+=(f.v+f.uy)*dt;f.x+=(Math.sin(f.w)*f.d+f.ux)*dt;
    if(f.x<-10)f.x=innerWidth+9;else if(f.x>innerWidth+10)f.x=-9;if(f.y>innerHeight+9)Object.assign(f,flake(f.soft,-9));else if(f.y<-40)f.y=-39;
    cx.globalAlpha=f.a;if(f.soft)cx.drawImage(puff,f.x-f.r,f.y-f.r,f.r*2,f.r*2);else{cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.29);cx.fill()}}
  mouse.vx*=still;mouse.vy*=still;
}
function snow(){cv.hidden=!snowOn;$('flk').setAttribute('aria-pressed',snowOn);if(!snowOn)return;drawSnow(0);if(!snowR&&!document.hidden)snowR=requestAnimationFrame(snowStep)}
$('flk').onclick=()=>{snowOn=!snowOn;try{localStorage.setItem('four-snow',snowOn?'on':'off')}catch{}snow()};
addEventListener('resize',snow);document.addEventListener('visibilitychange',snow);snow();
