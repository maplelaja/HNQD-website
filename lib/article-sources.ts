export type ArticleSource = {
  label: string;
  href: string;
  purpose: string;
};

export const articleSources = {
  workPermit: [
    {
      label: "越南政府：219/2025/NĐ-CP号法令（越文）",
      href: "https://vanban.chinhphu.vn/?pageid=27160&docid=214840",
      purpose: "第7—9条用于核对工作许可豁免及相应确认、通知程序；第18—19条用于核对许可申请材料与岗位资格证明。签证和居留仍须另查对应规则。",
    },
    {
      label: "越南内务部关于短期外籍员工手续的公开答复（越文）",
      href: "https://chinhsachonline.chinhphu.vn/thu-tuc-doi-voi-lao-dong-nuoc-ngoai-lam-viec-ngan-han-85107.htm",
      purpose: "结合答复中的具体事实，理解短期工作、集团内部调动与许可路径之间的区别；不能将个案答复直接用于所有派驻安排。",
    },
  ],
  laborRules: [
    {
      label: "越南政府：《劳动法典》45/2019/QH14（越文原法及附件）",
      href: "https://vanban.chinhphu.vn/?pageid=27160&docid=198540",
      purpose: "第118—121条涉及劳动内规的内容、意见征询、登记与效力；第122条涉及纪律程序，第127条涉及纪律处分中的禁止行为。应同时核对后续修订及实施文件。",
    },
    {
      label: "越南政府公报：《劳动法典》125/VBHN-VPQH合并文本（越文PDF）",
      href: "https://congbaocdn.chinhphu.vn/CongBaoCP/CongBao/2025/9/46083/58726-1-1309-1310.pdf#page=52",
      purpose: "便于对照第118—127条原文。合并文本用于查阅，不替代对原法、修订文件、生效日期及主管机关现行权限的核对。",
    },
  ],
  investment: [
    {
      label: "越南政府公报：《投资法》143/2025/QH15（越文）",
      href: "https://congbao.chinhphu.vn/van-ban/luat-so-143-2025-qh15-468703.htm",
      purpose: "第26条用于核对需要及不需要投资登记证的情形；第51—52条用于核对生效、旧法替代与过渡安排。具体项目还须查阅实施文件和行业规则。",
    },
  ],
  officialLookup: [
    {
      label: "越南政府法律文件系统（越文）",
      href: "https://vanban.chinhphu.vn/",
      purpose: "按文号、制定机关与日期查阅原文、附件和实施文件；适合从具体业务问题出发建立法源清单。",
    },
    {
      label: "越南国家法律数据库（越文）",
      href: "https://vbpl.vn/",
      purpose: "用于进一步核对法规及相关文件。方法性文章中的管理清单并不表示所有项目适用同一套法定义务。",
    },
  ],
} satisfies Record<string, ArticleSource[]>;
