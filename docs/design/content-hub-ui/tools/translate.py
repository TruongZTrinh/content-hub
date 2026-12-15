from pathlib import Path
from bs4 import BeautifulSoup,Tag,NavigableString,Comment
import re,json,shutil,collections,copy
import sys
src=Path(sys.argv[1]); out=Path(sys.argv[2]); dest=out/'src'
for sub in ['src/screens','docs','reference']: (out/sub).mkdir(parents=True,exist_ok=True)
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
raw=(src/'home_creator_workspace/code.html').read_text(); colors=dict(re.findall(r"'([\w-]+)': '(#[0-9A-Fa-f]{6})'",raw)); colors['transparent']='transparent'
fonts={k:{'fontSize':float(s),'lineHeight':float(l),'letterSpacing':float(ls),'fontWeight':w} for k,s,l,ls,w in re.findall(r"'([\w-]+)': \['([\d.]+)px', \{ lineHeight: '([\d.]+)px', letterSpacing: '([-\d.]+)px', fontWeight: '(\d+)' \}\]",raw)}
sp={'gutter-xs':4,'gutter-sm':8,'gutter-md':12,'gutter-lg':16,'gutter-xl':24,'section':24,'page-margin':16}
radii={'':12,'sm':8,'md':16,'lg':20,'xl':28,'full':9999}
styles=[]; styles_ids={}; unknown=collections.Counter(); nodes={}; actions={}; images={}; screenmeta={}
name_map=dict(zip('home_creator_workspace global_search smart_inbox source_folder_management content_library content_package_editor caption_studio media_downloader mediatools image_audio_tools lossless_video_editor video_merge video_re_export video_compression_conversion media_processing_queue media_export_result multi_account_manager tiktok_quick_account_switcher multi_account_publishing publishing_detail_confirmation content_planner channel_management automation_rule_builder backup_restoration settings_management privacy_android_permissions shared_overlays_sheets'.split(),'HomeWorkspace GlobalSearch SmartInbox SourceFolders ContentLibrary ContentPackageEditor CaptionStudio MediaDownloader MediaTools ImageAudioTools LosslessVideoEditor VideoMerge VideoReexport CompressConvert ProcessingQueue ExportResult AccountsManager TikTokAccountSwitcher MultiAccountPublishing PublishingDetail ContentPlanner ChannelManagement AutomationBuilder BackupRestore SettingsManagement PrivacyPermissions SharedOverlays'.split()))
def color(v):
 a=v.split('/'); c=colors.get(a[0]);
 if c and len(a)>1 and c.startswith('#'): return c+f'{round(float(a[1])*255/100):02x}'
 return c

def val(v):
 if v in sp:return sp[v]
 if v=='full':return '100%'
 if v=='auto':return 'auto'
 if v.startswith('['):
  v=v[1:-1]; return float(v[:-2]) if v.endswith('px') else v if v.endswith('%') else None
 if '/' in v:
  a,b=v.split('/');return f'{100*float(a)/float(b):g}%'
 try:return float(v)*4
 except:return None

def compile_style(cl,theme,base_text,tag):
 v={}; t=dict(base_text); grid=0; gradient={}; divide=None; lines=None; horizontal=False
 cs=[x for x in cl if ':' not in x]+([x[5:] for x in cl if x.startswith('dark:') and ':' not in x[5:]] if theme=='dark' else [])
 for c in cs:
  if c in ('flex','inline-flex'):v['flexDirection']='row'
  elif c=='flex-col':v['flexDirection']='column'
  elif c=='flex-1':v.update(flexGrow=1,flexShrink=1,flexBasis=0)
  elif c=='shrink-0':v['flexShrink']=0
  elif c=='flex-wrap':v['flexWrap']='wrap'
  elif c.startswith('items-'):v['alignItems']={'start':'flex-start','end':'flex-end','center':'center','stretch':'stretch'}[c[6:]]
  elif c.startswith('justify-'):v['justifyContent']={'start':'flex-start','end':'flex-end','center':'center','between':'space-between'}[c[8:]]
  elif c=='grid':v['flexDirection']='column'
  elif c.startswith('grid-cols-'):grid=int(c[-1])
  elif c.startswith('gap-'):v['gap']=val(c[4:])
  elif (m:=re.match(r'^(-?)(p[xytrbl]?|m[xytrbl]?|w|h|min-h|min-w|max-h|max-w|top|bottom|left|right|inset(?:-[xy])?)-(.+)$',c)):
   neg,k,x=m.groups(); z=val(x)
   if z is not None:
    if neg and isinstance(z,(int,float)):z=-z
    if k=='mx' and z=='auto':v['alignSelf']='center';continue
    prop={'w':'width','h':'height','min-h':'minHeight','min-w':'minWidth','max-w':'maxWidth','max-h':'maxHeight','p':'padding','m':'margin','px':'paddingHorizontal','py':'paddingVertical','mx':'marginHorizontal','my':'marginVertical','top':'top','bottom':'bottom','left':'left','right':'right'}
    if k in prop:v[prop[k]]=z
    elif k.startswith('inset'):
     for side in {'inset':['top','bottom','left','right'],'inset-x':['left','right'],'inset-y':['top','bottom']}[k]:v[side]=z
    else:v[('padding' if k[0]=='p' else 'margin')+{'t':'Top','b':'Bottom','l':'Left','r':'Right'}[k[1]]]=z
   elif x=='[calc(100%-24px)]':v.update(alignSelf='stretch',marginHorizontal=12)
  elif c.startswith('bg-gradient-to-'):gradient['direction']=c[15:]
  elif c.startswith(('from-','via-','to-')):
   k,x=c.split('-',1);gradient[k]=color(x)
  elif c.startswith('bg-') and color(c[3:]):v['backgroundColor']=color(c[3:])
  elif c.startswith('text-'):
   x=c[5:]
   if color(x):t['color']=color(x)
   elif x in fonts:t.update(fonts[x])
   elif x.startswith('['):t['fontSize']=val(x)
   elif x=='left':t['textAlign']='left'
  elif c.startswith('font-'):t['fontFamily']='JetBrains Mono' if c=='font-mono' else 'Be Vietnam Pro'
  elif c=='leading-tight':t['lineHeight']=round(t.get('fontSize',14)*1.25,1)
  elif c=='tabular-nums':t['fontVariant']=['tabular-nums']
  elif c=='truncate':lines=1
  elif c=='line-clamp-2':lines=2
  elif c=='rounded-t-xl':v.update(borderTopLeftRadius=28,borderTopRightRadius=28)
  elif c.startswith('rounded'):v['borderRadius']=radii.get(c[8:] if c.startswith('rounded-') else '',12)
  elif c=='border-t':v['borderTopWidth']=1
  elif c=='border-0':v['borderWidth']=0
  elif c.startswith('border-') and color(c[7:]):v['borderColor']=color(c[7:])
  elif c.startswith('ring-') and c[5:].isdigit():v['borderWidth']=int(c[5:])
  elif c.startswith('ring-') and color(c[5:]):v['borderColor']=color(c[5:])
  elif c=='divide-y':divide=True
  elif c.startswith('divide-') and color(c[7:]):divide=color(c[7:])
  elif c in ['absolute','fixed']:v['position']='absolute'
  elif c=='relative':v['position']='relative'
  elif c.startswith('z-'):v['zIndex']=int(c[2:])
  elif c=='overflow-hidden':v['overflow']='hidden'
  elif c=='overflow-x-auto':horizontal=True
  elif c.startswith('aspect-'):v['aspectRatio']=1 if c=='aspect-square' else 16/9
  elif c.startswith('shadow-'):
   n={'sm':1,'md':2,'lg':4,'xl':6,'2xl':8}.get(c[7:],2);v.update(elevation=n,shadowColor='#000000',shadowOpacity=0.09,shadowRadius=n*2,shadowOffset={'width':0,'height':n})
  elif c.startswith('opacity-'):v['opacity']=int(c[8:])/100
  elif c=='-translate-x-1/2':pass # resolved only on fixed shells / timeline absolute playhead approximate
  elif c in ['sticky','block','object-cover','object-contain','antialiased','text-pretty','ring-inset'] or c.startswith(('cursor-','transition-','duration-')):pass
  elif c in ['material-symbols-outlined','mode-tab','scope-chip','filter-chip','inbox-item','lib-card','pub-tab','state-panel','state-tab','sheet-scrim','copy-btn','copy-cap-btn','confirm-pub-btn','close-sheets','open-detail','open-edit-channel','rule-switch','perm-toggle','remove-folder-btn']:pass
  else:unknown[c]+=1
 # gradients fallback
 if gradient.get('from'):v['backgroundColor']=gradient['from']
 if v.get('borderWidth',0) and 'borderColor' not in v:v['borderColor']=colors[theme+'-outline-variant']
 if v.get('borderTopWidth') and 'borderColor' not in v:v['borderColor']=colors[theme+'-outline-variant']
 return {'view':v,'text':t,'grid':grid,'gradient':gradient,'divide':divide,'lines':lines,'horizontal':horizontal}

def style_id(pair):
 k=J(pair)
 if k not in styles_ids:styles_ids[k]=len(styles);styles.append(pair)
 return styles_ids[k]

def label(el):
 parts=[str(x).strip() for x in el.find_all(string=True) if not isinstance(x,Comment) and str(x).strip() and not any('material-symbols-outlined' in p.get('class',[]) for p in x.parents if isinstance(p,Tag))]
 return ' '.join(' '.join(parts).split())[:180] or ' '.join(el.stripped_strings)[:180]
def encode(el,screen,path,inherit,root_kind=None,extra=None):
 cl=el.get('class',[]); tag=el.name; icon='material-symbols-outlined' in cl
 id=el.get('id') or path; key=f'{screen}/{id}'; attrs={k:el[k] for k in ['id','aria-label','aria-selected','aria-pressed','aria-current','aria-controls','data-filter','data-state','data-status','data-mode','data-copy-target','data-copy-value','name','value','type'] if el.has_attr(k)}
 if key in nodes:key=f'{screen}/{path}'
 pairs={m:compile_style(cl,m,inherit[m],tag) for m in ['light','dark']}
 for m,p in pairs.items():
  v=p['view']
  if root_kind in ('header','footer','nav','main','modal'):
   for k in ['position','top','bottom','left','right','zIndex','maxWidth','minHeight','height'] if root_kind=='modal' else ['position','top','bottom','left','right','zIndex','maxWidth']:
    v.pop(k,None)
   if root_kind=='main':
    for k in ['flexGrow','flexShrink','flexBasis']:v.pop(k,None)
    v['paddingBottom']=16
   if root_kind=='nav':v.update(marginHorizontal=12,marginBottom=8,marginTop=8,width='auto',alignSelf='stretch',justifyContent='center')
   if root_kind=='footer':v.update(width='100%',alignSelf='stretch')
   if root_kind=='modal':v['flex']=1
  if extra: v.update(extra[m] if m in extra else extra)
  if tag in ('button','a'):
   if not v.get('flexDirection'):v.update(flexDirection='row',justifyContent='center',alignItems='center')
   if 'minHeight' not in v and 'height' not in v:v['minHeight']=32
  if icon:p['text'].pop('lineHeight',None)
  if tag=='img':
   v.setdefault('alignSelf','stretch') if v.get('width')=='100%' else None
   if 'height' not in v and 'aspectRatio' not in v:v['aspectRatio']=1.777 if v.get('width')=='100%' else 1
 sid=style_id(pairs)
 nodes[key]={'tag':tag,'classes':' '.join(cl),'label':label(el) if tag in ('button','a','input','textarea') else '', 'attrs':attrs,'style':sid,'hidden':el.has_attr('hidden')}
 if el.has_attr('data-design-text-token'):nodes[key]['token']=el['data-design-text-token']
 props=f'id={{{J(key)}}} s={{{sid}}}'
 if el.has_attr('hidden') and root_kind!='modal':props+=' hidden'
 if icon:
  nodes[key]['icon']=el.get_text(strip=True);return f'<Glyph {props} name={{{J(el.get_text(strip=True))}}} />'
 if tag=='img':
  images[key]={'url':el.get('src',''),'alt':el.get('alt','')};return f'<Picture {props} alt={{{J(el.get("alt",""))}}} fit="{"contain" if "object-contain" in cl else "cover"}" />'
 if tag in ['input','textarea']:
  if el.get('type') in ['checkbox','radio']:
   actions[key]={'kind':'choice','label':el.get('aria-label') or label(el.parent),'attrs':attrs};return f'<Choice {props} radio={{{str(el.get("type")=="radio").lower()}}} initial={{{str(el.has_attr("checked")).lower()}}} group={{{J(el.get("name",key))}}} />'
  initial=el.get('value',el.get_text() if tag=='textarea' else '')
  nodes[key]['sample']=initial;actions[key]={'kind':'input','label':el.get('aria-label',el.get('placeholder','')),'attrs':attrs};return f'<Field {props} placeholder={{{J(el.get("placeholder",""))}}} initial={{{J(initial)}}} multiline={{{str(tag=="textarea").lower()}}} keyboard={{{J("url" if el.get("type")=="url" else "default")}}} />'
 children=[x for x in el.children if not isinstance(x,Comment) and (isinstance(x,Tag) or str(x).strip())]
 if not children and 'sheet-scrim' not in cl and not (el.get('id') or '').endswith('-scrim'):return f'<V {props} />'
 textonly=all(isinstance(x,NavigableString) for x in children)
 if textonly and tag not in ('button','a') and 'sheet-scrim' not in cl and not (el.get('id') or '').endswith('-scrim'):
  text=' '.join(el.get_text().split());nodes[key]['sample']=text;return f'<T {props} value={{{J(text)}}} />'
 action=tag in ['a','button'] or 'sheet-scrim' in cl or (el.get('id') or '').endswith('-scrim')
 if action:
  destname=Path(el.get('href','')).stem if tag=='a' else ''
  if path.startswith('nav.') and label(el)=='Accounts':destname='AccountsManager'
  if el.get('aria-label')=='Open Quick Actions':destname=''
  # source links are suggestions only; connected host owns all navigation
  actions[key]={'kind':'press','label':el.get('aria-label') or label(el) or 'Dismiss overlay','target':destname if destname in name_map.values() else None,'attrs':attrs,'classes':' '.join(cl)}
  props+=f' label={{{J(actions[key]["label"])}}}'
  if destname in name_map.values():props+=f' target="{destname}"'
  if el.get('aria-selected')=='true' or el.get('aria-pressed')=='true' or el.get('aria-current')=='page':props+=' selected'
  comp='Action'
 else:comp='V'
 inner=[]
 for i,x in enumerate(children):
  pth=f'{path}.{i+1}'
  if isinstance(x,NavigableString):
   tx=' '.join(str(x).split()); tk=f'{screen}/{pth}'; tsid=style_id({m:{'view':{},'text':pairs[m]['text'],'grid':0,'gradient':{},'divide':None,'lines':pairs[m]['lines'],'horizontal':False} for m in pairs});nodes[tk]={'tag':'text','sample':tx,'style':tsid};inner.append(f'<T id={{{J(tk)}}} s={{{tsid}}} value={{{J(tx)}}} />')
  else:
   ex=None
   if i>0 and pairs['light']['divide']:
    ex={m:{'borderTopWidth':0.5,'borderColor':p['divide'] if isinstance(p['divide'],str) else colors[m+'-outline-variant']} for m,p in pairs.items()}
   inner.append(encode(x,screen,pth,{m:p['text'] for m,p in pairs.items()},extra=ex))
 return f'<{comp} {props}>\n'+ '\n'.join(inner)+f'\n</{comp}>'

for folder,screen in name_map.items():
 p=src/folder/'code.html'; soup=BeautifulSoup(p.read_text(),'html.parser'); root=soup.body.find('div',recursive=False); comps={}; modal=[]
 # Specification lists seven actions; HTML contains six. Reuse existing tile for seventh.
 if screen=='HomeWorkspace':
  qa=root.find(id='quick-actions-sheet'); grid=qa.select_one('.grid'); tile=copy.copy(grid.find_all('a',recursive=False)[4]); tile['href']='../media-tools/MediaTools.html'; tile.find('span',class_='material-symbols-outlined').string='layers'; tile.find_all('span')[-1].string='More MediaTools'; grid.append(tile)
 inherited={m:{'fontFamily':'Be Vietnam Pro','fontSize':14,'color':colors[m+'-on-surface']} for m in ['light','dark']}
 for t in root.find_all(recursive=False):
  if t.name=='script':continue
  kind=t.name if t.name in ['header','main','footer','nav'] else 'modal'
  path=kind if kind!='modal' else t.get('id','overlay')
  code=encode(t,screen,path,inherited,root_kind=kind)
  if kind=='modal':modal.append((path,code))
  else:comps[kind]=code
 default='dark' if screen=='LosslessVideoEditor' else 'light'
 screenmeta[screen]={'source':f'{folder}/code.html','defaultTheme':default,'overlays':[x[0] for x in modal]}
 if screen=='HomeWorkspace':
  for k,c in modal:
   if k=='quick-actions-sheet':
    (dest/'QuickActionsSheet.tsx').write_text("import React from 'react';\nimport {V,T,Action,Glyph,Overlay} from './primitives';\nexport function QuickActionsSheet(){return <Overlay id=\"QuickActions\">"+c+"</Overlay>;}\n")
  modal=[(k,c) for k,c in modal if k!='quick-actions-sheet']
 f=dest/'screens'/f'{screen}.tsx' 
 f.write_text("// Translated from Stitch: "+folder+"/code.html\nimport React from 'react';\nimport { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';\nexport function "+screen+"(){return (\n<Frame header={"+comps.get('header','null')+"} footer={"+comps.get('footer',comps.get('nav','null'))+"} dock={"+str('nav' in comps).lower()+"}>\n"+comps['main']+'\n'+''.join(f'<Overlay id="{screen}/{k}">{c}</Overlay>\n' for k,c in modal)+"</Frame>\n);}\n")
(dest/'styles.generated.ts').write_text('// Precompiled Stitch utilities; no runtime Tailwind or browser.\nexport const styles = '+json.dumps(styles,ensure_ascii=False,indent=None)+';\nexport const palette = '+J(colors)+' as const;\n')
(dest/'catalog.generated.ts').write_text('export const screens = '+J(screenmeta)+' as const;\nexport type ScreenId = keyof typeof screens;\nexport const actions = '+J(actions)+';\nexport const nodes = '+J(nodes)+';\n')
(out/'docs'/'image-references.json').write_text(json.dumps(images,ensure_ascii=False,indent=2))
(out/'docs'/'node-bindings.json').write_text(json.dumps(nodes,ensure_ascii=False,indent=2))
(out/'docs'/'action-map.json').write_text(json.dumps(actions,ensure_ascii=False,indent=2))
(dest/'screenRegistry.ts').write_text('\n'.join(f"import {{ {s} }} from './screens/{s}';" for s in name_map.values())+'\nexport const registry = {'+', '.join(name_map.values())+'};\n')
for p in src.glob('*.md'):shutil.copy2(p,out/'reference'/p.name)
(out/'docs'/'conversion-report.json').write_text(json.dumps({'screens':len(screenmeta),'nodes':len(nodes),'actionControls':len(actions),'imageReferences':len(images),'styleVariants':len(styles),'unmappedClasses':unknown,'screenMap':screenmeta},indent=2))
print(len(screenmeta),len(nodes),len(actions),len(images),len(styles),unknown)
