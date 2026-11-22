export type SeriesTopic = { id: string; title: string; description: string; slugs: string[] };
const chapters = (first: number, last: number) => Array.from({ length: last - first + 1 }, (_, index) => `chapter-${String(first + index).padStart(2, '0')}`);

export const seriesTopics: Record<string, SeriesTopic[]> = {
  'vietnam-tax': [
    { id: 'starting', title: '设立企业与搭建税务流程', description: '从经营事实、主体选择到税号后的日常动作，适合准备进入越南市场的团队。', slugs: chapters(0, 3) },
    { id: 'taxes', title: '交易、发票与主要税种', description: '按费用、利润、VAT、个人所得、境外付款及海关问题查找对应分析。', slugs: chapters(4, 15) },
    { id: 'structure', title: '集团资金、收购与商业模式', description: '结合关联交易、利润汇回、收购与制造、贸易、电商、工程模式阅读。', slugs: chapters(16, 23) },
    { id: 'control', title: '检查、争议与交接更新', description: '处理税务风险、供应商证据、救济选择和团队交接，维护判断依据。', slugs: chapters(24, 28) },
    { id: 'reference', title: '税种地图、工作底稿与练习', description: '用附录梳理事实和资料，再回到正文核对适用条件与版本。', slugs: ['appendix-01', 'appendix-02', 'appendix-03', 'appendix-04', 'epilogue'] },
  ],
  'vietnam-securities': [
    { id: 'foundation', title: '理解市场与选择融资主体', description: '从融资版图、监管体制到投资、公司架构与交易文件，先建立决策框架。', slugs: chapters(0, 8).filter(slug => !['chapter-02'].includes(slug)) },
    { id: 'credit', title: '银行融资、贸易融资与重组', description: '围绕贷款、银团、项目融资、供应链及债务重组寻找阅读入口。', slugs: chapters(10, 14) },
    { id: 'market', title: '上市、证券工具与投资管理', description: '涵盖公众公司、IPO、再融资、并购、债券、基金及风险转移。', slugs: chapters(15, 25) },
    { id: 'digital', title: '数字金融与新制度边界', description: '区分支付、沙盒、数据、数字资产与国际金融中心的具体制度和时点。', slugs: chapters(26, 30) },
    { id: 'execution', title: '组织交易、合规与争议', description: '从集团架构和项目治理，进入KYC、执法风险与争议解决。', slugs: chapters(31, 37) },
    { id: 'reference', title: '专题、选择矩阵与术语', description: '查阅专题与附录工具；使用矩阵前仍需回到正文确认适用前提。', slugs: ['chapter-38', 'topic-20615f35', 'topic-729bd7db', 'appendix-01', 'appendix-02', 'appendix-03', 'epilogue'] },
  ],
};
