export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).send('Method not allowed');
  const key=process.env.ANTHROPIC_API_KEY;
  if(!key)return res.status(500).send('Variable ANTHROPIC_API_KEY manquante');
  const {action,text,concept,level}=req.body||{};
  const hints={simple:'Explique simplement, avec des mots faciles et une analogie.',intermediate:'Explique avec un niveau lycee, en definissant les termes importants.',advanced:'Explique de facon approfondie et rigoureuse.'};
  let prompt='';
  if(action==='summary')prompt='Resume ce cours en 5 a 8 lignes, en francais, avec des puces courtes.\n\nCOURS:\n'+text;
  if(action==='quiz')prompt='Genere 5 questions QCM en francais. Reponds uniquement avec un JSON valide au format [{"question":"...","options":["...","...","...","..."],"correctIndex":0,"explanation":"..."}].\n\nCOURS:\n'+text;
  if(action==='flashcards')prompt='Cree 8 fiches de revision en francais. Reponds uniquement avec un JSON valide au format [{"question":"...","answer":"..."}].\n\nCOURS:\n'+text;
  if(action==='explain')prompt='Explique la notion "'+concept+'" en francais. '+(hints[level]||hints.simple)+'\n\nContexte du cours:\n'+text;
  if(!prompt)return res.status(400).send('Action inconnue');
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:3000,messages:[{role:'user',content:prompt}]})});
  const raw=await r.text();
  if(!r.ok)return res.status(r.status).send(raw);
  const json=JSON.parse(raw);
  let result=json.content?.[0]?.text||'';
  if(action==='quiz'||action==='flashcards') {
    const start=result.indexOf('['); const end=result.lastIndexOf(']');
    if(start>=0 && end>=start) result=result.slice(start,end+1);
    result=JSON.parse(result);
  }
  res.status(200).json({result});
}