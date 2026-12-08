const products=require('../catalog.js');
const hits=new Map();
module.exports=async(req,res)=>{
const no=(c)=>res.status(c).json({ok:false});
if(req.method!=='POST')return no(405);
const{TELEGRAM_BOT_TOKEN:token,TELEGRAM_CHAT_ID:chat}=process.env;
if(!token||!chat)return no(500);
const ip=req.headers['x-forwarded-for']||'?',now=Date.now(),h=(hits.get(ip)||[]).filter(x=>now-x<60000);
if(h.length>=5)return no(429);hits.set(ip,[...h,now]);
try{
const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
const s=k=>String(b[k]||'').trim().slice(0,300);
if(b.website||['name','region','city','address'].some(k=>s(k).length<2)||!/^\+?998\d{9}$/.test(s('phone').replace(/[\s()-]/g,'')))return no(400);
if(!Array.isArray(b.items)||!b.items.length||b.items.length>20)return no(400);
let sum=0,unknown=false;const money=n=>n.toLocaleString('ru-RU')+' so‘m';
const lines=[];
for(const[n,i]of b.items.entries()){
const p=products.find(p=>p.id===i.id);
if(!p||!p.sizes.includes(i.size)||!Number.isInteger(i.qty)||i.qty<1||i.qty>99)return no(400);
const c=(p.prices[i.size]||0)*i.qty;sum+=c;if(!c)unknown=true;
lines.push(`${n+1}. ${p.brand} ${p.name} (kod ${p.id})\n   Hajmi: ${i.size} ml\n   Miqdori: ${i.qty} dona\n   Narxi: ${c?money(c):'kelishiladi'}`)}
const number=String(now).slice(-8);
const text=`🛍 YANGI BUYURTMA — ATIRSHOP\n\n🆔 #${number}\n👤 ${s('name')}\n📞 ${s('phone')}\n📍 ${s('region')}, ${s('city')}, ${s('address')}\n\n🧴 BUYURTMA:\n${lines.join('\n')}\n\n💰 Jami: ${money(sum)}${unknown?' (+ narxi kelishiladiganlar)':''}\n📝 Izoh: ${s('comment')||'-'}`;
const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chat,text:text.slice(0,4096)}),signal:AbortSignal.timeout(8000)});
if(!(await r.json()).ok)return no(502);
res.status(200).json({ok:true,number})
}catch{no(502)}};
