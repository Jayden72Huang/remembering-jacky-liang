export const languages = ["zh", "en"] as const;
export type Locale = (typeof languages)[number];

export function getLocale(value: string): Locale | undefined {
  return languages.find((language) => language === value);
}

export const urls = {
  pew: "https://www.pewresearch.org/race-and-ethnicity/2023/11/30/asian-americans-experiences-with-discrimination-in-their-daily-lives/",
  statCan: "https://www150.statcan.gc.ca/n1/daily-quotidien/260722/t006a-eng.htm",
  da: "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/",
  ap: "https://apnews.com/article/938481103c649846969bd1b281ade301",
  nbc: "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/",
  statement: "https://stopaapihate.org/2026/12/07/a-statement-from-stop-aapi-hate-on-the-killing-of-jacky-jie-cai-liang/",
  family: "https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway",
  rally: "https://ucausa.org/national-rally",
  mayor: "https://www.nyc.gov/mayors-office/contact-the-mayor",
  council: "https://council.nyc.gov/districts/",
  tip: "https://www.brooklynda.org/das-action-center/",
  cchr: "https://www.nyc.gov/site/cchr/enforcement/complaint-process.page",
  heart: "https://www.aabany.org/page/1016",
  heartGuide: "https://cdn.ymaws.com/www.aabany.org/resource/resmgr/pdfs/2025/heart_trifold_2024.pdf",
  report: "https://stopaapihate.org/report-hate/",
  dojEn: "https://www.justice.gov/hatecrimes/report-a-hate-crime",
  dojZh: "https://www.justice.gov/zh-hans/hatecrimes/report-a-hate-crime",
  eeoc: "https://www.eeoc.gov/eeoc-public-portal",
  hud: "https://www.hud.gov/topics/housing_discrimination",
  ocr: "https://www.ed.gov/laws-and-policy/civil-rights-laws/file-complaint/how-file-discrimination-complaint-ocr",
} as const;

export const solidarity = {
  en: "I mourn Jacky Jie Cai Liang and stand with his family. Please share verified updates, improve safety for subway riders and workers, and make victim support and language access easier to reach. Everyone deserves to get home safely. I urge New York City to listen to the communities affected and report publicly on the steps it takes.",
  zh: "我悼念梁杰财，并与他的家人站在一起。请公开经核实的进展，改善地铁乘客和工作人员的安全，并让受害者更容易获得支持与语言协助。每个人都应该能够平安回家。我恳请纽约市倾听受影响社区的声音，并公开说明采取了哪些行动。",
} as const;

export const common = {
  zh: {
    brand: "纪念梁杰财", home: "纪念首页", story: "生平与时间线", help: "我也需要帮助",
    skip: "跳到正文", language: "选择语言", navigation: "网站导航",
    independent: "独立公益纪念项目",
    privacy: "点烛使用浏览器生成的匿名标识来避免重复计数。求助筛选只在当前页面运行。",
  },
  en: {
    brand: "Remembering Jacky Liang", home: "Memorial home", story: "Life & timeline", help: "I need help, too",
    skip: "Skip to content", language: "Select language", navigation: "Site navigation",
    independent: "An independent public-interest memorial",
    privacy: "A random browser ID prevents duplicate candles. The resource filters run on this page.",
  },
} as const;

export const memorial = {
  zh: {
    name: "梁杰财",
    otherName: "Jacky Jie Cai Liang",
    bio: "梁杰财是纽约一名厨师，享年 42 岁。2026 年 11 月 25 日，他在下班回家途中于布鲁克林地铁遇袭，12 月 4 日因伤离世。",
    light: "为他点一支蜡烛", lit: "已为他点亮一支蜡烛",
    experiences: {
      title: "亚裔的日常经历",
      intro: "每个人都应该能安心工作，平安回家。",
      survey: "美国 · 日常生活调查",
      surveyBody: "2022 年 7 月至 2023 年 1 月，皮尤研究中心访问了 7,006 名在美国生活的亚裔成年人。58% 表示曾因种族或族裔受到歧视或不公平对待。在全部受访者中，53% 说偶尔遇到，5% 说经常遇到。",
      surveySource: "皮尤研究中心调查",
      records: "加拿大 · 警方记录",
      recordsBody: "2025 年，加拿大警方记录了 151 起针对东亚裔或东南亚裔的仇恨犯罪事件，以及 483 起针对南亚裔的事件。统计包括已确认和疑似事件。",
      recordsSource: "加拿大统计局 · 表 6",
      note: "调查反映个人经历，警方统计的是事件数。两者不能直接比较，也无法据此判断梁杰财案的动机。",
    },
    timeline: "生平与时间线",
    timelineNote: "日期采用纽约当地时间。",
    events: [
      { date: "11 月 25 日", title: "下班回家途中遇袭", description: "梁杰财在布鲁克林乘坐地铁回家途中遇袭。", source: "布鲁克林地区检察官办公室", url: urls.da },
      { date: "12 月 4 日", title: "因伤离世", description: "布鲁克林地区检察官办公室公布梁杰财因伤离世，享年 42 岁。", source: "布鲁克林地区检察官办公室", url: urls.da },
      { date: "12 月 7 日", title: "大陪审团以谋杀罪起诉一名涉案者", description: "据美联社报道，布鲁克林大陪审团对一名 17 岁涉案者提出谋杀罪指控。指控尚未经法院裁判。截至 12 月 11 日，尚无对种族仇恨动机的公开认定。", source: "美联社", url: urls.ap },
    ],
    additionalSource: "NBC 纽约报道",
    sources: "Stop AAPI Hate 的公开声明",
    tipText: "提供布鲁克林案件线索",
    familyTitle: "支持他的家人",
    familyBody: "梁杰财的表亲 Jiming Wu 为家属发起了 GoFundMe 筹款。可前往原始页面查看发起人和最新说明，并自行决定是否支持。",
    familyLink: "查看家属筹款原页",
    rallyTitle: "全美梁杰财纪念日",
    rallyDate: "2026 年 12 月 12 日 · 纽约当地时间",
    rallyUpcoming: "UCA 公布的曼哈顿活动安排为中午 12 点至下午 3 点，地点为市政厅公园西侧的 Broadway 人行道。其他城市的时间与地点请查看主办方页面。",
    rallyPast: "UCA 将 2026 年 12 月 12 日列为全美梁杰财纪念日。主办方公布的曼哈顿活动时段已经结束，原活动安排及其他城市记录可在 UCA 页面查阅。",
    rallyUpcomingLink: "查看 UCA 活动安排", rallyPastLink: "查阅 UCA 活动记录",
    voiceTitle: "写下你的声援",
    voiceBody: "可复制或修改下面的英文留言，再由你自行通过纽约市的官方渠道提交。",
    englishMessage: "英文留言", chineseMessage: "中文对照",
    copy: "复制英文留言", copied: "已复制英文留言。", copyError: "请手动复制已选中的英文留言。",
    mayor: "联系纽约市长办公室", council: "查找你的纽约市议员",
    helpBody: "如果你遭遇过暴力、威胁、骚扰或歧视，可以按所在地和事件类型查找求助渠道。",
    helpAction: "查找求助资源",
  },
  en: {
    experiences: {
      title: "Asian communities’ experiences",
      intro: "Everyone deserves to feel safe at work and on the way home.",
      survey: "United States · Everyday experiences",
      surveyBody: "From July 2022 to January 2023, Pew Research Center surveyed 7,006 Asian adults living in the United States. In all, 58% said they had faced discrimination or unfair treatment because of their race or ethnicity. Of all respondents, 53% said this happened occasionally and 5% said it happened regularly.",
      surveySource: "Pew Research Center survey",
      records: "Canada · Police records",
      recordsBody: "In 2025, police in Canada recorded 151 hate crime incidents targeting East or Southeast Asian people and 483 targeting South Asian people. These figures include both confirmed and suspected incidents.",
      recordsSource: "Statistics Canada · Table 6",
      note: "The survey describes personal experiences. Police records count incidents. These figures cannot be compared directly or used to infer a motive in Jacky’s case.",
    },
    name: "Jacky Jie Cai Liang",
    otherName: "梁杰财",
    bio: "Jacky Jie Cai Liang was a 42-year-old New York City chef. He was attacked on the Brooklyn subway on his way home from work on November 25, 2026, and died from his injuries on December 4.",
    light: "Light a candle for Jacky", lit: "A candle is lit for Jacky",
    timeline: "Life & timeline",
    timelineNote: "Dates are in New York local time.",
    events: [
      { date: "November 25", title: "Attacked on his way home from work", description: "Jacky was attacked on the subway in Brooklyn while traveling home from work.", source: "Brooklyn District Attorney’s Office", url: urls.da },
      { date: "December 4", title: "Died from his injuries", description: "The Brooklyn District Attorney’s Office announced Jacky’s death. He was 42.", source: "Brooklyn District Attorney’s Office", url: urls.da },
      { date: "December 7", title: "Grand jury returned a murder indictment", description: "The Associated Press reported that a Brooklyn grand jury indicted a 17-year-old on a murder charge. The charge is an allegation and remains for the court to decide. As of December 11, no public finding had established a race-based hate motive.", source: "Associated Press", url: urls.ap },
    ],
    additionalSource: "NBC New York report",
    sources: "Public statement from Stop AAPI Hate",
    tipText: "Share a Brooklyn case tip",
    familyTitle: "Support his family",
    familyBody: "Jacky’s cousin Jiming Wu organized a GoFundMe for the family. Visit the original page to check the organizer’s details and latest updates before deciding whether to contribute.",
    familyLink: "View the family fundraiser",
    rallyTitle: "National Jacky Liang Day",
    rallyDate: "December 12, 2026 · New York local time",
    rallyUpcoming: "UCA lists the Manhattan gathering from noon to 3 p.m. on the Broadway sidewalk on the west side of City Hall Park. Find times and locations for other cities on the organizer’s page.",
    rallyPast: "UCA marked December 12, 2026, as National Jacky Liang Day. The scheduled Manhattan time has passed. UCA’s page preserves the program and lists other cities.",
    rallyUpcomingLink: "View UCA’s event schedule", rallyPastLink: "View UCA’s event archive",
    voiceTitle: "Send a message of support",
    voiceBody: "Copy or adapt the English message below, then submit it yourself through an official New York City channel.",
    englishMessage: "English message", chineseMessage: "Chinese translation",
    copy: "Copy English message", copied: "English message copied.", copyError: "Copy the selected English message manually.",
    mayor: "Contact the NYC Mayor’s Office", council: "Find your NYC Council member",
    helpBody: "If you have experienced violence, threats, harassment or discrimination, find resources by location and type of incident.",
    helpAction: "Find support resources",
  },
} as const;

export const rallyEnd = Date.parse("2026-12-12T15:00:00-05:00");
