// The directory uses the same English terms for display and search.
const englishToolText = (() => {
  const key = 'AndyIPTest:language';
  const words = {
    "只想分享浏览器隐私工具，必须先查 IP 吗？": "Can I share the browser privacy list without an IP lookup?",
    "无需查询。选择「浏览器隐私」即可看到 BrowserLeaks、Pixelscan、AmIUnique 和 Cover Your Tracks 四个入口。": "No lookup is needed. Browser privacy lists BrowserLeaks, Pixelscan, AmIUnique and Cover Your Tracks.",
    "分类链接只包含分类名，省略 IP、搜索词和收藏。打开外部工具将访问第三方网站。": "The category link omits IP addresses, searches and saved tools. Following a tool link visits a third-party site.",
    "只核对目录名称即可，无需启动检测或打开第三方网站。": "Stop after checking the list. No tests or third-party visits are needed.",
    "只看浏览器隐私目录": "View the privacy list",
    "AI 导读": "AI guide",
    "示例 JSON": "Example JSON",
  "咨询提纲 · 规划远程团队的 AI 协作": "Brief · Plan a remote AI workflow",
  "如需 AI 工作流咨询，可先与 Andy 确认目标、交付和费用。使用本站无需咨询。": "For optional AI workflow consulting, agree on goals, deliverables and fees with Andy first. The site is free to use.",
  "编辑咨询提纲": "Edit your brief",
  "只在本页编辑。请勿填入密码、地址或内部资料。复制后可自行发给微信 AIPMAndy。": "Edited only on this page. Omit passwords, addresses and internal data. Copy and send it yourself to AIPMAndy on WeChat.",
  "复制提纲": "Copy brief",
  "查看咨询流程 ↗": "How consultations work ↗",
  "链接只含工具分类，不含 IP、搜索词或收藏。": "Shares a category only. No IP, search or favorites.",
  "复制分类链接": "Copy category link",
  "还没有收藏工具": "No saved tools yet",
  "查看全部工具，按工具名称旁的收藏按钮即可添加。收藏仅保存在当前浏览器中。": "Show all tools and choose Save beside a tool’s name. Favorites stay in this browser.","模糊结果":"Blur results","显示结果":"Show results",
  "微信": "WeChat",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "微信号": "WeChat ID",
  "复制": "Copy",
  "复制微信号": "Copy WeChat ID",
  "已复制": "Copied",
  "已选中": "Selected",
  "请手动复制": "Select and copy",
  "复制微信号 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "星觉科技": "Company site",
  "个人官网 ↗": "Personal site ↗",
  "联系": "Contact",
  "问题反馈": "Feedback",
  "回到顶部 ↑": "Back to top ↑",
  "主导航": "Main navigation",
  "跳至正文": "Skip to content",
  "分享": "Share",
  "复制链接": "Copy link",
  "复制失败，请手动选中复制": "Copy manually",
  "复制链接失败，请手动复制": "Select the link to copy it",
  "已复制链接": "Link copied",
  "手动复制": "Copy manually",
  "切换到深色模式": "Switch to dark mode",
  "切换到浅色模式": "Switch to light mode",
  "切换深浅色模式": "Toggle theme",
  "深色": "Dark",
  "浅色": "Light",
  "全部": "All",
  "免费开源": "Free and open source",
  "联系作者": "Contact",
  "咨询与服务": "Consulting",
  "关于作者": "About Andy",
  "本次请求的公网 IP": "Public IP for this request",
  "等待检测": "Waiting",
  "未检测": "Not checked",
  "当前尚未发起检测": "No lookup has been sent",
  "检测我的公网 IP": "Check my public IP",
  "仅点击检测后发起请求：先访问 ipwho.is，失败时回退 ipify；两者均会看到该次请求的出口 IP。浏览器环境信息不会被本项目上传。": "Only a click starts a request to ipwho.is, with ipify as fallback. Each service contacted sees your public IP. Browser details stay on this page.",
  "IP 归属地": "IP location",
  "基于数据库估计": "Database estimate",
  "运营商 / 组织": "Network provider",
  "可能因 API 缺失": "May be unavailable",
  "本机浏览器时区": "Local time zone",
  "设备自报": "Browser reported",
  "浏览器首选语言": "Preferred language",
  "重要：": "Limits",
  "单次公网 IP 查询无法判断 DNS / WebRTC 是否泄漏，也不能证明“IP 纯净”。后两类问题需要单独检测，多源评分也只适合排查，不代表任何平台的风控结论。": "A single lookup cannot establish DNS or WebRTC exposure or guarantee a clean IP. Use separate checks. Reputation scores are independent estimates.",
  "IPv4 / IPv6 分开检测": "Check IPv4 and IPv6",
  "分别请求两个专用域名，查看两种协议的出口。某一项失败只代表本次查询没有成功，不能直接认定网络不支持该协议。": "Compare the address returned by each endpoint. A failed response alone cannot establish whether a protocol is supported.",
  "IPv4 出口": "IPv4 address",
  "IPv6 出口": "IPv6 address",
  "检测 IPv4 / IPv6": "Check IPv4 / IPv6",
  "点击后请求 api.ipify.org / api6.ipify.org；不自动运行，不保存结果。": "Calls api.ipify.org and api6.ipify.org on request. Results are not saved.",
  "查询指定 IP": "Look up an address",
  "输入一个公网 IP，查询第三方数据库中的地理归属、网络组织和 ASN。数据库定位不等于设备位置。": "Check a public IP against a third-party database for its approximate region, network and ASN. The location is an estimate.",
  "IP 地址": "IP address",
  "查询": "Look up",
  "仅点击查询时才调用 ipwho.is。免费额度按站点域名共享，可能限流；不要输入敏感资料。": "Queries ipwho.is only on submit. Shared rate limits may apply. Avoid sensitive data.",
  "浏览器环境，一目了然。": "Your browser",
  "查看只在本地展示浏览器主动提供的信息；它们不代表完整设备指纹，也不能证明防追踪效果。": "These signals come from the browser and stay here. They only describe part of your device environment.",
  "平台（浏览器报告值）": "Platform reported by browser",
  "屏幕尺寸（CSS 像素）": "Screen in CSS pixels",
  "浏览器安全上下文（不等于匿名）": "Secure context does not imply anonymity",
  "本机相对 UTC 的时差": "Local offset from UTC",
  "26 个工具，按用途找。": "Explore 26 tools",
  "精选原站直达链接。分类、搜索、收藏，按自己的诊断场景快速打开。": "Search by task or name and save your favorites in this browser.",
  "全部工具": "All tools",
  "没找到对应工具": "No matches",
  "换个关键词，或者清空筛选条件。": "Try a different term or reset filters.",
  "查看全部工具": "Show all tools",
  "链接跳转至独立第三方网站，隐私策略及服务可用性以各站为准。": "External sites have their own privacy policies and availability.",
  "排查网络问题，从这三步开始。": "Three steps for troubleshooting",
  "少看玄学评分。先找到异常发生在哪一层。": "Locate the difference before interpreting a score.",
  "确认当前出口": "Confirm your public address",
  "查看第三方服务观测到的出口 IP、归属地和运营商；若与预期不符，再检查代理及域名分流规则。": "Compare what the service reports with your expected region and provider. Different domains may take different routes.",
  "打开 IP.SB": "Open IP.SB",
  "排查 DNS 与 WebRTC": "Check DNS and WebRTC",
  "重点比较代理开启前后，DNS 解析出口和 WebRTC 公网候选地址是否符合预期。注意浏览器差异。": "Compare the resolver and browser-reported addresses with your expected configuration. Results vary by browser.",
  "检测 DNS 泄漏": "DNS leak check",
  "交叉核对风险信号": "Cross-check reputation",
  "用两个独立数据源核对 ASN、代理标签和黑名单记录。风险评分不等于平台审核结果，更不能保证账号安全。": "Compare network ownership and risk labels from independent sources. Scores cannot predict platform decisions or guarantee account safety.",
  "查看 IP 风险依据": "Review IP reputation",
  "常见问题": "Common questions",
  "为什么不同网站查出来的 IP 可能不一样？": "Why do different sites report different IPs?",
  "同一浏览器访问不同域名可能命中不同代理分流规则，IPv4 与 IPv6 也可能走不同路径。第三方检测站的服务器与数据源还可能存在差异；请在相同时间、相同浏览器和网络环境下对照。": "Domains, IPv4 and IPv6 may use separate network paths. Databases also vary. Compare results in the same browser, on the same connection, at the same time.",
  "DNS 结果出现多个国家，是不是一定泄漏了？": "Do DNS results from several countries mean a leak?",
  "不一定。公共 DNS、Anycast、多级转发、测量节点和数据库定位差异都可能影响结果。更可靠的方法是对照代理关闭与开启时的解析器、运营商以及你的预期配置。": "Public DNS services, Anycast, forwarding, measurement location and database estimates can all vary. Compare observed resolvers with the ones you expect.",
  "IP 纯净度 100 分，是否代表所有平台都安全？": "Does a perfect reputation score guarantee access?",
  "不能。各评分网站使用的数据库、规则和时效不同，且不掌握平台内部审核模型。平台还可能考虑账户、设备、行为、支付和合规因素。本工具不会给出虚构的“安全百分比”。": "Scoring sites differ in their data, rules and update cycles. Platforms may consider account, device, activity, payments and compliance. This site does not assign a safety percentage.",
  "AndyIPTest 会保存我的 IP 或指纹吗？": "Does AndyIPTest store my IP or fingerprint?",
  "本站无自建后端及分析脚本，不主动持久化 IP 查询结果。公网 IP 或 IPv4/IPv6 检测由你点击后发起，第三方 API 会看到本次请求的出口 IP；外站也有各自的隐私规则。主题、收藏仅保存在本地浏览器，GitHub Pages 等托管方可能记录常规访问日志。": "This static page has no analytics or custom backend. Results stay in the page. Requested services see your public IP and external sites have their own policies. Theme and favorites stay in this browser. Hosting providers may retain routine access logs.",
  "让好工具，真正解决问题。": "Contribute to AndyIPTest",
  "AndyIPTest 免费开源。欢迎 Star、提出问题，或者一起把检测体验做得更好。": "The project is open source. Suggest a resource, report a problem or follow the repository.",
  "GitHub 开源仓库": "GitHub repository",
  "反馈 / 推荐工具": "Feedback and suggestions",
  "看清网络环境，再解决网络问题。": "Understand what your browser reports.",
  "AI酋长Andy · 官网": "Personal site",
  "提交建议": "Feedback",
  "© 2026 AndyIPTest · AI酋长Andy · MIT License": "© 2026 AndyIPTest · Andy · MIT License",
  "数据来自独立第三方 · 本站不提供风险担保": "Independent services provide the data. No risk guarantees.",
  "JavaScript 已关闭：网站中的外部诊断工具入口仍可通过上面的静态排障链接打开，动态工具目录与 IP 查询需要启用 JavaScript。": "With JavaScript off, static resources remain available. Enable JavaScript for the directory and IP queries.",
  "公网 IP 与浏览器环境": "Public IP and browser signals",
  "即时检测": "Check IP",
  "工具库": "Tools",
  "检测流程": "Workflow",
  "开源项目": "GitHub",
  "AndyIPTest 首页": "AndyIPTest home",
  "在 GitHub 查看开源代码": "Source on GitHub",
  "选择查看内容": "Choose a view",
  "仅查看本机": "Browser only",
  "查看双栈": "IPv4 / IPv6",
  "查询指定地址": "Look up an IP",
  "收藏的工具": "Saved tools",
  "个工具": "tools",
  "类用途": "categories",
  "先了解请求范围，按需查询。": "You choose when to send a request.",
  "浏览器信息": "Browser info",
  "复制当前 IP": "Copy current IP",
  "例如 1.1.1.1": "e.g. 1.1.1.1",
  "筛选检测类别": "Filter by task",
  "搜索工具、用途...": "Search tools or tasks…",
  "搜索工具": "Search tools",
  "我的收藏": "Favorites",
  "收藏": "Save",
  "取消收藏": "Remove",
  "已收藏": "Saved",
  "已加入我的收藏": "Saved to favorites",
  "已取消收藏": "Removed from favorites",
  "打开网站": "Open site",
  "IP 信息": "IP data",
  "泄漏排查": "Leak checks",
  "IP 信誉": "IP reputation",
  "浏览器隐私": "Browser privacy",
  "网络诊断": "Connectivity",
  "DNS 与路由": "DNS and routing",
  "快速查询": "Quick lookup",
  "专业资料": "Records",
  "进阶工具": "Advanced",
  "综合检测": "Combined",
  "指纹套件": "Fingerprinting",
  "浏览器环境": "Browser",
  "学术研究": "Research",
  "IP 情报": "IP data",
  "代理识别": "Proxy signals",
  "风险参考": "Reputation",
  "速度测试": "Speed test",
  "全球节点": "Global",
  "网络探针": "Network",
  "DNS 解析": "DNS lookup",
  "DNS 传播": "DNS propagation",
  "路由信息": "Routing",
  "未提供": "Unavailable",
  "浏览器未提供": "Unavailable",
  "安全上下文": "Secure context",
  "非安全上下文": "Insecure context",
  "暂未提供": "Unavailable",
  "正在检测…": "Checking…",
  "查询中": "Checking",
  "正在请求第三方接口（仅本次请求）": "Contacting the lookup service once",
  "检测中…": "Checking…",
  "ipify（备用，仅 IP）": "ipify (fallback, IP only)",
  "无定位数据": "No location",
  "无运营商数据": "No network data",
  "查询完成；建议对照另一检测站": "Lookup complete. Compare with another source.",
  "查询失败": "Lookup failed",
  "结果不可用": "Unavailable",
  "可能是网络不通、API 限流或浏览器跨域限制。可使用下方独立检测站。": "The network, rate limits or browser policy may have blocked this request. See the independent resources below.",
  "接口不可用，可打开 IP.SB 或 IPCheck.ing": "Service unavailable. Try IP.SB or IPCheck.ing.",
  "重新检测公网 IP": "Check again",
  "查询中…": "Checking…",
  "接口返回无效数据": "Invalid response",
  "本次查询失败 / 不可判定": "Request failed / Unknown",
  "重新检测 IPv4 / IPv6": "Check IPv4 / IPv6 again",
  "请输入格式正确的 IPv4 / IPv6 地址（不含端口、域名或 URL）。": "Enter a valid IPv4 or IPv6 address without a port, domain or URL.",
  "正在查询 IP 归属数据库…": "Checking the IP database…",
  "未获取到有效结果。该 IP 可能不被收录，或服务当前不可用。": "No result. The address may be missing or the service unavailable.",
  "已复制公网 IP": "Public IP copied",
  "无法自动复制，请长按或选中 IP 复制": "Select the IP and copy it manually.",
  "分享工具库": "Share directory",
  "选择后只切换页面内容，不会发起检测。": "Switching views never starts a lookup.",
  "查看本机浏览器、时区与屏幕信息，数据留在当前页面。": "See local browser, time zone and display information. These details stay on this page.",
  "浏览第三方工具": "Explore external tools",
  "打开收藏夹": "Go to favorites",
  "工具导航": "Directory",
  "仅点击查询时访问第三方。": "Only a lookup contacts third parties.",
  "只看本机信息": "Local browser info",
  "常用入口": "Shortcuts",
  "关于检测": "About checks",
  "跳到查询": "Skip to lookup",
  "查看公网 IP、ASN、运营商及网络归属；适合用来核对当前出口。": "Review your public IP, ASN and network provider.",
  "查询任意 IP 的地理位置、ASN、运营组织和网络信息。": "Look up a public IP’s region, ASN and network.",
  "丰富的 IP、DNS 出口与 CDN 命中节点检测工具。": "Compare IP, DNS and CDN information.",
  "集中查看出口 IP、连通性、DNS、WebRTC 与部分风险信息。": "Review public IP, connectivity, DNS and WebRTC.",
  "一站式查看连接 IP、DNS 与 WebRTC 等信号，适合切换网络后复测。": "Compare IP, DNS and WebRTC reports.",
  "检查域名解析器出口；建议运行 Extended Test 并核对运营商。": "Review which DNS resolvers handle a request.",
  "逐项展示解析器测量依据，便于排查偶发或多解析器情况。": "See resolver responses individually.",
  "查看 WebRTC 公开的本地及公网候选地址，与代理出口交叉对照。": "Review addresses reported by WebRTC.",
  "独立 DNS 诊断页面，核对解析服务商与网络配置。": "Compare DNS results in the current browser.",
  "测试指纹、WebGL、Canvas、字体、时区及浏览器公开的信号。": "Explore browser privacy and fingerprinting signals.",
  "检查浏览器环境与部分反欺诈风险信号；结果仅供排查参考。": "Review browser characteristics and independent risk estimates.",
  "研究浏览器可识别性的公开项目，理解设备指纹来源。": "Learn how distinctive your browser fingerprint is.",
  "EFF 的隐私测试工具，观察指纹识别及追踪保护表现。": "Explore tracking protection with the EFF.",
  "查询 IP 类型、网络所有权及代理风险信号，注意服务端配额限制。": "Review IP type, network ownership and provider quotas.",
  "检查代理、VPN 与部分风险标签；不同数据库可能存在分歧。": "Review proxy and VPN labels as independent estimates.",
  "查看 IP 风险指标，第三方评分不能保证平台账号审核结果。": "Check third-party risk indicators.",
  "检查当前浏览器到 IPv6 网络的可达性与优先路径。": "Check browser connectivity over IPv6.",
  "测量下载、上传、抖动与延迟等指标；结果依赖测试节点。": "Review bandwidth, latency and jitter.",
  "Netflix 提供的简洁网速测试，可展开上传和延迟信息。": "Measure download, upload and latency with Netflix.",
  "选择测速节点，评估带宽与时延；多次测试更有参考价值。": "Compare speed and latency over repeated tests.",
  "通过多个地理区域的节点检查 Ping、HTTP、DNS 等可达性。": "Review geographic variations in connectivity.",
  "从分布式探针测试 Ping、Traceroute 和 DNS；适合跨区域排障。": "Explore distributed network diagnostics.",
  "检查域名 DNS 记录在不同地点的传播情况。": "Check public DNS records in different regions.",
  "查看全球公共解析器中 A、AAAA、MX、TXT 等记录情况。": "Review DNS propagation across public resolvers.",
  "查询 ASN、BGP 前缀与路由公告，定位网络运营归属。": "Look up network ownership and routing announcements.",
  "调查自治系统、路由前缀、网络互联与 BGP 公告。": "Explore autonomous systems and routing information."
};
  const toggle = document.getElementById('language');
  const root = document.documentElement;
  const originalTitle = document.title;
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  let english = saved ? saved === 'en' : !/^zh\b/i.test(navigator.language);
  const originals = new WeakMap();

  function translate(value) {
    if (Object.hasOwn(words, value)) return words[value];
    if (value.startsWith('打开网站 · ')) return value.replace('打开网站 · ', 'Open site · ');
    if (value.startsWith('已收藏，取消收藏 ')) return value.replace('已收藏，取消收藏 ', 'Saved · Remove from favorites · ');
    if (value.startsWith('收藏 ')) return value.replace('收藏 ', 'Save ');
    if (value.includes('本次请求观测值')) return value.replace('本次请求观测值','observed for this request').replace('（备用，仅 IP）',' (IP only)');
    if (value.endsWith('（数据库估计）')) return value.replace('（数据库估计）',' (database estimate)');
    return value;
  }
  function localize(node, prop) {
    const initial = prop ? node.getAttribute(prop) : node.nodeValue;
    if (!initial) return;
    const memory = originals.get(node);
    const last = memory?.[prop];
    const source = last?.result === initial ? last.source : initial;
    const result = english ? source.replace(source.trim(), () => translate(source.trim())) : source;
    if (result === initial) return;
    if (prop) node.setAttribute(prop, result);
    else node.nodeValue = result;
    originals.set(node, {...memory, [prop]: {source, result}});
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (node.nodeValue.trim()) localize(node, '');
      return;
    }
    if (node.nodeType !== 1 || node.matches('script,style,pre,svg,[data-original],#language')) return;
    for (const attr of ['aria-label','placeholder','title','alt']) {
      if (node.hasAttribute(attr)) localize(node,attr);
    }
    node.childNodes.forEach(visit);
  }
  const updates = new MutationObserver(records => {
    if (!english) return;
    for (const change of records) {
      if (change.target.closest('pre,script,style,[data-original],#language')) continue;
      if (change.attributeName) localize(change.target,change.attributeName);
      else change.addedNodes.forEach(visit);
    }
  });
  function setLanguage() {
    updates.disconnect();
    root.lang = english ? 'en' : 'zh-CN';
    document.title = english ? "AndyIPTest \u00b7 Public IP, browser signals and network tools" : originalTitle;
    toggle.textContent = english ? '中文' : 'EN';
    toggle.lang = english ? 'zh-CN' : 'en';
    toggle.setAttribute('aria-label',english ? '切换到中文' : 'EN · Switch to English');
    visit(document.body);
    if (english) updates.observe(document.body, {subtree:true,childList:true,attributeFilter:['aria-label','title','placeholder']});
    document.dispatchEvent(new CustomEvent('languagechange',{detail:root.lang}));
  }
  toggle.addEventListener('click', () => {
    english = !english;
    try { localStorage.setItem(key,english ? 'en' : 'zh'); } catch {}
    setLanguage();
  });
  setLanguage();
  return translate;
})();

(() => {
  const message = document.createElement('div');
  message.id = 'feedback';
  message.role = 'status';
  message.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    message.querySelector('button')?.click();
  });
  document.body.append(message);
  let timer;
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-andy], [data-share]');
    if (!button) return;
    const contact = button.hasAttribute('data-andy');
    const text = contact ? 'AIPMAndy' : button.dataset.share || document.querySelector('link[rel=canonical]').href;
    clearTimeout(timer);
    const en = document.documentElement.lang === 'en';
    try {
      await navigator.clipboard.writeText(text);
      if (!contact) document.dispatchEvent(new Event('freekit:copied'));
      message.textContent = contact ? (en ? 'WeChat ID copied' : '已复制微信号 AIPMAndy') : (en ? 'Link copied' : '已复制链接');
      timer = setTimeout(() => message.replaceChildren(), 2400);
    } catch {
      const input = document.createElement('input');
      const close = document.createElement('button');
      input.value = text;
      input.readOnly = true;
      const help = en ? 'Select and copy manually' : '请长按或选中后手动复制';
      input.setAttribute('aria-label',help);
      close.textContent = en ? 'Close' : '关闭';
      close.onclick = () => { message.replaceChildren(); button.focus(); };
      message.replaceChildren(help, input, close);
      input.focus(); input.select();
    }
  });
})();

// These links only choose a local view. The query buttons retain their own handlers.
document.getElementById('saved').addEventListener('click', () => {
  document.getElementById('reset-filters').click();
  document.querySelector('[data-category="favorites"]').click();
});

const mask = document.getElementById('mask');
mask.addEventListener('click', () => {
  const active = document.body.classList.toggle('mask');
  mask.setAttribute('aria-pressed', String(active));
  mask.textContent = active ? '显示结果' : '模糊结果';
});

// The six public directory categories are the full share allowlist.
window.addEventListener('load', () => {
  queueMicrotask(() => {
    const keys = new Map([
      ['IP 信息','info'], ['泄漏排查','leaks'], ['IP 信誉','reputation'],
      ['浏览器隐私','privacy'], ['网络诊断','connection'], ['DNS 与路由','dns']
    ]);
    const filters = document.getElementById('category-filters');
    const target = document.getElementById('share-category');
    const buttons = () => [...filters.querySelectorAll('button[data-category]')];
    const chosen = new URLSearchParams(location.search).get('group');
    if (chosen) buttons().find(el => keys.get(el.dataset.category) === chosen)?.click();
    function updateCategory() {
      const list = buttons();
      const current = list.findIndex(button => button.ariaPressed === 'true');
      const shareable = keys.get(list[current]?.dataset.category);
      const url = new URL(document.querySelector('[rel=canonical]').href);
      if (shareable) url.searchParams.set('group',shareable);
      url.hash = 'toolkit';
      target.dataset.share = url.href;
      target.textContent = shareable ? '复制分类链接' : '分享工具库';
      const label = document.getElementById('collection-name');
      label.textContent = (shareable ? list[current] : list[0])?.textContent || '全部工具';
    }
    const observer = new MutationObserver(updateCategory);
    observer.observe(filters,{childList:true});
    document.addEventListener('languagechange',updateCategory);
    updateCategory();
  });
});

// Only coarse, in-page actions. No requests, persistent identifiers or user text.
(() => {
  const form = document.getElementById('inquiry');
  if (!form) return;
  const lang = () => document.documentElement.lang === 'en';
  const fromShare = new URLSearchParams(location.search).has('group');
  const source = fromShare ? 'shared-link' : !document.referrer ? 'direct' :
    document.referrer.startsWith(location.origin + '/') ? 'same-site' : 'referral';
  function step(event) {
    document.dispatchEvent(new CustomEvent('freekit:step', {
      detail: { product: 'AndyIPTest', event, source, language: lang() ? 'en' : 'zh' }
    }));
  }
  step('view');
  let activated = false;
  function activate(event) {
    if (activated || !event.isTrusted || !event.target.closest('[data-category],[data-fav],#tool-search')) return;
    if (event.type === 'click' && event.target.matches('input,select')) return;
    if (event.target.matches('input,select') && !event.target.validity.valid) return;
    activated = true;
    step('activate');
  }
  document.addEventListener('click', activate);
  document.addEventListener('submit', activate);
  document.addEventListener('change', activate);
  document.addEventListener('freekit:copied', () => step('share_copy'));
  const draft = document.getElementById('brief-draft');
  const note = document.getElementById('brief-status');
  const contact = document.getElementById('consult-scope');
  let edited = false;
  draft.addEventListener('input', () => { edited = true; note.textContent = ''; });
  const meta = [...document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')].map(el => [el,el.content]);
  function translate() {
    if (!edited) draft.value = lang()
      ? 'AndyIPTest\n1. My role and stage\n2. Objective and deadline\n3. Current obstacle (e.g. a team needs a clear onboarding guide)\n4. Preferred support (one session or follow-up)'
      : 'AndyIPTest\n1. 我的角色和阶段\n2. 目标和时间范围\n3. 卡点（例如团队使用 AI 工具时缺少一致的上手说明）\n4. 希望单次咨询还是分阶段陪跑';
    note.textContent = '';
    for (const [el, original] of meta) el.content = lang() ? 'Browse 26 tools by category or request an IP check. Shared categories exclude your IP, searches and favorites.' : original;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = lang() ? 'en_US' : 'zh_CN';
  }
  translate();
  document.addEventListener('languagechange', translate);
  form.addEventListener('toggle', () => { if (form.open) step('brief_open'); });
  contact.addEventListener('click', () => step('consult_info'));
  document.getElementById('copy-brief').addEventListener('click', async () => {
    if (!draft.value.trim()) {
      note.textContent = lang() ? 'Add a goal before copying.' : '请先写下目标。';
      draft.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.value.trim());
      note.textContent = lang() ? 'Copied. Nothing was sent.' : '提纲已复制，尚未发送。';
      step('brief_copy');
    } catch {
      draft.focus();
      draft.select();
      note.textContent = lang() ? 'Copy the selected text manually.' : '请手动复制已选中的提纲。';
    }
  });
})();
