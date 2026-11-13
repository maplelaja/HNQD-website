import assert from 'node:assert/strict';
const response=await fetch('https://vietnamlawyers.ai/team',{signal:AbortSignal.timeout(30000)});
assert.equal(response.status,200);
const html=await response.text();
for(const text of ['理解中国企业，也理解在越南如何真正运行。','<h2>谭海东</h2>','资深保函专家 · 融资高级顾问','国际保函业务面向赴越及出海工程企业','查看专家及国际保函业务介绍','/images/tan-haidong.jpg','/services/international-guarantees'])assert.ok(html.includes(text),text);
assert.doesNotMatch(html,/理解中国企业，也理解越南如何真正运行|瀛东|Winglobal/);
console.log('Live team page: HTTP 200; all 8 content checks passed.');
