import { urls, type Locale } from "./content";

export const locations = ["nyc", "us", "abroad"] as const;
export const incidents = ["violence", "bias", "work", "housing", "school", "other"] as const;

type Location = (typeof locations)[number];
type Incident = (typeof incidents)[number];
type Purpose = "record" | "crime" | "complaint" | "support";

export const helpCopy = {
  zh: {
    intro: "按所在地和事件类型查找官方投诉、事件记录和支持转介渠道。",
    locationLabel: "事件发生在哪里？",
    incidentLabel: "发生了什么？",
    locations: { nyc: "纽约市", us: "美国其他地区", abroad: "美国境外" },
    incidents: { violence: "暴力或威胁", bias: "偏见与骚扰", work: "工作", housing: "住房", school: "学校", other: "其他" },
    purposes: { record: "事件记录", crime: "向执法机构报告", complaint: "民权投诉", support: "支持转介" },
    urgent: "如果你正处于危险中", usEmergency: "在美国请拨打", abroadEmergency: "请拨打你所在地的紧急电话，或联系当地警方及急救服务。",
    next: "接下来可以做什么",
    preserve: "在安全的情况下，记下时间、地点和经过，保留已有的截图、邮件或证人联系方式，供你在联系机构时自行决定是否提供。",
    filters: "选择仅用于筛选本页资源。需要报告或投诉时，请在你选择的机构官网操作。各机构的受理范围和时限不同，可先阅读它们的说明。",
    results: "适用资源",
    heartGuide: "AABANY HEART 官方帮助指南（PDF）",
    abroadTitle: "查找事件发生地的机构",
    abroadNotes: {
      violence: "脱离危险后，可联系当地警察的非紧急渠道、受害者援助中心或当地医疗机构。",
      bias: "可查找当地平等或反歧视机构、公共监察部门，以及提供语言支持的社区组织。涉嫌犯罪时可向当地警方报告。",
      work: "可查找当地劳动监察部门、劳动争议机构、平等机构或工会。",
      housing: "可查找当地住房监管部门、租客援助组织或反歧视机构。",
      school: "可联系学校负责学生安全或平等事务的部门，也可查找当地教育主管机关。",
      other: "可查找所在地政府的公共服务入口、平等机构或提供语言支持的受害者服务机构。",
    },
    steps: {
      violence: "到安全地点，必要时就医。遇到涉嫌仇恨犯罪的事件，可查看司法部的报告流程。",
      bias: "可以先使用社区事件记录渠道。如果希望机构评估民权投诉，请另向适用的民权机构咨询。",
      work: "可准备雇主信息和相关日期，通过 EEOC 查询受理范围。若事件发生在纽约市，也可查看市人权委员会的流程。",
      housing: "可保留租赁、申请或沟通记录，向 HUD 查询如何报告住房歧视。纽约市也有地方投诉入口。",
      school: "可保留校方往来和事件日期，查询美国教育部民权办公室的适用范围与时限。",
      other: "可先查看美国司法部的民权入口，或在纽约市联系市人权委员会确认受理范围。",
    },
  },
  en: {
    intro: "Find official complaint procedures, incident reporting and support referrals by location and type of incident.",
    locationLabel: "Where did it happen?",
    incidentLabel: "What happened?",
    locations: { nyc: "New York City", us: "Elsewhere in the U.S.", abroad: "Outside the U.S." },
    incidents: { violence: "Violence or threats", bias: "Bias or harassment", work: "Work", housing: "Housing", school: "School", other: "Other" },
    purposes: { record: "Incident reporting", crime: "Law enforcement reporting", complaint: "Civil rights complaint", support: "Support and referrals" },
    urgent: "If you are in immediate danger", usEmergency: "In the U.S., call", abroadEmergency: "Call the local emergency number or contact local police or emergency medical services.",
    next: "What you can do next",
    preserve: "When it is safe to do so, note the date, place and what happened. Keep any screenshots, emails or witness contact details so you can decide what to share with an agency.",
    filters: "Your selections only filter resources on this page. To report or file a complaint, use the organization’s official site. Review each organization’s eligibility rules and deadlines.",
    results: "Resources for your situation",
    heartGuide: "AABANY HEART’s official guide (PDF)",
    abroadTitle: "Find organizations where it happened",
    abroadNotes: {
      violence: "Once safe, contact local police through their non-emergency channel, a victim support organization or a local medical provider.",
      bias: "Look for a local equality body, ombuds office or community organization that offers language support. You can report a suspected crime to local police.",
      work: "Look for your local labor inspectorate, employment tribunal, equality body or union.",
      housing: "Look for a housing regulator, tenant support organization or anti-discrimination agency in your area.",
      school: "Contact the school’s student safety or equal opportunity office, or look for your local education authority.",
      other: "Start with your local government’s services directory, an equality body or a victim support service that offers language assistance.",
    },
    steps: {
      violence: "Get to a safe place and seek medical care if needed. For a suspected hate crime, review the Department of Justice’s reporting steps.",
      bias: "You can document the incident through a community reporting center. To have a civil rights complaint evaluated, contact the relevant civil rights agency separately.",
      work: "Gather employer information and relevant dates, then use the EEOC portal to check coverage. For incidents in New York City, you can also review the city commission’s process.",
      housing: "Keep relevant rental, application or communication records and check HUD’s housing discrimination reporting options. New York City also has a local complaint process.",
      school: "Keep correspondence with the school and the dates of any incidents. Check the U.S. Department of Education’s Office for Civil Rights for eligibility and deadlines.",
      other: "Start with the U.S. Department of Justice’s civil rights portal. In New York City, you can also check whether the city commission can help.",
    },
  },
} as const;

const resources = {
  cchr: {
    href: urls.cchr, purpose: "complaint",
    zh: { name: "纽约市人权委员会（NYC CCHR）", description: "了解纽约市歧视投诉的预约与受理流程，包括可能涉及工作、住房和公共场所的情形。" },
    en: { name: "NYC Commission on Human Rights", description: "Review the intake and complaint process for possible discrimination in New York City, including employment, housing and public accommodations." },
  },
  heart: {
    href: urls.heart, purpose: "support",
    zh: { name: "纽约亚裔美国律师协会 HEART", description: "为受到反亚裔仇恨事件影响的人提供志愿者陪同及受害者服务等转介。法律代理需另外安排。" },
    en: { name: "Asian American Bar Association of New York · HEART", description: "Ask about volunteer accompaniment or referrals to victim services after an anti-Asian incident. Legal representation is arranged separately." },
  },
  report: {
    href: urls.report, purpose: "record",
    zh: { name: "Stop AAPI Hate", description: "以多种语言记录美国境内针对亚裔和太平洋岛民的仇恨或偏见事件。记录用于了解趋势与社区倡议。" },
    en: { name: "Stop AAPI Hate", description: "Document anti-Asian or anti-Pacific Islander hate or bias in the U.S. in multiple languages. Reports help track patterns and inform community advocacy." },
  },
  doj: {
    href: { zh: urls.dojZh, en: urls.dojEn }, purpose: "crime",
    zh: { name: "美国司法部（DOJ）仇恨犯罪举报指引", description: "查看如何向当地警方报告涉嫌仇恨犯罪，以及如何向 FBI 补充报告。" },
    en: { name: "U.S. Department of Justice hate crime reporting guide", description: "See how to report a suspected hate crime to local police and follow up with the FBI." },
  },
  civil: {
    href: "https://civilrights.justice.gov/", purpose: "complaint",
    zh: { name: "美国司法部民权司", description: "向民权司报告可能的民权侵害，并查看按不同情形适用的渠道。" },
    en: { name: "U.S. Department of Justice Civil Rights Division", description: "Report a possible civil rights violation and explore reporting channels for different situations." },
  },
  eeoc: {
    href: urls.eeoc, purpose: "complaint",
    zh: { name: "美国平等就业机会委员会（EEOC）", description: "就可能的就业歧视在线发起咨询，了解 EEOC 受理范围和后续步骤。" },
    en: { name: "U.S. Equal Employment Opportunity Commission (EEOC)", description: "Start an inquiry about possible employment discrimination and learn about coverage and next steps." },
  },
  hud: {
    href: urls.hud, purpose: "complaint",
    zh: { name: "美国住房和城市发展部（HUD）", description: "查阅联邦住房歧视举报说明及线上、电话等途径。" },
    en: { name: "U.S. Department of Housing and Urban Development (HUD)", description: "Review federal housing discrimination reporting instructions, including online and phone options." },
  },
  ocr: {
    href: urls.ocr, purpose: "complaint",
    zh: { name: "美国教育部民权办公室（OCR）", description: "查看涉及适用教育项目的歧视投诉资格、时限与提交方式。" },
    en: { name: "U.S. Department of Education Office for Civil Rights (OCR)", description: "Check eligibility, deadlines and how to file a discrimination complaint about a covered education program." },
  },
} as const satisfies Record<string, {
  href: string | Record<Locale, string>;
  purpose: Purpose;
  zh: { name: string; description: string };
  en: { name: string; description: string };
}>;

type Resource = keyof typeof resources;

const national: Record<Incident, Resource[]> = {
  violence: ["doj", "report"],
  bias: ["report", "civil"],
  work: ["eeoc", "report"],
  housing: ["hud", "report"],
  school: ["ocr", "report"],
  other: ["civil", "report"],
};

const nyc: Record<Incident, Resource[]> = {
  violence: ["heart", "cchr"],
  bias: ["cchr", "heart"],
  work: ["cchr", "heart"],
  housing: ["cchr", "heart"],
  school: ["heart", "cchr"],
  other: ["cchr", "heart"],
};

export function getResources(locale: Locale, location: Location, incident: Incident) {
  if (location === "abroad") return [];
  const keys = location === "nyc" ? [...nyc[incident], ...national[incident]] : national[incident];
  return keys.map((key) => {
    const { href, purpose, ...translations } = resources[key];
    return { key, href: typeof href === "string" ? href : href[locale], purpose, ...translations[locale] };
  });
}
