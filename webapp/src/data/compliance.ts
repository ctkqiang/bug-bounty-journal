export interface LegalChapter {
  chapter: string
  title: string
  icon: string
  summary: string
  keyPoints: string[]
}

export interface ComplianceFramework {
  code: string
  name: string
  jurisdiction: string
  summary: string
}

export const dataSecurityLawChapters: LegalChapter[] = [
  {
    chapter: '第一章',
    title: '总则',
    icon: 'fas fa-book',
    summary:
      '制定本法是为了规范数据处理活动，保障数据安全，促进数据开发利用，保护个人、组织的合法权益，维护国家主权、安全和发展利益。',
    keyPoints: [
      '明确数据处理活动的合法边界与安全底线',
      '统筹数据开发利用与国家安全、个人隐私保护',
      '适用范围涵盖境内数据处理及损害国家与公民权益的境外处理活动'
    ]
  },
  {
    chapter: '第二章',
    title: '数据安全与发展',
    icon: 'fas fa-chart-line',
    summary:
      '国家统筹发展和安全，实施大数据战略，推进数据基础设施建设。支持数据提升公共服务智能化水平，研究数据技术，培育相关产业体系。',
    keyPoints: [
      '推进安全可控的数据基础设施与技术研发体系',
      '鼓励数据安全检测评估、认证等专业安全服务健康发展',
      '建立健全数据交易管理制度与行业自律规范'
    ]
  },
  {
    chapter: '第三章',
    title: '数据安全制度',
    icon: 'fas fa-shield-halved',
    summary:
      '建立数据分类分级保护制度，对重要数据和国家核心数据加强管理。构建风险评估、应急处置、审查等一系列数据安全机制。',
    keyPoints: [
      '实施数据分类分级保护，明确重要数据目录与核心数据严格管理制度',
      '建立集中统一、高效权威的数据安全风险评估、报告与信息共享机制',
      '完善数据安全应急处置机制，发生安全事件及时响应与通报'
    ]
  },
  {
    chapter: '第四章',
    title: '数据安全保护义务',
    icon: 'fas fa-user-shield',
    summary:
      '数据处理者需建立安全管理制度，加强风险监测，报告风险评估情况。数据收集要合法正当，数据交易中介服务机构应履行审核义务。',
    keyPoints: [
      '开展数据处理活动应当依照法律、法规建立全流程数据安全管理制度',
      '发现数据安全缺陷、漏洞等风险时，应当立即采取补救措施并依法告知用户与主管部门',
      '重要数据处理者须定期开展风险评估并向有关主管部门报送评估报告'
    ]
  },
  {
    chapter: '第五章',
    title: '政务数据安全与开放',
    icon: 'fas fa-landmark',
    summary:
      '国家推进电子政务建设，国家机关应依法收集、使用、存储和公开政务数据。构建政务数据开放平台，推动数据开放利用。',
    keyPoints: [
      '国家机关履行法定职责收集使用数据须遵循权限范围与程序规范',
      '委托他人建设维护电子政务系统应严格审批并监督受托方履行安全保护义务',
      '在保障安全前提下公正、公平、便民地推进政务数据依法开放'
    ]
  },
  {
    chapter: '第六章',
    title: '法律责任',
    icon: 'fas fa-gavel',
    summary:
      '对不履行数据安全保护义务的组织和个人，以及违反相关规定的行为，设定了不同程度的罚款、责令整改、吊销执照等处罚措施，构成犯罪的依法追究刑事责任。',
    keyPoints: [
      '未履行数据安全保护义务导致大量数据泄露等严重后果的，面临高额罚款与停业整顿',
      '窃取或以其他非法方式获取数据，构成违反治安管理或犯罪的，依法追究行政或刑事责任',
      '与《网络安全法》《个人信息保护法》《刑法》第 285/286 条形成完整法律约束闭环'
    ]
  }
]

export const responsibleDisclosurePrinciples: { title: string; detail: string }[] = [
  {
    title: '善意披露与最小化验证',
    detail:
      '所有漏洞验证仅以证明安全缺陷存在为限，绝不窃取、篡改、下载或利用真实用户的业务数据，亦不对生产系统发起拒绝服务或破坏性操作。'
  },
  {
    title: '全程脱敏与隐私保护',
    detail:
      '所有公开案例报告中的真实凭证、API 密钥、身份证件号、个人联系方式与内部主机细节均已进行严格脱敏，确保研究透明度与隐私保护并重。'
  },
  {
    title: '官方渠道协同修复',
    detail:
      '发现高危及重大安全隐患后，第一时间通过 CNVD（国家信息安全漏洞共享平台）或厂商官方安全应急响应渠道（SRC）提交详细报告，并在确认修复或合理披露窗口期后再行整理公开。'
  },
  {
    title: '严格恪守法律红线',
    detail:
      '所有渗透测试、源码审计与红队评估严格遵守《中华人民共和国网络安全法》《数据安全法》《个人信息保护法》及目标司法辖区（如马来西亚 PDPA 2010）法律法规。'
  }
]

export const complianceFrameworks: ComplianceFramework[] = [
  {
    code: 'CNVD',
    name: '国家信息安全漏洞共享平台',
    jurisdiction: '中国 · CNCERT',
    summary: '遵循国家级漏洞报送、分级评估与协同处置流程，本库已收录多项经 CNVD 编号确认的漏洞研究。'
  },
  {
    code: 'PDPA 2010',
    name: '马来西亚个人数据保护法',
    jurisdiction: '马来西亚',
    summary: '涵盖合法性原则、告知与选择、安全保护原则与数据保留限制，为跨境移动应用合规审计提供法理依据。'
  },
  {
    code: 'ISO/IEC 27001',
    name: '信息安全管理体系标准',
    jurisdiction: '国际标准 · 2022',
    summary: '覆盖资产安全、访问控制、密码学管理、运维安全与事件响应等全生命周期治理控制项。'
  },
  {
    code: 'OWASP Top 10',
    name: 'Web / API / Mobile 安全基线',
    jurisdiction: '全球社区标准',
    summary: '以 OWASP ASVS、MASVS 与 Top 10 风险分类作为漏洞严重度定级与修复验证的技术基准。'
  }
]
