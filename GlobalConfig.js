// 国内 DNS：明确直连，用于国内域名和代理节点域名
const domesticNameservers = [
  "https://dns.alidns.com/dns-query#DIRECT",
  "https://doh.pub/dns-query#DIRECT"
];

// 国外 DNS：明确经过“节点选择”，避免从当前网络直接连接
const foreignNameservers = [
  "https://1.1.1.1/dns-query#节点选择",
  "https://1.0.0.1/dns-query#节点选择"
];

// DNS 配置
const dnsConfig = {
  "enable": true,
  "listen": "0.0.0.0:1053",
  "ipv6": true,

  "use-system-hosts": false,
  "cache-algorithm": "arc",
  "prefer-h3": false,
  "respect-rules": true,

  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "fake-ip-filter-mode": "blacklist",

  "fake-ip-filter": [
    "+.lan",
    "+.local",
    "+.msftconnecttest.com",
    "+.msftncsi.com",
    "localhost.ptlogin2.qq.com",
    "localhost.sec.qq.com",
    "localhost.work.weixin.qq.com"
  ],

  // 引导解析：用于解析 doh.pub、dns.alidns.com 等 DNS 服务域名
  "default-nameserver": [
    "223.5.5.5",
    "119.29.29.29"
  ],

  // 默认查询走代理，国内域名由下方 policy 单独处理
  "nameserver": foreignNameservers,

  // 代理节点的域名必须独立直连解析，避免依赖尚未建立的代理
  "proxy-server-nameserver": domesticNameservers,

  // DIRECT 出口使用国内 DNS
  "direct-nameserver": domesticNameservers,
  "direct-nameserver-follow-policy": false,

  "nameserver-policy": {
    "geosite:private,cn,geolocation-cn": domesticNameservers,
    "geosite:google,youtube,telegram,gfw": foreignNameservers
  }
};

// 规则集通用配置
const ruleProviderCommon = {
  "type": "http",
  "format": "yaml",
  "interval": 86400
};

// 规则集配置
const ruleProviders = {
  "reject": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/reject.txt",
    "path": "./ruleset/loyalsoldier/reject.yaml"
  },
  "icloud": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/icloud.txt",
    "path": "./ruleset/loyalsoldier/icloud.yaml"
  },
  "apple": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/apple.txt",
    "path": "./ruleset/loyalsoldier/apple.yaml"
  },
  "academy": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://github.com/int233/clash-rules/raw/refs/heads/main/academy.txt",
    "path": "./ruleset/int233/academy.yaml"
  },
  "google": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/google.txt",
    "path": "./ruleset/loyalsoldier/google.yaml"
  },
  "proxy": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://github.com/int233/clash-rules/raw/refs/heads/main/proxy.txt",
    "path": "./ruleset/int233/proxy.yaml"
  },
  "download": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://github.com/int233/clash-rules/raw/refs/heads/main/download.txt", 
    "path": "./ruleset/int233/download.yaml"
  },
  "direct": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/direct.txt",
    "path": "./ruleset/loyalsoldier/direct.yaml"
  },
  "private": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/private.txt",
    "path": "./ruleset/loyalsoldier/private.yaml"
  },
  "gfw": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/gfw.txt",
    "path": "./ruleset/loyalsoldier/gfw.yaml"
  },
  "tld-not-cn": {
    ...ruleProviderCommon,
    "behavior": "domain",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/tld-not-cn.txt",
    "path": "./ruleset/loyalsoldier/tld-not-cn.yaml"
  },
  "telegramcidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/telegramcidr.txt",
    "path": "./ruleset/loyalsoldier/telegramcidr.yaml"
  },
  "cncidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/cncidr.txt",
    "path": "./ruleset/loyalsoldier/cncidr.yaml"
  },
  "lancidr": {
    ...ruleProviderCommon,
    "behavior": "ipcidr",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/lancidr.txt",
    "path": "./ruleset/loyalsoldier/lancidr.yaml"
  },
  "applications": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/applications.txt",
    "path": "./ruleset/loyalsoldier/applications.yaml"
  },
  "openai": {
    ...ruleProviderCommon,
    "behavior": "classical",
    "url": "https://fastly.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/OpenAI/OpenAI.yaml",
    "path": "./ruleset/blackmatrix7/openai.yaml"
  }
};

const rules  = [
  "DOMAIN-SUFFIX,ic.adobe.io,REJECT-DROP",
  "DOMAIN-REGEX,\\w{10}.adobe.io,REJECT-DROP",
  "DOMAIN-REGEX,\\w{10}.adobestats.io,REJECT-DROP",
  // Google服务
  "DOMAIN-SUFFIX,googleapis.cn,节点选择", 
  // Google静态资源
  "DOMAIN-SUFFIX,gstatic.com,节点选择", 
  // Google Play下载服务
  "DOMAIN-SUFFIX,xn--ngstr-lra8j.com,节点选择", 
  // Github 
  "DOMAIN-SUFFIX,github.com,节点选择",
  // Github Pages
  "DOMAIN-SUFFIX,github.io,节点选择", 
  // V2rayse节点工具
  "DOMAIN,v2rayse.com,节点选择", 
    // blackmatrix7 规则集
  "RULE-SET,openai,ChatGPT",
  // Loyalsoldier 规则集
  "RULE-SET,applications,全局直连",
  "RULE-SET,private,全局直连",
  "RULE-SET,reject,广告过滤",
  "RULE-SET,download,下载服务",
  // lan ip
  "GEOIP,LAN,全局直连,no-resolve",
  "GEOIP,CN,全局直连,no-resolve",
  "IP-CIDR,172.172.0.0/32,全局直连,no-resolve",
  "IP-CIDR,192.168.0.0/32,全局直连,no-resolve",
  "IP-CIDR,192.192.0.0/32,全局直连,no-resolve",
  "IP-CIDR,127.0.0.0/32,全局直连,no-resolve",
  "DOMAIN-KEYWORD,int0030.icu,全局直连,no-resolve",
  "DOMAIN-KEYWORD,int0030.xyz,全局直连,no-resolve",
  "DOMAIN-KEYWORD,145.ac.cn,全局直连,no-resolve",
  "DOMAIN-KEYWORD,ustc.edu.cn,全局直连,no-resolve",
  "DOMAIN-KEYWORD,ouc.edu.cn,全局直连,no-resolve",
  "DOMAIN-KEYWORD,ehall.ouc.edu.cn,全局直连,no-resolve",

  "RULE-SET,icloud,苹果服务",
  "RULE-SET,apple,苹果服务",
  "RULE-SET,academy,学术网站",
  "RULE-SET,google,谷歌服务",
  "RULE-SET,proxy,节点选择",
  "RULE-SET,gfw,节点选择",
  "RULE-SET,tld-not-cn,节点选择",
  "RULE-SET,direct,全局直连",
  "RULE-SET,lancidr,全局直连,no-resolve",
  "RULE-SET,cncidr,全局直连,no-resolve",
  "RULE-SET,telegramcidr,电报消息,no-resolve",

  // adobe
  // "DOMAIN-SUFFIX,ic.adobe.io,REJECT-DROP",
  // "DOMAIN-SUFFIX,adobe.io,REJECT-DROP",
  // "DOMAIN-SUFFIX,adobestats.io,REJECT-DROP",
  // "DOMAIN-SUFFIX,photo-api.adobe.io,REJECT-DROP",
  // "DOMAIN-REGEX,\\w{10}.adobe.io,REJECT-DROP",
  // "DOMAIN-REGEX,\\w{10}.adobestats.io,REJECT-DROP",
  // "DOMAIN-SUFFIX,services.adobe.com,REJECT-DROP",
  // "DOMAIN-SUFFIX,geo2.adobe.com,REJECT-DROP",
  // "DOMAIN-SUFFIX,adobe.com,REJECT-DROP",
  // "DOMAIN-SUFFIX,adobe.com,REJECT",
  // "DOMAIN-SUFFIX,www.adobe.com,REJECT",
  // "DOMAIN-SUFFIX,use.typekit.net,REJECT-DROP",
  
  // 爱发电
  "DOMAIN-SUFFIX,afdian.com,全局直连",
  
  // 其他规则
  "MATCH,漏网之鱼"
  ];

// 代理组通用配置
const groupBaseOption = {
  "interval": 0,
  "timeout": 3000,
  "url": "https://www.google.com/generate_204",
  "lazy": true,
  "max-failed-times": 3,
  "hidden": false
};


const fallbackCandidates = [
  "新加坡02TX-LB1",
  "新加坡[0.5]",
  "新加坡03-IEPL-TX(备用线路)"
];

// 程序入口
function main(config) {
  const proxyCount = config?.proxies?.length ?? 0;
  const proxyProviderCount =
    typeof config?.["proxy-providers"] === "object" ? Object.keys(config["proxy-providers"]).length : 0;
  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error("配置文件中未找到任何代理");
  }

  // 覆盖原配置中DNS配置
  // Preserve subscription DNS policies for proxy entry domains.
  // These resolvers must work before a proxy connection is available.
  const subscriptionNodeDnsPolicy = config.dns?.["proxy-server-nameserver-policy"] ?? {};
  const nodeDnsPolicy = Object.fromEntries(
    Object.entries(subscriptionNodeDnsPolicy).map(([domain, resolvers]) => [
      domain,
      (Array.isArray(resolvers) ? resolvers : [resolvers]).map((resolver) =>
        typeof resolver === "string" && /^https?:\/\//.test(resolver) && !resolver.includes("#")
          ? resolver + "#DIRECT"
          : resolver
      )
    ])
  );
  config["dns"] = {
    ...dnsConfig,
    "proxy-server-nameserver-policy": {
      ...nodeDnsPolicy,
      ...(dnsConfig["proxy-server-nameserver-policy"] ?? {})
    }
  };

  // 同一节点有多个入口 IP 时，并发尝试并采用先连通的连接。
  config["tcp-concurrent"] = true;

  // Only named subscription nodes participate in automatic health checks.
  const availableNodes = new Set((config.proxies ?? []).map((proxy) => proxy.name));
  const fallbackProxies = fallbackCandidates.filter((name) => availableNodes.has(name));
  const fallbackEnabled = fallbackProxies.length > 1;

  // 覆盖原配置中的代理组
  config["proxy-groups"] = [
    {
      ...groupBaseOption,
      "name": "节点选择",
      "type": "select",
      "default-selected": fallbackEnabled ? "故障转移" : "🇸🇬 新加坡节点",
      "proxies": ["🇸🇬 新加坡节点", "🇯🇵 日本节点", "🇺🇸 美国节点","延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg"
    },
    {
      ...groupBaseOption,
      "name": "🇹🇼 台湾节点",
      "type": "select",
      "include-all": true,
      "filter": "(?i)台|台湾|TW|Taiwan",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/tw.svg"
    },
    {
      ...groupBaseOption,
      "name": "🇭🇰 香港节点",
      "type": "select",
      "include-all": true,
      "filter": "(?i)港|香港|HK|Hong Kong",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/hk.svg"
    },
    {
      ...groupBaseOption,
      "name": "🇸🇬 新加坡节点",
      "type": "select",
      "include-all": true,
      "filter": "(?i)新|新加坡|SG|Singapore",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/sg.svg"
    },
    {
      ...groupBaseOption,
      "name": "🇯🇵 日本节点",
      "type": "select",
      "include-all": true,
      "filter": "(?i)日|日本|JP|Japan",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/jp.svg"
    },
    {
      ...groupBaseOption,
      "name": "🇺🇸 美国节点",
      "type": "select",
      "include-all": true,
      "filter": "(?i)美|美国|US|United States",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/us.svg"
    },
    {
      ...groupBaseOption,
      "name": "🌐 其他地区",
      "type": "select",
      "include-all": true,
      "filter": "(?i)^(?!.*(台|台湾|TW|Taiwan|港|香港|HK|Hong Kong|新|新加坡|SG|Singapore|日|日本|JP|Japan|美|美国|US|United States|群组|自动跳转官网)).*$",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/globe.svg"
    },
    {
      ...groupBaseOption,
      "name": "延迟选优",
      "type": "select",
      "include-all": true,
      "filter": "(?i)^(?!.*(群组|自动跳转官网)).*$",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/speed.svg"
    },
    {
      ...groupBaseOption,
      "name": "故障转移",
      "type": fallbackEnabled ? "fallback" : "select",
      "interval": fallbackEnabled ? 300 : 0,
      "lazy": false,
      "proxies": fallbackProxies.length ? fallbackProxies : ["🇸🇬 新加坡节点"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/ambulance.svg"
    },
    {
      ...groupBaseOption,
      "name": "负载均衡(散列)",
      "type": "select",
      "include-all": true,
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/merry_go.svg"
    },
    {
      ...groupBaseOption,
      "name": "负载均衡(轮询)",
      "type": "select",
      "include-all": true,
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/balance.svg"
    },
    {
      ...groupBaseOption,
      "name": "谷歌服务",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "全局直连", "🇸🇬 新加坡节点", "🇯🇵 日本节点", "🇺🇸 美国节点", ],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
    },
    {
      ...groupBaseOption,
      "name": "国外媒体",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "全局直连"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/youtube.svg"
    },
    {
      ...groupBaseOption,
      "name": "电报消息",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "全局直连"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/telegram.svg"
    },
    {
      ...groupBaseOption,
      "url": "https://chatgpt.com",
      "expected-status": "200",
      "name": "ChatGPT",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移","🇸🇬 新加坡节点", "🇯🇵 日本节点", "🇺🇸 美国节点", ],
      "filter": "AD|🇦🇩|AE|🇦🇪|AF|🇦🇫|AG|🇦🇬|AL|🇦🇱|AM|🇦🇲|AO|🇦🇴|AR|🇦🇷|AT|🇦🇹|AU|🇦🇺|AZ|🇦🇿|BA|🇧🇦|BB|🇧🇧|BD|🇧🇩|BE|🇧🇪|BF|🇧🇫|BG|🇧🇬|BH|🇧🇭|BI|🇧🇮|BJ|🇧🇯|BN|🇧🇳|BO|🇧🇴|BR|🇧🇷|BS|🇧🇸|BT|🇧🇹|BW|🇧🇼|BZ|🇧🇿|CA|🇨🇦|CD|🇨🇩|CF|🇨🇫|CG|🇨🇬|CH|🇨🇭|CI|🇨🇮|CL|🇨🇱|CM|🇨🇲|CO|🇨🇴|CR|🇨🇷|CV|🇨🇻|CY|🇨🇾|CZ|🇨🇿|DE|🇩🇪|DJ|🇩🇯|DK|🇩🇰|DM|🇩🇲|DO|🇩🇴|DZ|🇩🇿|EC|🇪🇨|EE|🇪🇪|EG|🇪🇬|ER|🇪🇷|ES|🇪🇸|ET|🇪🇹|FI|🇫🇮|FJ|🇫🇯|FM|🇫🇲|FR|🇫🇷|GA|🇬🇦|GB|🇬🇧|GD|🇬🇩|GE|🇬🇪|GH|🇬🇭|GM|🇬🇲|GN|🇬🇳|GQ|🇬🇶|GR|🇬🇷|GT|🇬🇹|GW|🇬🇼|GY|🇬🇾|HN|🇭🇳|HR|🇭🇷|HT|🇭🇹|HU|🇭🇺|ID|🇮🇩|IE|🇮🇪|IL|🇮🇱|IN|🇮🇳|IQ|🇮🇶|IS|🇮🇸|IT|🇮🇹|JM|🇯🇲|JO|🇯🇴|JP|🇯🇵|KE|🇰🇪|KG|🇰🇬|KH|🇰🇭|KI|🇰🇮|KM|🇰🇲|KN|🇰🇳|KR|🇰🇷|KW|🇰🇼|KZ|🇰🇿|LA|🇱🇦|LB|🇱🇧|LC|🇱🇨|LI|🇱🇮|LK|🇱🇰|LR|🇱🇷|LS|🇱🇸|LT|🇱🇹|LU|🇱🇺|LV|🇱🇻|LY|🇱🇾|MA|🇲🇦|MC|🇲🇨|MD|🇲🇩|ME|🇲🇪|MG|🇲🇬|MH|🇲🇭|MK|🇲🇰|ML|🇲🇱|MM|🇲🇲|MN|🇲🇳|MR|🇲🇷|MT|🇲🇹|MU|🇲🇺|MV|🇲🇻|MW|🇲🇼|MX|🇲🇽|MY|🇲🇾|MZ|🇲🇿|NA|🇳🇦|NE|🇳🇪|NG|🇳🇬|NI|🇳🇮|NL|🇳🇱|NO|🇳🇴|NP|🇳🇵|NR|🇳🇷|NZ|🇳🇿|OM|🇴🇲|PA|🇵🇦|PE|🇵🇪|PG|🇵🇬|PH|🇵🇭|PK|🇵🇰|PL|🇵🇱|PS|🇵🇸|PT|🇵🇹|PW|🇵🇼|PY|🇵🇾|QA|🇶🇦|RO|🇷🇴|RS|🇷🇸|RW|🇷🇼|SA|🇸🇦|SB|🇸🇧|SC|🇸🇨|SD|🇸🇩|SE|🇸🇪|SG|🇸🇬|SI|🇸🇮|SK|🇸🇰|SL|🇸🇱|SM|🇸🇲|SN|🇸🇳|SO|🇸🇴|SR|🇸🇷|SS|🇸🇸|ST|🇸🇹|SV|🇸🇻|SZ|🇸🇿|TD|🇹🇩|TG|🇹🇬|TH|🇹🇭|TJ|🇹🇯|TL|🇹🇱|TM|🇹🇲|TN|🇹🇳|TO|🇹🇴|TR|🇹🇷|TT|🇹🇹|TV|🇹🇻|TW|🇹🇼|TZ|🇹🇿|UA|🇺🇦|UG|🇺🇬|US|🇺🇸|UY|🇺🇾|UZ|🇺🇿|VA|🇻🇦|VC|🇻🇨|VN|🇻🇳|VU|🇻🇺|WS|🇼🇸|YE|🇾🇪|ZA|🇿🇦|ZM|🇿🇲|ZW|🇿🇼",
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/chatgpt.svg"
    },
    {
      ...groupBaseOption,
      "name": "微软服务",
      "type": "select",
      "proxies": ["全局直连", "节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
    },
    {
      ...groupBaseOption,
      "name": "学术网站",
      "type": "select",
      "proxies": ["全局直连", "节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "🇸🇬 新加坡节点", "🇯🇵 日本节点", "🇺🇸 美国节点", ],
      "icon": "https://github.com/int233/clash-rules/raw/refs/heads/main/icon/academy.svg"
    },
    {
      ...groupBaseOption,
      "name": "苹果服务",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "全局直连", "🇸🇬 新加坡节点", "🇯🇵 日本节点", "🇺🇸 美国节点", ],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/apple.svg"
    },
    {
      ...groupBaseOption,
      "name": "广告过滤",
      "type": "select",
      "proxies": ["REJECT", "DIRECT"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/bug.svg"
    },
      {
      ...groupBaseOption,
      "name": "下载服务",
      "type": "select",
      "proxies": ["DIRECT"],
      "icon": "https://api.iconify.design/mdi/download.svg?color=%234a90e2"
    },
    {
      ...groupBaseOption,
      "name": "全局直连",
      "type": "select",
      "proxies": ["DIRECT", "节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)"],
      "include-all": true,
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/link.svg"
    },
    {
      ...groupBaseOption,
      "name": "全局拦截",
      "type": "select",
      "proxies": ["REJECT", "DIRECT"],
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/block.svg"
    },
    {
      ...groupBaseOption,
      "name": "漏网之鱼",
      "type": "select",
      "proxies": ["节点选择", "延迟选优", "故障转移", "负载均衡(散列)", "负载均衡(轮询)", "全局直连"],
      "include-all": true,
      "icon": "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg"
    }
  ];

  // 覆盖原配置中的规则
  config["rule-providers"] = ruleProviders;
  config["rules"] = rules;

  // 返回修改后的配置
  return config;
}
