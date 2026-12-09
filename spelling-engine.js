/* WordWise spelling engine v1
 * Local-first candidate ranking: known error patterns, edit distance, then phonetic similarity.
 * This is a learning aid, not a complete dictionary or a substitute for contextual review.
 */
(()=>{'use strict';
const COMMON = new Set((
"about above accept account across action actually add address after again against age ago agree air all allow almost alone along already also although always among amount an and another answer any anyone anything appear apply area around ask at away back because become before begin believe best better between big both bring build business but buy call came can change check child city close come common company complete computer concern consider continue could country course create day decide different do does doing done down during each early easy education either else end enough even ever every example experience explain fact family feel few find first follow for form friend from full game get give go good great group grow had hand happen has have he head hear help her here high him his home house how idea if important in in fact include information interest into is issue it its just keep kind know language large last learn leave letter life like line little live long look lot love made make make meaning message might miss mistake moment money more most move much must my name near need never new next night no not note nothing now number of of off often old on once one only open or order other our out over own page part people person place plan play point possible practice present problem project provide question quick quite read real reason receive right same say school see seem sentence set several she should show simple since small so some someone something sound spell spelling start state still story study such sure take talk tell than thank that the their them then there these they thing think this those thought through time to today together too try turn two type under understand until up use used user usually very want was way we well were what when where which while who why will with word work world would write writing year yes you your you're"
).split(/\s+/));
const COMMON_FIXES={
"enuf":["enough","The word is spelled enough, ending in ough."],"fone":["phone","The first sound in phone is written ph."],
"apreciate":["appreciate","The correct spelling has two p's."],
"neccessary":["necessary","One c and two s's."],"recieve":["receive","The i comes after the e."],
"beleive":["believe","The i comes before the e."],"seperate":["separate","Remember the a in the middle."],
"definately":["definitely","The middle is finite."],"enviroment":["environment","Keep the n after o."],
"tommorow":["tomorrow","One m and two r's."],"becuase":["because","Break it into be-cause."],
"freind":["friend","The e comes before the i."],"wierd":["weird","The e comes before the i."],
"begining":["beginning","Double the n."],"succesful":["successful","Double c and double s."],
"adress":["address","Double d and s."],"beautifull":["beautiful","One l at the end."],
"writting":["writing","Use one t."],"knowlege":["knowledge","Keep the d before g."],
"grammer":["grammar","It ends with ar."],"thier":["their","The letters i and e are reversed."],
"wich":["which","Add the h after w."],"becouse":["because","The middle is cause."],
"untill":["until","Use one l."],"alot":["a lot","These are two words."],
"occured":["occurred","Double the r."],"occurence":["occurrence","Double the r and c."],
"concious":["conscious","Remember the sc sequence."],"priviledge":["privilege","The ending is lege."],
"publically":["publicly","Drop the al."],"beginer":["beginner","Double the n."],
"comming":["coming","Use one m."],"tounge":["tongue","The u comes before e."],
"wich":["which","Add h after w."],"thier":["their","The i and e are reversed."]
};
COMMON.add('beautiful');
const wordBuckets=new Map();
function addWord(w){if(!/^[a-z]{2,30}$/.test(w))return;COMMON.add(w);const n=w.length;if(!wordBuckets.has(n))wordBuckets.set(n,new Set());wordBuckets.get(n).add(w)}
for(const w of COMMON)addWord(w);
const ready=fetch('https://raw.githubusercontent.com/neopass/wordlist/master/default.txt')
 .then(r=>{if(!r.ok)throw new Error('Dictionary download failed');return r.text()})
 .then(t=>{for(const w of t.split(/\\r?\\n/))addWord(w.trim().toLowerCase());return COMMON.size})
 .catch(()=>COMMON.size);
function nearbyWords(w){const out=[];for(let n=Math.max(2,w.length-2);n<=Math.min(30,w.length+2);n++){const b=wordBuckets.get(n);if(b)for(const x of b)out.push(x)}return out}
function soundKey(s){s=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');if(!s)return'';const map={b:'1',f:'1',p:'1',v:'1',c:'2',g:'2',j:'2',k:'2',q:'2',s:'2',x:'2',z:'2',d:'3',t:'3',l:'4',m:'5',n:'5',r:'6'};let out=s[0].toUpperCase(),last=map[s[0]]||'';for(let i=1;i<s.length&&out.length<4;i++){const n=map[s[i]]||'';if(n&&n!==last)out+=n;last=n;}return(out+'000').slice(0,4)}
function distance(a,b,limit=3){if(Math.abs(a.length-b.length)>limit)return limit+1;let prev2=null,prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let row=[i],min=i;for(let j=1;j<=b.length;j++){let v=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));if(prev2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,prev2[j-2]+1);row[j]=v;min=Math.min(min,v)}if(min>limit)return limit+1;prev2=prev;prev=row}return prev[b.length]}
function candidates(word){const w=word.toLowerCase();if(COMMON.has(w))return[];if(COMMON_FIXES[w])return[{word:COMMON_FIXES[w][0],reason:COMMON_FIXES[w][1],confidence:1,type:'known-pattern'}];const out=[];for(const c of nearbyWords(w)){if(Math.abs(c.length-w.length)>2)continue;const d=distance(w,c,2);if(d<=2&&c!==w)out.push({word:c,reason:'This is a close spelling match. Check that it is the word you mean.',confidence:1-d/4,type:'typo'})}const key=soundKey(w);for(const c of nearbyWords(w)){if(w.length<5||c.length<5||Math.abs(c.length-w.length)>1||c===w||out.some(x=>x.word===c))continue;if(soundKey(c)===key)out.push({word:c,reason:'This sounds similar. Check the meaning before choosing it.',confidence:.42,type:'sound'})}return out.sort((a,b)=>b.confidence-a.confidence).slice(0,3)}
const CONTEXT_RULES=[
{pattern:/\byour welcome\b/gi,to:"you're welcome",reason:"Use you're when you mean you are welcome."},
{pattern:/\byour right\b/gi,to:"you're right",reason:"Use you're when you mean you are right."},
{pattern:/\btheir going\b/gi,to:"they're going",reason:"They're means they are. Their shows ownership."},
{pattern:/\bthere going\b/gi,to:"they're going",reason:"They're means they are going."},
{pattern:/\bits raining\b/gi,to:"it's raining",reason:"It's means it is. Its shows ownership."},
{pattern:/\bcould of\b/gi,to:"could have",reason:"The phrase is could have, often shortened to could've."},
{pattern:/\bshould of\b/gi,to:"should have",reason:"The phrase is should have, often shortened to should've."},
{pattern:/\bwould of\b/gi,to:"would have",reason:"The phrase is would have, often shortened to would've."}
];
function contextHints(text){const hints=[];for(const rule of CONTEXT_RULES){rule.pattern.lastIndex=0;let m;while((m=rule.pattern.exec(text))!==null)hints.push({from:m[0],to:rule.to,reason:rule.reason})}return hints}
function checkText(text,ignore=[]){const ignored=new Set(ignore.map(x=>x.toLowerCase()));const changes=[];const output=text.replace(/\b[A-Za-z']+\b/g,(token,offset,whole)=>{if(token.length<3||/^[A-Z]{2,}$/.test(token)||/^[A-Z][a-z]/.test(token)||ignored.has(token.toLowerCase()))return token;const prev=whole.slice(Math.max(0,offset-2),offset);if(prev.includes('@'))return token;const found=candidates(token);if(!found.length)return token;const best=found[0];if(best.confidence<.5)return token;const corrected=token[0]===token[0].toUpperCase()?best.word[0].toUpperCase()+best.word.slice(1):best.word;changes.push({from:token,to:corrected,reason:best.reason,type:best.type,alternatives:found.map(x=>x.word)});return corrected});return{output,changes,contextHints:contextHints(text)}}
window.WordWiseEngine={checkText,candidates,soundKey,distance,contextHints,ready,version:'1.2.0'};
})();