import re,urllib.request,html,json,concurrent.futures as cf
H=__import__('sys').argv[1]
def g(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read().decode()
sm=g(H+'/sitemap.xml'); urls=sorted(set(u.replace('https://www.kpidriver.com',H) for u in re.findall(r'<loc>([^<]+)</loc>',sm)))
def chk(u):
  try: s=g(u)
  except Exception as e: return (u,'ERR',str(e))
  t=html.unescape((re.search(r'<title>(.*?)</title>',s) or [0,''])[1])
  metas=re.findall(r'<meta[^>]*>',s)
  def m(k):
    for x in metas:
      if re.search(r'(property|name)="%s"'%re.escape(k),x): return html.unescape(re.search(r'content="([^"]*)"',x)[1])
  return (u,t,m('description') or '',bool(m('og:image')))
with cf.ThreadPoolExecutor(8) as ex: R=list(ex.map(chk,urls))
json.dump(R,open(__import__('sys').argv[2],'w'),ensure_ascii=False)
print('urls',len(R))
for kind in ['/post/','/blog-category/']:
  rs=[r for r in R if kind in r[0]]
  print(kind,len(rs),'title>60:',sum(len(r[1])>60 for r in rs),'desc>160:',sum(len(r[2])>160 for r in rs),'desc<70:',sum(len(r[2])<70 for r in rs),'no og img:',sum(not r[3] for r in rs))
other=[r for r in R if '/post/' not in r[0] and '/blog-category/' not in r[0]]
for r in other:
  if len(r[1])>60 or len(r[2])>160 or len(r[2])<70 or not r[3]: print('OTHER',r[0],len(r[1]),len(r[2]),r[3])
