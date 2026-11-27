from pathlib import Path
import pypdfium2 as pdfium

root = Path(__file__).resolve().parent.parent
out = root / 'seo-trust-2026-11-21' / 'private-credential-review'
out.mkdir(exist_ok=True)
for name, label in [('陈金林越南律师执业证.pdf', 'chen-vietnam'), ('陈金林中国律师执业证.pdf', 'chen-china'), ('越南律师事务所证执业证.pdf', 'firm-operation')]:
    doc = pdfium.PdfDocument(root / '律所和律师证照' / name)
    for i, page in enumerate(doc):
        dest = out / f'{label}-{i+1}.png'
        page.render(scale=1.7).to_pil().save(dest)
        print(dest.name)
