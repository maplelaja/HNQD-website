from pathlib import Path
import pypdfium2 as pdfium

root = Path(__file__).resolve().parent.parent
out = root / 'seo-trust-2026-11-21' / 'private-credential-review'
out.mkdir(exist_ok=True)
for name, label in [('越南和义观达律师事务所 设立许可证.pdf', 'firm'), ('刘锋越南律师执照.pdf', 'liu-vietnam')]:
    doc = pdfium.PdfDocument(root / '律所和律师证照' / name)
    for i, page in enumerate(doc):
        dest = out / f'{label}-{i+1}.png'
        page.render(scale=1.6).to_pil().save(dest)
        print(dest.name)
