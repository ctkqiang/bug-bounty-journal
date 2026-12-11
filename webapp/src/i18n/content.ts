import type { Locale } from './messages'

export interface CaseEnOverlay {
  title: string
  description: string
  country: string
  target?: string
  tags: Record<string, string>
  researcherQuote?: {
    quote: string
    points: string[]
  }
}

export const caseEnOverlays: Record<string, CaseEnOverlay> = {
  'cnvd-2026-13173': {
    title: 'QuestDB Unauthorized Access Vulnerability',
    description:
      'QuestDB HTTP API (port 9000) suffers from an authentication configuration failure allowing unauthenticated remote requests to bypass credential checks and query sensitive time-series data.',
    country: 'China',
    tags: {
      '未授权访问': 'Unauth Access',
      '安全测试': 'Security Audit',
      '中国': 'China'
    }
  },
  'kuaishou-api-leak': {
    title: 'Kuaishou Android Hardcoded API Keys & Transport Audit',
    description:
      'Static and dynamic analysis of Kuaishou Android APK revealed 8 hardcoded third-party service keys (Baidu Maps, AMap, OPPO Card, push SDKs) alongside plaintext HTTP endpoints and SSL hostname mismatches.',
    country: 'China',
    target: 'Kuaishou (com.smile.gifmaker)',
    tags: {
      '密钥泄露': 'Secret Exposure',
      '地图服务': 'Map SDK',
      '移动应用': 'Mobile App',
      '中国': 'China'
    }
  },
  'cyart-env-leak': {
    title: 'Cyart.net Exposed .env Configuration File',
    description:
      'Publicly accessible Laravel .env configuration exposed MySQL credentials, SMTP mail server secrets, Redis configuration, and third-party storage keys (indexed as CNVD-C-2025-175237).',
    country: 'China',
    tags: {
      '源码泄露': 'Config Exposure',
      'Web应用': 'Web App',
      '中国': 'China'
    }
  },
  'zeric-source-leak': {
    title: 'Zeric Ceramica Exposed .env & Security Header Audit',
    description:
      'Direct HTTP exposure of the Laravel .env configuration leaked database credentials, application keys, and API secrets alongside missing security headers and weak cookie attributes.',
    country: 'Lithuania',
    tags: {
      '源码泄露': 'Config Exposure',
      'Web应用': 'Web App',
      '立陶宛': 'Lithuania'
    }
  },
  'plugshare-api-leak': {
    title: 'PlugShare AWS Cognito & Stripe Credential Exposure',
    description:
      'Client-side bundle and environment file analysis uncovered exposed AWS Cognito pool identifiers and Stripe payment configuration tokens posing account and API abuse risks.',
    country: 'United States',
    tags: {
      '密钥泄露': 'Secret Exposure',
      '美国': 'United States'
    }
  },
  'zus-coffee-leak': {
    title: 'ZUS Coffee Flutter Mobile Source & Endpoint Exposure',
    description:
      'APK reverse engineering of ZUS Coffee revealed unobfuscated Flutter AOT artifacts, internal API routes, hardcoded third-party keys, and public WordPress REST user enumeration.',
    country: 'Malaysia',
    tags: {
      '源码泄露': 'Source Exposure',
      '敏感数据泄露': 'Sensitive Data',
      '马来西亚': 'Malaysia'
    }
  },
  'myjpj-data-leak': {
    title: 'MYJPJ Mobile App PII Log Leakage & PDPA Audit',
    description:
      'Official Malaysian Road Transport Department Flutter app printed citizen NRIC numbers, vehicle plates, residential addresses, and Bearer tokens to plaintext Android logcat, supplemented by a Laravel CVE-2021-3129 perimeter assessment.',
    country: 'Malaysia',
    tags: {
      'PDPA 违规': 'PDPA Compliance',
      '数据泄露': 'Data Exposure',
      '马来西亚': 'Malaysia'
    },
    researcherQuote: {
      quote: 'This application is a textbook compendium of preventable security failures…',
      points: [
        'Debug logging routines were shipped directly into production without sanitization.',
        'Plaintext logs exposed citizen IDs, home addresses, vehicle plates, and active Bearer tokens.',
        'Multiple core principles of Malaysia’s Personal Data Protection Act (PDPA 2010) were violated.'
      ]
    }
  }
}

export const skillCategoryEnTitles: Record<string, string> = {
  'programming-languages': 'Languages',
  'security-tools': 'Security Tools',
  'security-domains': 'Security Domains',
  'frameworks-platforms': 'Frameworks & Platforms',
  'cloud-infrastructure': 'Cloud & Infra'
}

export const skillNameEnMap: Record<string, string> = {
  'Web渗透': 'Web Pentesting',
  '移动安全': 'Mobile Security',
  '二进制漏洞': 'Binary Research',
  '逆向工程': 'Reverse Engineering',
  '云安全': 'Cloud Security',
  '社会工程学': 'Social Engineering',
  '红队评估': 'Red Teaming',
  '阿里云': 'Alibaba Cloud',
  '腾讯云': 'Tencent Cloud'
}

export interface IncidentEnOverlay {
  title: string
  description: string
  tags: string[]
  technicalDetails: { label: string; value: string }[]
  securityAnalysis?: string
  phases: {
    phase: string
    description: string
    listItems?: string[]
  }[]
  preventionGuide?: string[]
  summary: string
}

export const incidentEnOverlays: Record<string, IncidentEnOverlay> = {
  'etsy-phishing': {
    title: 'Etsy Phishing Site Counter-Operation',
    description:
      'An adversary deployed a spoofed Etsy payment-verification portal. Through rapid infrastructure profiling and psychological counter-engagement, the operator was pressured into taking the phishing site offline.',
    tags: ['Social Engineering', 'Counter-Phishing', 'Cloudflare', 'Express', 'OSINT'],
    technicalDetails: [
      { label: 'Phishing Domain', value: 'etsy.giving' },
      { label: 'Primary / Backup IPs', value: '104.21.16.232 (Primary) · 172.67.216.210 (Backup)' },
      { label: 'DNS Latency', value: '50 ms (114.114.114.114#53)' },
      { label: 'Stack & Proxy', value: 'Cloudflare CDN + Express (Node.js)' },
      { label: 'Registration Date', value: '2025-03-29 (addPeriod — freshly registered)' },
      { label: 'Registrar', value: 'Web Commerce Communications Limited (WebNic.cc)' },
      { label: 'WHOIS Privacy', value: 'WhoisProtection.cc privacy proxy' }
    ],
    securityAnalysis:
      'The operator relied on Cloudflare dual-IP proxying and WHOIS privacy shielding to obscure origin infrastructure, while the domain was registered just days earlier (addPeriod). This classic disposable-phishing footprint signaled strong fear of attribution—providing the exact psychological leverage used to neutralize the operation.',
    phases: [
      {
        phase: 'Phase 1: Infrastructure Reconnaissance',
        description:
          'Fingerprinted the phishing portal with WhatWeb and DNS/WHOIS queries, confirming an Express backend behind Cloudflare on the freshly registered etsy.giving domain.'
      },
      {
        phase: 'Phase 2: Psychological Counter-Engagement',
        description:
          'Engaged the operator through the phishing portal’s live support chat using high-confidence attribution pressure, breaking their operational composure.'
      },
      {
        phase: 'Phase 3: Complete Takedown',
        description:
          'Sustained psychological deterrence forced the operator to shut down the phishing service voluntarily; follow-up checks confirmed HTTP 404 across the domain.'
      }
    ],
    summary:
      'Demonstrates the defensive value of disciplined social-engineering counter-operations. By profiling adversary psychology without crossing unauthorized-intrusion boundaries, an active phishing campaign was dismantled before additional victims were harmed.'
  },
  'tng-scam': {
    title: 'TNG eWallet Impersonation Scam Advisory',
    description:
      'A real-world breakdown of a coercive law-enforcement impersonation scam targeting TNG eWallet users, detailing the three-step independent verification method that exposed the fraud with zero financial loss.',
    tags: ['Anti-Scam Advisory', 'TNG eWallet', 'Malaysia', 'Verification'],
    technicalDetails: [
      { label: 'Attack Vector', value: 'Law-enforcement impersonation · Fabricated money-laundering claim' },
      { label: 'Target Platform', value: "Touch 'n Go eWallet (Malaysia)" },
      { label: 'Social Tactics', value: 'PII intimidation (claimed ID & address) + artificial urgency' },
      { label: 'Outcome', value: 'Exposed via 3-way official verification; zero financial loss' }
    ],
    phases: [
      {
        phase: 'Phase 1: Coercive Call & Intimidation',
        description:
          'Received an unsolicited call from an individual impersonating law enforcement, alleging the TNG eWallet account was linked to money laundering and demanding immediate compliance.',
        listItems: [
          'Unsolicited call impersonating law enforcement alleging account involvement in a criminal probe.',
          'Repeatedly exaggerated urgency to prevent independent reflection or verification.',
          'Turned aggressive immediately upon any request for official credentials.',
          'Threatened to freeze all bank accounts and file criminal charges unless immediately obeyed.',
          'Claimed possession of personal ID number and home address to manufacture credibility.'
        ]
      },
      {
        phase: 'Phase 2: Three-Step Independent Verification',
        description:
          'Refused to operate inside the caller’s urgency loop and verified independently through three official channels:',
        listItems: [
          'Check 1: Called TNG eWallet’s official support hotline — confirmed the account was normal with zero flags.',
          'Check 2: Verified directly with Malaysian police — confirmed no such case existed in official records.',
          'Check 3: Proposed hanging up and calling back via official published numbers — the scammer hung up and blocked contact immediately.'
        ]
      }
    ],
    preventionGuide: [
      'Legitimate law-enforcement or financial agencies never demand fund transfers, "safe accounts", or OTP codes over the phone.',
      'Hang up on intimidating calls and verify independently through official websites or in-app support channels.',
      'For any alleged legal matter, visit a local police station in person rather than complying remotely.',
      'Preserve chat logs, phone numbers, and call recordings as evidence and report promptly to police.'
    ],
    summary:
      'Stay calm when confronted with high-pressure legal threats or callers claiming to hold your personal details. Independent multi-channel verification breaks every impersonation scam.'
  }
}

export const tutorialEnOverlays: Record<
  string,
  { title: string; category: string; duration: string; excerpt: string; content: string; tags: string[] }
> = {
  'baidu-dorking-advanced': {
    title: 'Advanced Search Engine Reconnaissance — Baidu Dorking',
    category: 'OSINT',
    duration: '2 Hours',
    excerpt:
      'Master advanced Baidu search operators from foundational syntax to multi-operator combinations for passive Chinese-web OSINT reconnaissance, complete with original PDF guide and PRC legal compliance.',
    content:
      'A structured field guide to passive open-source intelligence (OSINT) using Baidu’s search index. Covers core operators (site, inurl, intitle, filetype, cache), admin panel and sensitive document discovery patterns, defensive self-audit checklists, and China’s statutory cybersecurity boundaries.',
    tags: ['OSINT', 'Recon', 'Baidu Dorking', 'Pentesting']
  },
  'ssh-metasploit-guide': {
    title: 'SSH & Metasploit Controlled-Lab Field Guide',
    category: 'Pentesting',
    duration: '1.5 Hours',
    excerpt:
      'From SSH-2 authentication mechanics to Metasploit auxiliary scanners, isolated container lab setup, session pivoting, and production OpenSSH hardening best practices.',
    content:
      'Covers SSH protocol fundamentals, Metasploit SSH auxiliary modules, reproducible local lab environments, credential auditing, tunneling/pivoting concepts, and defensive hardening via key-only auth, fail2ban, and audit logging.',
    tags: ['SSH', 'Metasploit', 'Lab Guide', 'Hardening']
  }
}

export const blogEnOverlays: Record<string, { title: string; excerpt: string }> = {
  'questdb-auth-bypass': {
    title: 'QuestDB Authentication Bypass & SQL Injection Surface Analysis',
    excerpt:
      'Root-cause examination of QuestDB http.security=true authentication failures and multi-scenario verification using a Go PoC runner.'
  },
  'kuaishou-api-key-exposure': {
    title: 'Kuaishou Android APK Hardcoded API Key Audit',
    excerpt:
      'Reverse-engineering analysis of hardcoded map and push SDK credentials inside Android packages, assessing quota abuse and remediation.'
  },
  'myjpj-security-audit': {
    title: 'MYJPJ Mobile Security Audit: From Logcat Leakage to PDPA Compliance',
    excerpt:
      'Forensic breakdown of plaintext citizen PII and Bearer tokens in Flutter production logs alongside Malaysia PDPA 2010 violations.'
  },
  'etsy-phishing-counter': {
    title: 'Defensive Social Engineering: Dismantling an Active Etsy Phishing Portal',
    excerpt:
      'Step-by-step record of DNS/WHOIS profiling and psychological counter-engagement that forced etsy.giving offline.'
  },
  'plugshare-aws-stripe-leak': {
    title: 'PlugShare AWS Cognito & Stripe Credential Exposure Analysis',
    excerpt:
      'Evaluating client-side cloud identity pool and payment key leakage paths, risk impact, and credential rotation strategies.'
  },
  'cyart-env-exposure': {
    title: 'Cyart.net .env Exposure: From Recon to Full Infrastructure Risk',
    excerpt:
      'How a single misconfigured Laravel webroot exposes MySQL, Redis, SMTP, and object storage credentials.'
  },
  'awsgatekeeper-architecture': {
    title: 'AWSGateKeeper Architecture: Unifying Fragmented AWS Security Telemetry',
    excerpt:
      'Event-driven correlation across GuardDuty, Inspector, Security Hub, and SageMaker to compress MTTD/MTTR under 15 minutes.'
  },
  'rust-assembly-telemetry': {
    title: 'XiaoLaJiao: Memory-Safe High-Throughput Telemetry with Rust & x86_64 Assembly',
    excerpt:
      'Combining Tokio async I/O with SIMD x86_64 FFI hot paths to sustain 2.8 Gbps per core at sub-50μs latency.'
  },
  'nezha-cyber-llm-pentest': {
    title: 'NezhaSec: LLM Function-Calling Orchestration for Assisted Pentesting',
    excerpt:
      'Engineering a Bubble Tea TUI and deterministic Tool Schema to coordinate nmap, sqlmap, nuclei, and ffuf via DeepSeek.'
  },
  'malaysian-osint-anti-fraud': {
    title: 'MalaysianOSINT: Sub-80ms Pure-C Anti-Fraud Intelligence Aggregation',
    excerpt:
      'Building a lightweight GNU libmicrohttpd edge service integrating PDRM Semak Mule, SSPI, and federal court lookups.'
  },
  'redrtc-webrtc-signaling': {
    title: 'RedRTC: Zero-Dependency Pure-C WebRTC Signaling with RFC 6455 & epoll',
    excerpt:
      'Hand-crafted WebSocket framing and edge-triggered epoll delivering 10,000+ concurrent connections in a <200KB static binary.'
  },
  'mouniu-quantitative-finance': {
    title: 'MouNiu: Go + QuestDB Streaming Market Ingestion & Technical Indicator Engine',
    excerpt:
      'Sub-second sliding-window aggregation for MACD, RSI, Bollinger Bands, and TD Sequential across 50M+ daily ticks.'
  },
  'lqz-android-forensics': {
    title: 'LQZ: Android Digital Forensics with SQLite WAL & Freelist Recovery',
    excerpt:
      'Designing ADB logical extraction and SQLite transaction rollback carving with SHA-256 chain-of-custody HTML reporting.'
  },
  'awsight-mobile-cloud-ops': {
    title: 'AWSight: IAM-Aware Mobile Cloud Operations for AWS',
    excerpt:
      'React Native / Expo mobile governance for ECS, ECR, security groups, and embedded CloudShell with pre-flight IAM policy simulation.'
  }
}

export const complianceEnData = {
  principles: [
    {
      title: 'Good-Faith Disclosure & Minimal Verification',
      detail:
        'All verification stops at the minimum proof necessary to confirm a security defect. We never exfiltrate, modify, or exploit real user data, nor perform destructive or denial-of-service testing.'
    },
    {
      title: 'Full Sanitization & Privacy Hygiene',
      detail:
        'Every public dossier redacts live credentials, API keys, national IDs, personal contact details, and sensitive internal host identifiers before archival publication.'
    },
    {
      title: 'Coordinated Official Remediation',
      detail:
        'Critical and high-risk findings are reported promptly through CNVD (China National Vulnerability Database) or vendor Security Response Centers (SRC), with public writeups released only after remediation or responsible disclosure windows.'
    },
    {
      title: 'Strict Statutory Boundaries',
      detail:
        'All security research strictly abides by the PRC Cybersecurity Law, PRC Data Security Law, Personal Information Protection Law, and applicable regional frameworks such as Malaysia’s PDPA 2010.'
    }
  ],
  chapters: [
    {
      chapter: 'Chapter I',
      title: 'General Provisions',
      summary:
        'Enacted to regulate data processing activities, safeguard data security, promote lawful development and utilization of data, protect the legitimate rights of individuals and organizations, and uphold national sovereignty and security.',
      keyPoints: [
        'Defines lawful boundaries and baseline security duties for all data processing activities.',
        'Balances digital innovation with national security and citizen privacy protection.',
        'Applies domestically and to extraterritorial processing that harms national or citizen interests.'
      ]
    },
    {
      chapter: 'Chapter II',
      title: 'Data Security and Development',
      summary:
        'Coordinates development and security under a national big-data strategy, advancing resilient data infrastructure, security testing services, and trustworthy industry ecosystems.',
      keyPoints: [
        'Promotes secure, controllable data infrastructure and core security R&D.',
        'Encourages professional data-security evaluation, auditing, and certification services.',
        'Establishes standardized governance and self-regulation for data exchange markets.'
      ]
    },
    {
      chapter: 'Chapter III',
      title: 'Data Security Systems',
      summary:
        'Establishes a categorized and tiered data protection regime with strict safeguards for important and core national data, backed by risk assessment and emergency response mechanisms.',
      keyPoints: [
        'Implements tiered classification catalogues with heightened controls for important and core data.',
        'Builds unified risk assessment, incident reporting, and threat-information sharing channels.',
        'Mandates timely emergency response and notification when data-security incidents occur.'
      ]
    },
    {
      chapter: 'Chapter IV',
      title: 'Data Security Protection Obligations',
      summary:
        'Requires data processors to maintain lifecycle security management systems, continuously monitor risks, remediate vulnerabilities immediately, and collect data lawfully and fairly.',
      keyPoints: [
        'Mandates full-lifecycle security controls and staff accountability for data processors.',
        'Requires immediate remediation plus user and regulatory notification upon discovering defects or leaks.',
        'Obligates processors of important data to conduct periodic risk assessments and submit reports.'
      ]
    },
    {
      chapter: 'Chapter V',
      title: 'Security and Openness of Government Data',
      summary:
        'Advances e-government security, requiring state organs to collect, store, use, and open public data strictly within statutory authority while supervising contracted maintainers.',
      keyPoints: [
        'Restricts government data collection and usage strictly to statutory duties and procedures.',
        'Requires formal approval and ongoing security supervision for third-party system contractors.',
        'Promotes fair, equitable, and secure public access to open government datasets.'
      ]
    },
    {
      chapter: 'Chapter VI',
      title: 'Legal Liability',
      summary:
        'Establishes tiered administrative fines, rectification orders, license revocations, and criminal prosecution for organizations or individuals failing to fulfill data security duties or unlawfully obtaining data.',
      keyPoints: [
        'Substantial financial penalties and operational suspension for negligence causing major data leaks.',
        'Administrative or criminal liability for theft or unauthorized acquisition of protected data.',
        'Forms a complete statutory framework alongside the Cybersecurity Law, PIPL, and Criminal Law Arts. 285–286.'
      ]
    }
  ],
  frameworks: [
    {
      code: 'CNVD',
      name: 'China National Vulnerability Database',
      jurisdiction: 'China · CNCERT',
      summary:
        'National vulnerability submission, severity grading, and coordinated disclosure platform indexing multiple cases in this archive.'
    },
    {
      code: 'PDPA 2010',
      name: 'Personal Data Protection Act 2010',
      jurisdiction: 'Malaysia',
      summary:
        'Governs lawful consent, notice, security safeguards, and retention limits for cross-border mobile and enterprise compliance audits.'
    },
    {
      code: 'ISO/IEC 27001',
      name: 'Information Security Management System',
      jurisdiction: 'International · 2022',
      summary:
        'Lifecycle governance controls covering asset management, access control, cryptography, operations, and incident response.'
    },
    {
      code: 'OWASP Top 10',
      name: 'Web / API / Mobile Security Baseline',
      jurisdiction: 'Global Standard',
      summary:
        'Technical benchmark across OWASP ASVS, MASVS, and Top 10 risk categories for severity classification and fix verification.'
    }
  ]
}

export function localizeTag(tag: string, locale: Locale, caseId?: string): string {
  if (locale === 'zh') return tag
  if (caseId && caseEnOverlays[caseId]?.tags[tag]) {
    return caseEnOverlays[caseId].tags[tag]
  }
  const common: Record<string, string> = {
    '信息收集': 'OSINT',
    '渗透测试': 'Pentesting',
    '百度Dorking': 'Baidu Dorking',
    '红队': 'Red Team',
    '认证绕过': 'Auth Bypass',
    'SQL注入': 'SQLi',
    '逆向工程': 'Reverse Eng',
    'API密钥': 'API Keys',
    '快手': 'Kuaishou',
    '数据泄露': 'Data Leak',
    '马来西亚': 'Malaysia',
    '社会工程学': 'Social Eng',
    '钓鱼反制': 'Counter-Phishing',
    '密钥泄露': 'Secret Leak',
    '配置泄露': 'Config Leak',
    '安全治理': 'Governance',
    '网络安全': 'Network Sec',
    '高性能': 'High-Perf',
    'C语言': 'C',
    '反诈骗': 'Anti-Fraud',
    '情报分析': 'Intel',
    '嵌入式': 'Embedded',
    '量化金融': 'Quant',
    '技术指标': 'Indicators',
    '时序数据库': 'Time-Series',
    '流式计算': 'Streaming',
    '数字取证': 'Forensics',
    '电子证据': 'Evidence',
    '云运维': 'CloudOps',
    '移动应用': 'Mobile'
  }
  return common[tag] ?? tag
}
