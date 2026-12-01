export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'GET only'});
 const {type,date,id,season,league='eng.1'}=req.query;if(!['eng.1','esp.1','ger.1','ita.1','fra.1','uefa.champions','uefa.europa','uefa.europa.conf','fifa.world'].includes(league))return res.status(400).json({error:'Invalid league'}); let path; let base=`https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/`;
 if(type==='games'&&/^\d{8}$/.test(date||''))path=`scoreboard?dates=${date}&limit=100`;
 if(type==='schedule'&&/^\d+$/.test(id||'')&&/^\d{4}$/.test(season||''))path=`teams/${id}/schedule?season=${season}`;
 if(type==='box'&&/^\d+$/.test(id||''))path=`summary?event=${id}`;
 if(type==='player'&&/^\d+$/.test(id||'')){base=`https://site.web.api.espn.com/apis/common/v3/sports/soccer/${league}/`;path=`athletes/${id}/gamelog`;}
 if(type==='team'&&/^\d+$/.test(id||''))path=`teams/${id}`;
 if(type==='roster'&&/^\d+$/.test(id||''))path=`teams/${id}/roster`;
 if(type==='injuries')path='injuries';
 if(!path)return res.status(400).json({error:'Invalid request'});
 try{const r=await fetch(base+path,{signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error('ESPN HTTP '+r.status);const d=await r.json();res.setHeader('Cache-Control','public, s-maxage=120, stale-while-revalidate=60');return res.json(d);}catch(e){return res.status(502).json({error:e.message});}
}
