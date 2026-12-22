import { urls, type Locale } from "../content";

export const heartEmail = "aavtf@aabany.org";
export const ocrEmail = "ocr@ed.gov";

const guidance = {
  heart: {
    zh: "这是 HEART 的求助和转介邮箱。说明事件大致时间、类型及希望获得的支持即可。",
    en: "This is HEART’s support and referral email. Describe the approximate time, incident and support you are seeking.",
  },
  cchr: {
    zh: "这是纽约市人权委员会的投诉受理说明。先查受理范围，再按指引预约，准备日期、事件经过和机构所需的信息。",
    en: "This is the NYC Commission on Human Rights intake guide. Check coverage and request an intake appointment. Prepare the dates, facts and information the Commission requests.",
  },
  report: {
    zh: "选择适合的语言，按表单填写大致地点、时间和偏见事件。记录有助于研究与倡议，不会向政府提交投诉。",
    en: "Choose a language and describe the approximate location, time and bias incident in the form. Reports support research and advocacy and do not file a government complaint.",
  },
  doj: {
    zh: "先阅读司法部的指引。涉嫌仇恨犯罪时可向当地警方报告，并按官方说明向 FBI 跟进。就危险、时间与地点只提供你能确认的情况。",
    en: "Start with the Justice Department’s instructions. For a suspected hate crime, report to local police and follow the official FBI reporting steps. Stick to what you can confirm about the danger, time and place.",
  },
  civil: {
    zh: "使用民权司的官方入口描述民权问题、时间和地点，并按照表单要求决定如何填写联系资料。",
    en: "Use the Civil Rights Division’s portal to describe the issue, time and location, then follow its instructions for contact information.",
  },
  eeoc: {
    zh: "门户先用于发起咨询、检查受理范围和预约访谈。准备雇主类型、发生日期和疑似歧视依据，再按要求登录或签署正式指控。",
    en: "Use the portal to start an inquiry, check coverage and request intake. Prepare the employer type, date and suspected basis. Follow the agency’s instructions for login and signing a charge.",
  },
  hud: {
    zh: "从 HUD 官方说明进入住房歧视举报渠道。准备出租或住房提供方的资料、发生日期和你认为涉及歧视的行为。",
    en: "Start with HUD’s official housing discrimination instructions. Prepare housing provider details, the dates and the actions you believe were discriminatory.",
  },
  ocr: {
    zh: "如果官网入口打不开，可用自己的邮箱递交。发送前请按 OCR 官方要求核对并签署投诉表或信函，并附上所需材料。只在你自己的邮箱里填写个人资料。",
    en: "If the official page is unavailable, you can file from your own email. Follow OCR’s instructions to review and sign the complaint form or letter and include any required materials before sending. Add personal details in your email app.",
  },
} as const;

export function channelGuide(key: string, locale: Locale) {
  if (!Object.prototype.hasOwnProperty.call(guidance, key)) return "";
  return guidance[key as keyof typeof guidance][locale];
}

export const heartSource = urls.heartGuide;
