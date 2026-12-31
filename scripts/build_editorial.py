#!/usr/bin/env python3
"""Generate the published edition from the editorial manuscript and verified audio receipts."""
import argparse,csv,hashlib,json,re,html,io
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REV=ROOT/'acervo/revisao'
ED=ROOT/'editorial'
SOURCES=json.loads((ED/'fontes.json').read_text())
legacy=json.loads((ROOT/'dados.js').read_text().split('=',1)[1].strip().rstrip(';'))
old={c['id']:c for c in legacy['capitulos']}
with (ED/'catalogo.csv').open(encoding='utf-8-sig') as f: catalog=list(csv.DictReader(f,delimiter=';'))
catalog_titles={r['id']:r['titulo'] for r in catalog}
discursivas=json.loads((ED/'discursivas.json').read_text())
args=argparse.ArgumentParser()
args.add_argument('--check',action='store_true',help='Validate committed scripts, PDFs, and generated data')
args.add_argument('--pdf',action='store_true',help='Render PDFs (requires reportlab)')
opt=args.parse_args()
def put(path,value,always=False):
    path.parent.mkdir(parents=True,exist_ok=True)
    if opt.check and not always:
        if path.name=='audio-jobs.json' and path.exists() and path.read_text(encoding='utf-8')!=value:
            expected={j['id']:j for j in json.loads(path.read_text(encoding='utf-8'))}
            generated={j['id']:j for j in json.loads(value)}
            for cid,new in generated.items():
                old=expected.get(cid,{})
                if old!=new:
                    print(cid,{k:(old.get(k),v) for k,v in new.items() if old.get(k)!=v})
            print('Job order matches:', list(expected)==list(generated))
        assert path.is_file() and path.read_text(encoding='utf-8')==value, f'Outdated: {path.relative_to(ROOT)}; run python scripts/build_editorial.py'
    else: path.write_text(value,encoding='utf-8')
def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def rel(path): return path.relative_to(ROOT).as_posix()
def voice(t,extended=False):
    pronunciation={'MITRE ATT&CK':'Máitre Atéck','NIST':'Níst','CVE':'cê vê é','CVSS':'cê vê esse esse','KEV':'quév','EPSS':'ê pê esse esse','GAV':'gê a vê','API':'a pê i','KRI':'cá erre i','KPI':'cá pê i','SLA':'esse ele a','CMDB':'cê eme dê bê','CTI':'cê tê i','IOC':'i ó cê','SOC':'sóc','SIEM':'sím','SOAR':'sôar','EDR':'ê dê erre','NDR':'ene dê erre','XDR':'xis dê erre','STIX':'stícs','TAXII':'táxi','CSF':'cê esse efe','MFA':'eme efe a','TTP':'tê tê pê','RTO':'erre tê ó','RPO':'erre pê ó','SaaS':'sás','IAM':'i a eme'}
    if extended:
        pronunciation.update({'SSDF':'esse esse dê efe','BOLA':'bóla','SAST':'sást','DAST':'dást','SCA':'esse cê a','SBOM':'esse bê ó eme','CodeQL':'côud quiu él','SonarQube':'sonar quiúb','CI/CD':'cê i, cê dê','AI RMF':'a i, erre eme efe','STRIDE':'stráid','PQC':'pê quê cê','ML-KEM':'eme ele kém','ML-DSA':'eme ele dê esse a','SLH-DSA':'esse ele agá dê esse a','FIPS':'fíps','RSA':'erre esse a','ECC':'ê cê cê','HSM':'agá esse eme','KMS':'cá eme esse','MAC':'mác','PKCS':'pê cá cê esse','PAM':'pám','PIM':'pím','JIT':'jít','BIA':'bía','PCN':'pê cê ene','PRD':'pê erre dê','PPSI':'pê pê esse i','SISP':'síspe','PNSI':'pê ene esse i','PNCiber':'pê ene cíber','E-Ciber':'ê cíber','LGPD':'ele gê pê dê','ANPD':'a ene pê dê','IaaS':'iás','PaaS':'pás','CSPM':'cê esse pê eme','RBAC':'erre bac','CNI':'cê ene i','SCC':'esse cê cê','NAC':'nác','IDS':'i dê esse','IPS':'i pê esse','AD DS':'a dê, dê esse','DNS':'dê ene esse','GPO':'gê pê ó','OU':'ó u','DAC':'dác','DLP':'dê ele pê','PAD':'páde','PAR':'pár','RHEL':'erre él','FIPS 203':'fíps duzentos e três','FIPS 204':'fíps duzentos e quatro','FIPS 205':'fíps duzentos e cinco'})
    return re.sub(r'(?<!\w)('+'|'.join(re.escape(k) for k in sorted(pronunciation,key=len,reverse=True))+r')(?!\w)',lambda m:pronunciation[m.group()],t)
def pdf(c,path):
    import reportlab.rl_config
    reportlab.rl_config.invariant=1
    from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak
    from reportlab.lib import colors
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.lib.pagesizes import A4
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    font=ROOT/'assets/fonts/open-sans'
    for name,f in [('Open','OpenSans-Regular.ttf'),('OpenBold','OpenSans-Bold.ttf')]:
        pdfmetrics.registerFont(TTFont(name,str(font/f)))
    ink=colors.HexColor('#20352e'); green=colors.HexColor('#214e3c'); pale=colors.HexColor('#e6efe9')
    def style(n,size,lead,color=ink,font='Open',after=7):
        return ParagraphStyle(n,fontName=font,fontSize=size,leading=lead,textColor=color,spaceAfter=after)
    styles={'title':style('title',23,29,green,'OpenBold',10),'sub':style('sub',10,14,green,'OpenBold',10),'body':style('body',11,15.1),'small':style('small',8.4,11.4,ink,'Open',4),'head':style('head',15,19,green,'OpenBold',9),'cell':style('cell',9.5,12.5,ink,'Open',0),'ch':style('ch',9.5,12.5,colors.white,'OpenBold',0),'choice':style('choice',10,13.5,ink,'Open',4)}
    def p(t,k='body'):return Paragraph(html.escape(t),styles[k])
    def foot(canvas,doc):
        w,h=A4; canvas.setStrokeColor(pale); canvas.line(44,h-38,w-44,h-38); canvas.setFont('OpenBold',8); canvas.setFillColor(green); canvas.drawString(44,h-28,'BURRÃO PREGUIÇOSO  /  BACEN  /  EDIÇÃO 2'); canvas.setFont('Open',8); canvas.drawString(44,26,c['id']+'  ·  Material independente'); canvas.drawRightString(w-44,26,f'{doc.page}')
    flow=[p(c['id']+'  ·  '+c['angle'],'sub'),p(catalog_titles.get(c['id'],c['title']),'title'),p(c['title'],'sub'),p('Edital: '+c['subitens'],'small')]
    flow += [p(t) for t in c['paragraphs']]
    flow += [PageBreak(),p('Fixe o que aprendeu','head')]
    rows=[[p(x,'ch' if i==0 else 'cell') for x in row] for i,row in enumerate(c['visual'])]
    widths=[507/len(rows[0])]*len(rows[0])
    if len(widths)==2: widths=[174,333]
    table=Table(rows,colWidths=widths,repeatRows=1)
    table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),green),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,pale]),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),8),('RIGHTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6),('GRID',(0,1),(-1,-1),.35,pale)]))
    flow += [table,Spacer(1,14),p('Teste-relâmpago · questão autoral','head'),p(c['question'],'choice')]
    flow += [p(x,'choice') for x in c['choices']]
    flow += [Spacer(1,7),p('Resposta '+c['answer']+' — '+c['explanation'],'choice'),Spacer(1,8),p('Leituras de referência','head')]
    for name,url in c['sources']:
        flow.append(Paragraph('<a href="'+html.escape(url,quote=True)+'" color="#214e3c">'+html.escape(name)+'</a>',styles['small']))
    path.parent.mkdir(parents=True,exist_ok=True)
    SimpleDocTemplate(str(path),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=52,bottomMargin=44,title=c['id']+' — '+c['title'],author='Burrão Preguiçoso').build(flow,onFirstPage=foot,onLaterPages=foot)
chapters={}; jobs=[]; opens=set(); bodies=[]
for raw in re.split(r'^### ',(ED/'licoes.txt').read_text(),flags=re.M)[1:]:
    header,rest=raw.strip().split('\n',1)
    cid,angle,title,sub,refs=header.split('|')
    main,parts=rest.split('::visual\n'); visual,parts=parts.split('::questao\n'); q,v=parts.split('::voz\n')
    para=main.strip().split('\n\n'); rows=[r.split('|') for r in visual.strip().splitlines()]; qs=q.strip().splitlines()
    key,exp=qs[-1].split('|',1)
    assert len(qs)==7 and key in 'ABCDE' and all(x.startswith(chr(65+i)+') ') for i,x in enumerate(qs[1:6])),cid
    assert len(set(map(len,rows)))==1,cid
    assert cid not in chapters and para[0] not in opens,cid
    opens.add(para[0]); bodies.append(' '.join(para))
    script=REV/'roteiros'/f'{cid}-v2.txt'; pdfpath=REV/'pdf'/f'{cid}-v2.pdf'
    audio=REV/'audio'/f'{cid}-v2.mp3'; receipt=REV/'audio'/f'{cid}-v2.json'
    spoken=voice(main.strip()+'\n\n'+v.strip(),extended=not cid.startswith(('1','2')))+'\n'
    assert 220<=len(spoken.split())<=700,(cid,len(spoken.split()))
    put(script,spoken)
    sha=digest(script); ready=False; duration=None
    if audio.exists() and receipt.exists():
        rec=json.loads(receipt.read_text())
        ready=rec.get('script_sha256')==sha and rec.get('audio_sha256')==digest(audio) and rec.get('reviewed') is True and 60<=rec.get('duration_seconds',0)<=480
        if ready:duration=rec['duration_seconds']
    c=dict(id=cid,titulo=catalog_titles.get(cid,title),title=title,angle=angle,subitens=sub,paragraphs=para,visual=rows,question=qs[0],choices=qs[1:6],answer=key,explanation=exp,sources=[SOURCES[k] for k in refs.split(';')],roteiro=rel(script),pdf=rel(pdfpath),audio=rel(audio) if ready else None,duracao=duration)
    chapters[cid]=c
    jobs.append(dict(id=cid,revision=2,script=rel(script),script_sha256=sha,words=len(spoken.split()),output=rel(audio),receipt=rel(receipt),status='aprovado' if ready else 'pendente'))
    if opt.pdf:pdf(c,pdfpath)
    if opt.pdf: assert pdfpath.is_file(),f'Missing {pdfpath}: run --pdf'
assert len(chapters)>=20
# Questions are chapter consolidation, not new unseen exams.
exams=[]
for i in ('1','2','3','6','7','8','4','5','G1','G2','G3','G4'):
    group=[v for k,v in chapters.items() if (re.match(r'^(G\d+|\d+)',k).group(0)==i)]
    if not group: continue
    eid=f'bloco-0{i}-edicao-2' if not i.startswith('G') else f'gerais-{i.lower()}-edicao-2'
    questions=[]
    for n,c in enumerate(group,1):
        questions.append(dict(id=f'{eid}-q{n:02}',numero=n,enunciado=c['question'],alternativas=c['choices'],gabarito=c['choices'][ord(c['answer'])-65],comentario=c['explanation'],capitulo=c['id'],subitens=c['subitens'].split('; '),maximo=1))
    group_label={'G1':'Português','G2':'Inglês','G3':'Raciocínio lógico-matemático','G4':'Legislação e ética'}.get(i,f'Bloco {i}')
    case=legacy['simulados'][int(i)-1]['discursiva'] if i in ('1','2') else discursivas[i]
    exam=dict(id=eid,versao=1,titulo=f'{group_label} · Consolidação dos capítulos (edição 2)',questoes=questions,discursiva=case,arquivos={'simulado':f'acervo/revisao/simulados/{eid}.md','gabarito':f'acervo/revisao/simulados/{eid}-gabarito.md'})
    lines=[f"# {exam['titulo']}",'Reúne as questões autorais dos capítulos. A discursiva foi preservada da edição anterior.' if i in ('1','2') else 'Reúne as questões autorais dos capítulos e uma atividade escrita de aplicação.']
    for q in questions:lines.extend([f"## {q['numero']}. {q['enunciado']}",*q['alternativas'],''])
    lines.extend(['## Discursiva',exam['discursiva']['enunciado']])
    put(ROOT/exam['arquivos']['simulado'],'\n\n'.join(lines)+'\n')
    put(ROOT/exam['arquivos']['gabarito'],'\n\n'.join(['# Gabarito comentado']+[f"{q['numero']}. {q['gabarito']} — {q['comentario']}" for q in questions]+['## Discursiva',*exam['discursiva']['criterios']])+'\n')
    exams.append(exam)
practice=[dict(titulo='CNU 2025 · Bloco 4 · Tipo 1 · questão 33 (risco residual)',caderno='https://conhecimento.fgv.br/sites/default/files/concursos/b4401.pdf#page=12',gabarito='https://conhecimento.fgv.br/sites/default/files/concursos/cpnu2_gabarito_definitivo_2025.11.12_oficial_s13d85a4ds388.pdf#page=8'),dict(titulo='DATAPREV 2024 · Segurança Cibernética e Proteção de Dados — provas e gabaritos oficiais',caderno='https://conhecimento.fgv.br/concursos/dataprev24',gabarito='https://conhecimento.fgv.br/concursos/dataprev24')]
# Curated additional original caderno/gabarito references from the planning library.
for row in (ED/'planejamento-base.md').read_text().splitlines():
    if row.startswith('| ') and 'Caderno' in row and 'https://conhecimento.fgv.br/' in row and 'CNU 2025' not in row:
        links=re.findall(r'\((https://conhecimento\.fgv\.br/[^)]+)\)',row)
        if len(links)>=2:
            practice.append(dict(titulo=row.split('|')[1].strip(),caderno=links[0],gabarito=links[1]))
# Source catalog keeps the complete original planning order.
for row in catalog:
    cid=row['id']
    row['status']='edicao_2' if cid in chapters else 'edicao_1' if cid in old else 'planejado'
    row['subitem_edital_indicativo']=chapters[cid]['subitens'] if cid in chapters else row['subitem_edital_indicativo']
assert len(catalog)==len({r['id'] for r in catalog}) and set(chapters)==set(r['id'] for r in catalog)
out=io.StringIO(); writer=csv.DictWriter(out,fieldnames=list(catalog[0]),delimiter=';',lineterminator='\n');writer.writeheader();writer.writerows(catalog)
put(ED/'catalogo.csv',out.getvalue())
put(ED/'audio-jobs.json',json.dumps(jobs,ensure_ascii=False,indent=2)+'\n')
put(ROOT/'editorial.js','window.BACEN_EDITORIAL = '+json.dumps(dict(capitulos=chapters,simulados=exams,pratica=practice,totalPlanejado=len(catalog),ordem=[r['id'] for r in catalog]),ensure_ascii=False,indent=2)+';\n')
# Duplicate-sentence guard: detect inadvertent template repetition in prose, not standard headers.
seen={}
for cid,c in chapters.items():
    for sent in re.split(r'(?<=[.!?])\s+', ' '.join(c['paragraphs'])):
        if len(sent.split())>=12:
            canon=re.sub(r'\W+',' ',sent.lower()).strip()
            assert canon not in seen or seen[canon]==cid, f'Repeated sentence: {cid}, {seen.get(canon)}'
            seen[canon]=cid
print(f'{len(chapters)} chapters, {len(jobs)} audio jobs, {len(catalog)} catalog entries, {sum(j["status"]=="aprovado" for j in jobs)} approved audio.')
