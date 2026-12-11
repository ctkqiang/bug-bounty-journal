import type { Incident } from '@/models/Incident'

export const incidents: Incident[] = [
  {
    id: 'etsy-phishing',
    title: 'Etsy 钓鱼网站反制实录',
    date: '2025-04-01',
    description:
      '攻击者通过伪造 Etsy 支付验证页面进行钓鱼攻击，安全团队通过情报研判与社会工程学心理反制，迫使攻击者主动下线钓鱼站点。',
    originalUrl: '../hacking/incident/20250401-etsy.html',
    imageAsset: 'assets/hack/截屏2025-04-02 下午6.37.39.png',
    tags: ['社会工程学', '钓鱼反制', 'Cloudflare', 'Express', 'OSINT'],
    technicalDetails: [
      { label: '钓鱼域名', value: 'etsy.giving' },
      { label: '主 / 备 IP', value: '104.21.16.232 (主) · 172.67.216.210 (备)' },
      { label: 'DNS 响应延迟', value: '50 ms (114.114.114.114#53)' },
      { label: '防护与框架', value: 'Cloudflare CDN + Express (Node.js)' },
      { label: '域名注册时间', value: '2025年3月29日（addPeriod 新注册期）' },
      { label: '域名注册商', value: 'Web Commerce Communications Limited (WebNic.cc)' },
      { label: 'WHOIS 保护', value: 'WhoisProtection.cc 隐私保护服务' }
    ],
    dnsQuery: `$ dig etsy.giving
;; ANSWER SECTION:
etsy.giving.    32    IN    A    172.67.216.210
etsy.giving.    32    IN    A    104.21.16.232

;; Query time: 50 msec
;; SERVER: 114.114.114.114#53`,
    securityAnalysis:
      '攻击者试图借助 Cloudflare 双 IP 代理隐藏真实源站，并通过 WhoisProtection.cc 掩盖注册人身份。结合域名仅在 2025 年 3 月 29 日新注册（处于 addPeriod 状态）这一典型短期钓鱼基础设施特征，可判断对方对溯源与身份暴露存在强烈顾虑——这成为后续心理反制的关键突破口。',
    phases: [
      {
        phase: '第一阶段：情报收集',
        color: 'pearl',
        description:
          '使用 WhatWeb 与 DNS / WHOIS 工具测绘目标基础设施，确认站点运行在 Express 框架之上并由 Cloudflare 代理，域名 etsy.giving 为刚注册数日的新域。',
        images: [
          {
            src: 'assets/hack/截屏2025-04-02 下午6.37.39.png',
            caption: '攻击者伪造的 Etsy 支付验证钓鱼页面现场取证'
          }
        ]
      },
      {
        phase: '第二阶段：心理反制',
        color: 'cinnabar',
        description:
          '通过钓鱼站内嵌客服对话通道切入，以高确信度的溯源施压与情绪化反制话术击穿攻击者的心理防线，迫使其暴露并陷入恐慌。',
        images: [
          {
            src: 'assets/hack/截屏2025-04-02 下午6.47.54.png',
            caption: '与钓鱼站运营者通过在线客服通道进行对抗交锋'
          },
          {
            src: 'assets/hack/WechatIMG77.jpg',
            caption: '攻击者在心理反制下情绪失控的现场记录',
            note: '注：图片已进行适当脱敏与裁剪处理以符合专业规范'
          }
        ],
        dialogues: [
          { speaker: '攻击者', text: 'Чортава памры, памры, памры', isAttacker: true },
          { speaker: '我方', text: '（我已经获取了他的日志和摄像头照片）Is this you?', isAttacker: false },
          { speaker: '我方', text: 'Why are you doing this?', isAttacker: false },
          { speaker: '我方', text: 'Seriously you need to get a real job', isAttacker: false },
          { speaker: '攻击者', text: 'f*** ******* *** ***** china!', isAttacker: true },
          { speaker: '攻击者', text: '**** ** mama', isAttacker: true }
        ]
      },
      {
        phase: '第三阶段：成功瓦解',
        color: 'bronze',
        description:
          '持续的心理威慑使攻击者担心真实位置与日志被进一步曝光，最终主动关闭钓鱼服务。复测页面返回 404 状态，钓鱼基础设施彻底失效。',
        images: [
          {
            src: 'assets/hack/截屏2025-04-02 下午6.48.40.png',
            caption: '反制成功后目标钓鱼站点下线并返回 404 错误'
          }
        ]
      }
    ],
    summary:
      '本案例展示了社会工程学在主动防御与反制中的实战价值。通过基础设施情报画像精准把握攻击者的心理弱点，在不触碰非法入侵边界的前提下瓦解了一个正在运行的钓鱼站点，避免了更多用户蒙受资金损失。'
  },
  {
    id: 'tng-scam',
    title: 'TNG 数字钱包诈骗警示',
    date: '2025-05-28',
    description:
      '真实还原冒充执法部门针对 TNG eWallet 用户的精准恐吓诈骗全过程，详解三重官方核查识破骗局的实战经验与防骗指南。',
    originalUrl: '../hacking/incident/20250528-tngscam.html',
    imageAsset: 'assets/hack/tng.jpg',
    tags: ['诈骗警示', 'TNG eWallet', '马来西亚', '反诈核查'],
    technicalDetails: [
      { label: '诈骗手法', value: '冒充执法部门 · 虚构洗黑钱涉案恐吓' },
      { label: '目标平台', value: 'Touch \'n Go eWallet (马来西亚)' },
      { label: '社工特征', value: '信息恐吓（声称掌握身份证与住址）+ 紧迫施压' },
      { label: '处置结果', value: '三重核验识破骗局，零财产损失' }
    ],
    phases: [
      {
        phase: '第一阶段：可疑来电与话术施压',
        color: 'cinnabar',
        description:
          '接到自称执法部门的陌生来电，对方声称 TNG eWallet 账号涉嫌洗黑钱并要求立即配合调查，全程通过高密度的恐吓与时间压迫制造紧张氛围。',
        images: [
          {
            src: 'assets/hack/tng.jpg',
            caption: '骗子诱导受害人配合所谓“案件调查”的聊天记录截图'
          }
        ],
        listItems: [
          '陌生号码来电，自称执法部门人员，声称 TNG eWallet 账号涉案',
          '对方反复强调案情极其严重，催促立即在线配合调查',
          '提出身份核实请求后，对方语气骤然转为强硬并持续施压',
          '威胁若不配合将冻结名下所有银行账户并面临刑事指控',
          '骗子声称已掌握个人敏感信息，包括身份证号与家庭住址以增强可信度'
        ]
      },
      {
        phase: '第二阶段：三重独立验证识破骗局',
        color: 'pearl',
        description:
          '拒绝在对方控制的话术节奏内做出任何操作，转而通过官方独立通道逐项核实，彻底拆穿骗局：',
        listItems: [
          '第一重验证：直接致电 TNG eWallet 官方客服热线，确认账户状态完全正常、无涉案冻结记录',
          '第二重验证：前往马来西亚警方核查，警方官方系统查无此案',
          '第三重验证：明确提出挂断后通过官方号码回电沟通，对方立即挂断电话并拉黑联系方式'
        ]
      }
    ],
    preventionGuide: [
      '任何官方或执法机构都不会通过电话要求转账、提供安全账户或索要短信验证码。',
      '遇到自称执法或金融机构的陌生来电，务必挂断并通过官方网站或 App 内公布的独立渠道核实。',
      '涉及所谓刑事案件或法律纠纷，应直接前往当地警局当面咨询确认，切勿轻信远程恐吓。',
      '第一时间保存聊天记录、来电号码与录音等完整证据，及时向警方与反诈平台报案。'
    ],
    summary:
      '遇到陌生恐吓来电务必保持冷静，切勿被对方紧迫话术与“掌握隐私信息”的心理暗示迷惑。真正的执法人员绝不会通过电话威胁冻结账户或索要钱财。坚持独立渠道多方核查、留证报警，是阻断电信诈骗最有效的防线。'
  }
]
