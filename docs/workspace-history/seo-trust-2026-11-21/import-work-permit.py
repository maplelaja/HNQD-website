from pathlib import Path
from docx import Document
from docx.text.paragraph import Paragraph
from docx.table import Table
import json, hashlib, re

root = Path(__file__).resolve().parent.parent
src = next((root / 'VI频道').glob('Huong*.docx'))
doc = Document(src)
slugs = ['giay-to-va-lo-trinh', 'phan-loai-a-b-c', 'quy-trinh-va-ho-so', 'apostille-giay-to-viet-nam', 'rui-ro-tuyen-dung', 'thoi-gian-va-trach-nhiem', 'hau-qua-vi-pham', 'doi-chieu-va-hieu-dinh']
changes = []
def edit(text):
    original = text
    for before, after in [
        ('từ 90 ngày trở lên (không bao gồm 90 ngày)', 'trên 90 ngày'),
        ('từ 90 ngày trở lên', 'trên 90 ngày'),
        ('trên 30 ngày (bao gồm 30 ngày)', 'trên 30 ngày'),
        ('trên 30 ngày (gồm 30 ngày)', 'trên 30 ngày'),
        ('có hiệu lực trên 1 năm', 'có hiệu lực từ 1 năm trở lên'),
        ('trong 30 ngày trước khi hết hiệu lực', 'chậm nhất 30 ngày trước khi hết hiệu lực'),
        ('Từ năm 2026, nhiều địa phương áp dụng cách thắt chặt: người trên 60 tuổi xin mới loại B về nguyên tắc không được chấp nhận, việc gia hạn thường chỉ được một lần và không quá 1 năm, tiêu chuẩn như nhau với nam và nữ; một số nơi vẫn còn dư địa cho người đạt điểm nhưng đã thu hẹp rõ rệt.', 'Việc tiếp nhận hoặc gia hạn cho người trên 60 tuổi cần xác nhận với cơ quan tiếp nhận theo lộ trình cụ thể; không áp dụng một giới hạn gia hạn chung cho mọi địa phương.'),
        ('Từ năm 2026 nhiều địa phương thắt chặt độ tuổi loại B: người trên 60 tuổi xin mới về nguyên tắc không được chấp nhận, gia hạn thường chỉ một lần và không quá 1 năm; loại A không giới hạn tuổi.', 'Lộ trình thông thường của loại B có điều kiện tuổi; cần xác nhận việc tiếp nhận và gia hạn cho người trên 60 tuổi ở địa phương. Loại A không giới hạn tuổi theo tiêu chuẩn phân loại.'),
        ('; từ năm 2026 nhiều địa phương thắt chặt', '; xác nhận điều kiện cụ thể với cơ quan tiếp nhận'),
        ('trên 2 năm kinh nghiệm', 'ít nhất 2 năm kinh nghiệm'),
    ]: text = text.replace(before, after)
    if text != original: changes.append({'before': original, 'after': text})
    return text

chapters, intro = [], []
current = None
caption = None
table_count = 0
for child in doc.element.body:
    if child.tag.endswith('}p'):
        p = Paragraph(child, doc)
        t = p.text.strip()
        if not t: continue
        if p.style.name == 'Heading 1' or t.startswith('PHỤ LỤC A.'):
            current = {'slug': slugs[len(chapters)], 'title': t, 'blocks': []}
            chapters.append(current)
        elif t.startswith('Bảng '):
            caption = edit(t)
        elif current is None:
            intro.append(edit(t))
        else:
            current['blocks'].append({'type': 'heading' if p.style.name == 'Heading 2' else 'paragraph', 'text': edit(t)})
    elif child.tag.endswith('}tbl'):
        table = Table(child, doc)
        rows = [[edit(c.text.strip()) for c in row.cells] for row in table.rows]
        table_count += 1
        current['blocks'].append({'type':'table', 'caption': caption or f'Bảng {table_count}', 'rows': rows})
        caption = None

data = {'title': 'Hướng dẫn thị thực lao động và giấy phép lao động Trung Quốc cho công dân Việt Nam', 'basePath': '/vi/thi-thuc-lao-dong-trung-quoc', 'sourceUpdated': '2026-11-19', 'published': '2026-11-22', 'intro': intro[4:], 'chapters': chapters}
dest = root/'vietnamlawyers-site/.sites-checkout/content/china-work-permit-vi.json'
dest.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
audit = {'source': src.name, 'sha256': hashlib.sha256(src.read_bytes()).hexdigest(), 'chapterCount': len(chapters), 'tableCount': table_count, 'nonemptyParagraphCount': len([p for p in doc.paragraphs if p.text.strip()]), 'edits': changes}
(root/'seo-trust-2026-11-21/work-permit-import.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(json.dumps({k:v for k,v in audit.items() if k != 'edits'}, ensure_ascii=True))
