from pathlib import Path
import re
import json
import unicodedata
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT = Path(__file__).resolve().parent.parent
MD = ROOT / '中国法律服务介绍_面向越南企业与企业家_越南语复核稿.md'
OUT = MD.with_suffix('.docx')
text = unicodedata.normalize('NFC', MD.read_text(encoding='utf-8'))
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.top_margin, sec.bottom_margin = Cm(2.0), Cm(2.0)
sec.left_margin, sec.right_margin = Cm(2.15), Cm(2.15)
sec.header_distance, sec.footer_distance = Cm(.85), Cm(.85)

for name in ['Normal', 'Title', 'Heading 1', 'Heading 2', 'List Bullet', 'List Number', 'Header', 'Footer']:
    s = doc.styles[name]
    s.font.name = 'Times New Roman'
    s.font.size = Pt(11.5)
    s.font.color.rgb = RGBColor(0,0,0)
    s.font.italic = False
    rp = s.element.get_or_add_rPr()
    f = rp.find(qn('w:rFonts'))
    if f is None:
        f=OxmlElement('w:rFonts'); rp.append(f)
    for key in ['ascii','hAnsi','cs','eastAsia']:
        f.set(qn('w:'+key),'Times New Roman')
    for key in ['asciiTheme','hAnsiTheme','cstheme','eastAsiaTheme']:
        f.attrib.pop(qn('w:'+key),None)
    lang=OxmlElement('w:lang');lang.set(qn('w:val'),'vi-VN');rp.append(lang)
    pf=s.paragraph_format
    pf.line_spacing=1.12
    pf.space_after=Pt(6)
    pf.widow_control=True
    wp=OxmlElement('w:wordWrap');wp.set(qn('w:val'),'0');s.element.get_or_add_pPr().append(wp)

for name,size,before,after in [('Title',23,0,13),('Heading 1',15,16,8),('Heading 2',12.5,12,6)]:
    s=doc.styles[name];s.font.size=Pt(size);s.font.bold=True
    p=s.paragraph_format;p.space_before=Pt(before);p.space_after=Pt(after)
    p.keep_with_next=True;p.keep_together=True;p.line_spacing=1.05
for name in ['List Bullet','List Number']:
    p=doc.styles[name].paragraph_format
    p.space_after=Pt(4);p.left_indent=Cm(.5);p.first_line_indent=Cm(-.4)
for border in list(doc.styles.element.iter(qn('w:pBdr'))):
    border.getparent().remove(border)

header=sec.header.paragraphs[0]
header.text='DỊCH VỤ PHÁP LÝ TẠI TRUNG QUỐC'
header.style='Header';header.runs[0].font.size=Pt(8)
footer=sec.footer.paragraphs[0];footer.alignment=WD_ALIGN_PARAGRAPH.RIGHT
footer.add_run('Bản rà soát  |  ')
field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE')
footer._p.append(field)
for run in footer.runs:run.font.size=Pt(9)

def inline(p,s):
    pat=r'(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))'
    for part in re.split(pat,s):
        if not part:continue
        if part.startswith('**') and part.endswith('**'):
            p.add_run(part[2:-2]).bold=True
        elif re.match(r'^\[.*\]\(.*\)$',part):
            label,url=re.match(r'^\[(.*?)\]\((.*?)\)$',part).groups()
            link=OxmlElement('w:hyperlink');link.set(qn('r:id'),doc.part.relate_to(url,RT.HYPERLINK,is_external=True))
            run=OxmlElement('w:r');prop=OxmlElement('w:rPr')
            col=OxmlElement('w:color');col.set(qn('w:val'),'1F4E79');prop.append(col)
            under=OxmlElement('w:u');under.set(qn('w:val'),'single');prop.append(under)
            run.append(prop);t=OxmlElement('w:t');t.text=label;run.append(t);link.append(run);p._p.append(link)
        else:p.add_run(part)

for line in text.splitlines():
    line=line.strip()
    if not line:continue
    if line.startswith('# '):
        p=doc.add_paragraph(style='Title');inline(p,line[2:])
    elif line.startswith('## '):
        p=doc.add_paragraph(style='Heading 1');inline(p,line[3:])
        if line.startswith('## Phụ lục'):p.paragraph_format.page_break_before=True
    elif line.startswith('### '):
        p=doc.add_paragraph(style='Heading 2');inline(p,line[4:])
    elif line.startswith('- '):
        p=doc.add_paragraph(style='List Bullet');inline(p,line[2:])
    elif re.match(r'^\d+\. ',line):
        p=doc.add_paragraph(style='List Number');inline(p,re.sub(r'^\d+\. ','',line))
    else:
        p=doc.add_paragraph();inline(p,line)

doc.core_properties.title='Dịch vụ pháp lý tại Trung Quốc dành cho doanh nghiệp và doanh nhân Việt Nam'
doc.core_properties.subject='Bản giới thiệu dịch vụ pháp lý bằng tiếng Việt để rà soát'
doc.core_properties.author=''
doc.core_properties.keywords='Việt Nam, Trung Quốc, dịch vụ pháp lý'
doc.save(OUT)

from zipfile import ZipFile
from lxml import etree
with ZipFile(OUT) as z:
    xml=etree.fromstring(z.read('word/document.xml'))
    ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    actual=[''.join(p.xpath('.//w:t/text()',namespaces=ns)) for p in xml.xpath('/w:document/w:body/w:p',namespaces=ns)]
expected=[]
for line in text.splitlines():
    if not line.strip():continue
    s=re.sub(r'^#{1,3} |^- |^\d+\. ','',line.strip())
    s=s.replace('**','')
    s=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',s)
    expected.append(s)
assert actual==expected, 'Markdown and Word text mismatch'
stats={'paragraphs':len(actual),'characters':len(text),'whitespace_words':len(text.split()),'text_equivalence':True,'markdown':str(MD),'word':str(OUT)}
(ROOT/'.work'/'vietnamese_services_verification.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(stats,ensure_ascii=False))
