const headers = {'Cache-Control':'no-store'};
export async function onRequestPost({request,env}) {
  const ua=request.headers.get('User-Agent')||'';
  if(!ua || /bot|crawl|spider|preview|headless|slurp|facebookexternalhit|curl|wget/i.test(ua) || request.headers.get('Sec-Fetch-Site')==='cross-site') return new Response(null,{status:204,headers});
  try {
    const [,result]=await env.VIEWS.batch([
      env.VIEWS.prepare('CREATE TABLE IF NOT EXISTS page_views (id INTEGER PRIMARY KEY, total INTEGER NOT NULL)'),
      env.VIEWS.prepare('INSERT INTO page_views (id,total) VALUES (1,1261) ON CONFLICT(id) DO UPDATE SET total=total+1 RETURNING total')
    ]);
    return Response.json({views:result.results[0].total},{headers});
  } catch {return new Response(null,{status:503,headers});}
}
