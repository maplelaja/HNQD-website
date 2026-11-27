const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout');
const edit=(file,fn)=>{const p=path.join(root,file);fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')))};
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
for(const file of [...walk(path.join(root,'app')),...walk(path.join(root,'components'))].filter(f=>f.endsWith('.tsx')&&!f.endsWith('SiteImage.tsx'))){
 let s=fs.readFileSync(file,'utf8');
 if(s.includes('<img')){s='import { SiteImage } from "@/components/SiteImage";\n'+s.replace(/<img\b/g,'<SiteImage');
  if(file.includes('professionals')||file.includes('chuyen-gia')) s=s.replace('<SiteImage ', '<SiteImage loading="eager" fetchPriority="high" ');
  if(file.endsWith(path.join('vi','page.tsx')))s=s.replace(/<SiteImage /g,'<SiteImage loading="eager" sizes="(max-width: 768px) 42vw, 180px" ');
 }
 // These existing columns are headings, metadata or contact CTAs, not standalone complementary landmarks.
 s=s.replace(/<aside\b/g,'<div').replace(/<\/aside>/g,'</div>');
 fs.writeFileSync(file,s);
}
edit('components/SiteHeader.tsx',s=>s.replace('    <>\n','    <header className="site-header">\n').replace('    <>\r\n','    <header className="site-header">\r\n').replace('      <header className="site-header">','').replace('    </>','').replace('<span>{site.vietnameseName}</span>','<span lang="vi">{site.vietnameseName}</span>').replace('<strong>越南和义观达</strong>','<strong lang="zh-CN">越南和义观达</strong>').replace('<small>HNQD VIETNAM LAW FIRM</small>','<small lang="en">HNQD VIETNAM LAW FIRM</small>').replace(/<Link /g,'<Link prefetch={false} '));
edit('components/SiteFooter.tsx',s=>s.replace(/<Link /g,'<Link prefetch={false} '));
edit('app/globals.css',s=>s.replace('--gold-light: #ecd8b8;','--gold-light: #fff0d7;\n  --gold-text: #80551c;').replace(/(\.language-nav a:hover,[\s\S]*?color:) var\(--gold\)/,'$1 var(--gold-text)').replace(/(\.proof-grid article > span\s*\{\s*color:) var\(--gold\)/,'$1 var(--gold-text)').replace(/(\.stage-row__number\s*\{\s*color:) var\(--gold\)/,'$1 var(--gold-text)').replace(/(\.fact-card span\s*\{\s*color:) var\(--gold\)/,'$1 var(--gold-text)').replace(/(\.service-detail-card > span\s*\{\s*color:) var\(--gold\)/,'$1 var(--gold-text)').replace(/(\.insight-card--featured > p:not\(\.card-tag\)\s*\{\s*color:) [^;]+;/,'$1 #ffffff;').replace(/(\.cta-band__inner > div:last-child > p\s*\{\s*color:) [^;]+;/,'$1 #ffffff;').replace(/(\.footer-bottom p\s*\{\s*color:) [^;]+;/,'$1 #a7b1bd;').replace(/(\.footer-bottom p[\s\S]*?font-size:) 9px;/,'$1 .75rem;')+'\n/* Reflow and visible controls in forced-color modes. */\n@media (forced-colors: active) {\n  .button { border: 1px solid ButtonText; }\n  .mobile-menu summary span { background: ButtonText; }\n  a:focus-visible, summary:focus-visible { outline: 2px solid Highlight; outline-offset: 3px; }\n}\n');
for(const file of ['app/layout.tsx','lib/seo.ts'])edit(file,s=>'import shareImage from "@/lib/share-image.json";\n'+s.replace(/`\$\{origin\}\/og\.png`/g,'`${origin}${shareImage.url}`').replace(/`\$\{SITE_ORIGIN\}\/og\.png`/g,'`${SITE_ORIGIN}${shareImage.url}`'));
edit('public/_headers',s=>s.replace('/images/*\n  Cache-Control: public, max-age=3600, must-revalidate\n\n',''));
console.log('Applied presentation, semantics and image component changes.');
