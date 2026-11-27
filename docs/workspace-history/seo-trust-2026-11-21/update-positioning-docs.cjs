const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const firm = path.join(root, 'vietnamlawyers-site/.sites-checkout');
const personal = path.join(root, 'vietnamlawyer-site/.sites-checkout');
function edit(file, transform) { const before = fs.readFileSync(file, 'utf8'); fs.writeFileSync(file, transform(before).replace(/\r\n/g, '\n')); }
function replaceOnce(text, before, after) { if (!text.includes(before)) throw Error('Expected text missing: ' + before.slice(0, 80)); return text.replace(before, after); }
const record = `

## 2026-11-22补充：四类客户定位与数据自主控制

状态：**文档已更新；本次未改页面代码、未重新部署。** 最新定位以 [POSITIONING.md](POSITIONING.md) 为准。AGENTS.md和README.md已加入维护入口，使后续工作首先核对受众；历史发布和测试数据不作为本次定位已在线实现的证明。

| 网站 / 语言 | 用户确认的目标客户与定位 |
| --- | --- |
| 律所 / 中文 | 在越南的中国企业家及其企业 |
| 律所 / 越南语 | 需要中国律师的越南企业家及其企业 |
| 个人 / 英文 | 欧美客户；AI enhanced legal counselor for your business in Vietnam |
| 个人 / 越南语 | 需要AI enhanced legal counselor solutions的客户；强调客户可以自主控制数据 |

个人越南语的主要内容与咨询动作应围绕AI法律顾问解决方案，律所、中国律师和中国指南链接只作辅助分流。数据自主控制是方案设计与交付的核心要求；访问权限、资料处理、存储保留、导出及删除方式应按实际方案说明，不把客户需求写成已经上线的技术功能。

后续页面实施与验收清单：个人越南语首屏、主要CTA、栏目排序、标题描述与数据控制说明；核对各项数据控制能力的证据及适用范围。该清单当前为待复核／实施，不能复用上一批的9项或39项测试结果宣称已经完成。

SEO skill准备：固定采用“域名—语言—客户—需求—价值主张—咨询动作—证据—状态”的输入清单；四类受众分别规划关键词与内容，不把两个越南语频道合并，也不机械互译两站。对客户数据控制的承诺执行证据核对，区分设计目标、可选方案、已验证能力和正式发布。

本次验证范围：文档定位一致性、引用路径、Markdown格式及Git差异；本次为文档变更，无需重复网站构建或浏览器回归。GitHub同步状态以实际推送结果为准。
`;
edit(path.join(personal, 'SEO.md'), text => {
  text = replaceOnce(text, '英文面向国际／欧美企业客户；主题按用户最新指示统一为 **AI enhanced Legal counselor for your business in Vietnam**。', '英文面向欧美客户，尤其是在越南开展业务的企业与决策者；最新定位为 **AI enhanced legal counselor for your business in Vietnam**（此前已发布主题中的Legal首字母大写保留为历史记录）。');
  text = replaceOnce(text, '介绍法律AI能力，并把越南企业寻找中国律师、具体法律服务及中国工作签证资料链接至律所越南语频道。两个域名的身份和用途清楚区分。', '目标客户是需要 **AI enhanced legal counselor solutions** 的越南语客户，强调**客户可以自主控制数据**。主要内容和咨询路径围绕AI法律顾问解决方案；寻找中国律师、律所服务及中国工作签证资料仅为辅助分流。具体数据控制能力以实际方案和验证结果为准。');
  text = replaceOnce(text, '## 本次落实', '## 前一发布批次落实（以下为历史上线记录）');
  return text + record;
});
edit(path.join(firm, 'SEO.md'), text => {
  text = replaceOnce(text, '### 2.1 两类客户与两条内容路径', '### 2.1 律所两类客户与两条内容路径');
  text = replaceOnce(text, '2026-11-16，网站所有者确认：', '2026-11-16确认，2026-11-22再次明确：完整的两站四类客户定位见 [POSITIONING.md](POSITIONING.md)。下表仅描述律所网站，个人网站越南语以AI增强法律顾问方案及客户自主控制数据为核心。');
  return text + record;
});
for (const [repo, title, focus] of [
  [personal, 'vietnamlawyer.ai — Franc Liu', '英文面向欧美客户，主题为 **AI enhanced legal counselor for your business in Vietnam**。越南语面向需要AI增强法律顾问解决方案的客户，强调客户可以自主控制数据；律所链接作为辅助分流。'],
  [firm, 'vietnamlawyers.ai — 律所网站', '中文服务在越南的中国企业家；越南语服务需要中国律师的越南企业家。两个频道按不同客户需求组织内容。']
]) {
  edit(path.join(repo, 'README.md'), text => `# ${title}\n\n## 当前定位与维护入口\n\n${focus}\n\n2026-11-22用户确认的完整要求见 [POSITIONING.md](POSITIONING.md)。开始任何维护前阅读 [AGENTS.md](AGENTS.md)，实施和发布状态见 [SEO.md](SEO.md)。以下保留原有技术说明；原模板描述不构成业务定位或功能已经启用的证明。\n\n---\n\n` + text);
}
edit(path.join(firm, 'PROJECT_CONTEXT.md'), text => replaceOnce(text, '# Project Context', '# Project Context\n\n## Current audience requirements — 2026-11-22\n\nRead [POSITIONING.md](POSITIONING.md) and [AGENTS.md](AGENTS.md) before every change. The firm serves Chinese entrepreneurs in Vietnam in Chinese, and Vietnamese entrepreneurs needing Chinese lawyers in Vietnamese. The separate personal site serves Western clients in English under “AI enhanced legal counselor for your business in Vietnam”; its Vietnamese audience needs AI-enhanced legal counselor solutions with client control over data. Cross-links to the firm are secondary for that personal Vietnamese journey. Data-control claims must match verified capabilities and agreed solution scope. This update changes documentation only; previous production records below do not verify implementation of this new clarification.'));
console.log('Updated both SEO ledgers, README entry points and firm project context.');
