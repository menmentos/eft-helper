import express from 'express';
import webpush from 'web-push';

const app = express();
app.use(express.json());

const PORT = process.env.NOTIFY_PORT || 3003;
const VAPID_PUBLIC = process.env.WEB_PUSH_PUBLIC_KEY || 'pub';
const VAPID_PRIVATE = process.env.WEB_PUSH_PRIVATE_KEY || 'priv';
const VAPID_SUBJECT = process.env.WEB_PUSH_VAPID_SUBJECT || 'mailto:you@example.com';

webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);
const subscribers = new Set();

app.get('/health', (_,res)=>res.json({ok:true}));
app.post('/subscribe', (req,res)=>{ subscribers.add(req.body); res.json({ok:true}); });
app.post('/broadcast', async (req,res)=>{
  const payload = JSON.stringify({ title: req.body.title||'EFT alert', body: req.body.body||'Event' });
  const results = [];
  for (const sub of subscribers) {
    try { await webpush.sendNotification(sub, payload); results.push({ok:true}); }
    catch { results.push({ok:false}); }
  }
  res.json({sent: results.length});
});
app.listen(PORT, ()=>console.log(`[notify] listening on ${PORT}`));
