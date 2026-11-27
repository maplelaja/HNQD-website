from pathlib import Path
import re
import json
from zipfile import ZipFile
from lxml import etree
from PIL import Image, ImageChops
from pypdf import PdfReader

root=Path(__file__).resolve().parent.parent
md=root/'越南朋友走进中国_中越双语提纲_V1.0.md'
dx=md.with_suffix('.docx')
expected=[]
for line in md.read_text(encoding='utf-8').splitlines():
    line=line.strip()
    if not line: continue
    if line.startswith('|'):
        cells=[x.strip() for x in line.strip('|').split('|')]
        if all(re.fullmatch(r':?-+:?',x) for x in cells):continue
        line=''.join(cells)
    line=re.sub(r'^#{1,4}\s+','',line)
    line=re.sub(r'^-\s+','',line)
    line=re.sub(r'^\d+\.\s+','',line)
    line=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',r'\1',line)
    expected.append(line.replace('**',''))
with ZipFile(dx) as z:
    assert z.testzip() is None
    x=etree.fromstring(z.read('word/document.xml'))
    ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    actual=''.join(x.xpath('//w:body//w:t/text()',namespaces=ns))
    normalize=lambda s:re.sub(r'\s+','',s)
    assert normalize(''.join(expected))==normalize(actual),'Markdown and Word text differ'
    style=etree.fromstring(z.read('word/styles.xml'))
    assert not style.xpath('//w:pBdr',namespaces=ns),'Unexpected title border'
    assert len(re.findall(r'^#### \d{2} ',md.read_text(encoding='utf-8'),re.M))==52
    assert len(x.xpath('//w:tbl',namespaces=ns))==2

changed=[]
for i in range(1,17):
    a=Image.open(root/f'.work/render_final/page-{i}.png').convert('RGB')
    b=Image.open(root/f'.work/render_v1/page-{i}.png').convert('RGB')
    if a.size!=b.size or ImageChops.difference(a,b).getbbox():changed.append(i)
pdf=next((root/'.work/render_v1').glob('*.pdf'))
r=PdfReader(pdf)
report={'text_equivalence':True,'bilingual_article_headings':52,'tables':2,'pages':len(r.pages),'changed_pages_1_to_16':changed,'final_files':[str(md),str(dx)]}
(root/'.work/verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
