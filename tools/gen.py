import json, html, re, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))
partcol = {'I':'#087068','II':'#4038c8','III':'#7838e8','IV':'#c04008','V':'#b81038','VI':'#0068a0'}
parts, chapters, pats = [], [], []
cur_part = None
fix = lambda s: re.sub(r'\b([A-Z]) ([a-z])', r'\1\2', html.unescape(s)).replace('Pat terns','Patterns')
for b in d:
    if b['t'] == 'part':
        cur_part = b['roman']
        parts.append({'id': b['roman'], 'title': fix(b['title']), 'deck': fix(b['deck']), 'color': partcol[b['roman']]})
    elif b['t'] == 'chapter' and b['eyebrow'].startswith('CHAPTER'):
        n = int(b['eyebrow'].split()[1])
        chapters.append({'n': n, 'part': cur_part, 'title': fix(b['title']), 'lessons': [], 'bottom': ''})
    elif b['t'] == 'chapter':
        cur_part = None if not chapters else cur_part
    elif chapters and b['t'] == 'lesson' and chapters[-1]['n'] <= 26:
        chapters[-1]['lessons'].append(re.sub('<[^>]+>', '', html.unescape(b['html'])))
    elif chapters and b['t'] == 'bottom' and not chapters[-1]['bottom'] and chapters[-1]['n'] <= 26:
        chapters[-1]['bottom'] = re.sub('<[^>]+>', '', html.unescape(b['html']))
    elif b['t'] == 'pattern':
        pats.append({k: (html.unescape(b[k]) if isinstance(b[k], str) else [html.unescape(x) for x in b[k]])
                     for k in ['num','name','kind','what','practice','industry','use','watch','gain','pay','pairs']})
        pats[-1]['kind'] = pats[-1]['kind'].title().replace(' / ', ' / ')
        pats[-1]['ch'] = int(b['num'].split('.')[0])
FIX={'Mutual TLS (mTLS':'Mutual TLS (mTLS)','LATS Language Agent Tree Search)':'LATS (Language Agent Tree Search)','Finite State Machine FSM':'Finite State Machine (FSM)','DAGBased Execution':'DAG-Based Execution','SLOBased Operations':'SLO-Based Operations','Change Data Capture CDC':'Change Data Capture (CDC)','Two-Phase Commit 2PC':'Two-Phase Commit (2PC)','Memory Expiration TTL':'Memory Expiration (TTL)','Backend for Frontend BFF':'Backend for Frontend (BFF)','Model Context Protocol MCP':'Model Context Protocol (MCP)','Agent-to-Agent A2A Communication':'Agent-to-Agent (A2A) Communication','Small Language Model SLM Routing':'Small Language Model (SLM) Routing','Policy Enforcement Point PEP':'Policy Enforcement Point (PEP)','Policy Decision Point PDP':'Policy Decision Point (PDP)','Role-Based Access Control RBAC':'Role-Based Access Control (RBAC)','Attribute-Based Access Control ABAC':'Attribute-Based Access Control (ABAC)','Policy-Based Access Control PBAC':'Policy-Based Access Control (PBAC)'}
# drop appendix bottom (author bio) captured after ch26
for p in pats:
    p['name'] = re.sub(r'\b([A-Z]) ([a-z])', r'\1\2', p['name']); p['name']=FIX.get(p['name'],p['name']); p['pairs']=[FIX.get(x,x) for x in p['pairs']]
PUA=str.maketrans({'\ue081':' (','\ue082':')','\ue088':'-'})
for p in pats:
    for k,v in p.items():
        if isinstance(v,str): p[k]=re.sub(r'\s+([,.])',r'\1',re.sub('<[^>]+>','',re.sub('  +',' ',v.translate(PUA)))).replace('( ','(')
        elif isinstance(v,list): p[k]=[re.sub('  +',' ',x.translate(PUA)).replace('( ','(') for x in v]
    p['name']=FIX.get(p['name'],p['name']); p['pairs']=[FIX.get(x,x) for x in p['pairs']]
data = {'parts': parts, 'chapters': chapters, 'patterns': pats}
open(out, 'w').write('/* Generated from the manuscript (blocks.json) by gen.py. Do not edit by hand. */\nwindow.BOOK = ' + json.dumps(data, ensure_ascii=False, indent=0) + ';\n')
print(len(parts), len(chapters), len(pats))
