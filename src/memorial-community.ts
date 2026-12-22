export const memorialPhoto = {
  path: "/media/jacky-liang-portrait.png",
  width: 641,
  height: 477,
};

const south = {
  label: "South",
  href: "https://www.newsgd.com/node_d36b0ef83f/fa9df5b7b7.shtml",
};

export const publicMessages = [
  {
    name: { zh: "杨紫琼", en: "Michelle Yeoh" },
    summary: {
      zh: "她在 Instagram 上追念梁杰财，记得他是一位勤恳尽责的父亲，并向他的家人和亚裔社区表达支持。",
      en: "On Instagram, she remembered Liang as a hardworking, devoted father and expressed solidarity with his family and the Asian community.",
    },
    sources: [
      { label: "AP", href: "https://apnews.com/article/54fae0ce90b296b29226c28eea42cf95" },
      { label: "The Straits Times", href: "https://www.straitstimes.com/world/united-states/malaysian-actress-michelle-yeoh-donates-us25000-to-family-of-murdered-ny-chef-jacky-liang" },
    ],
  },
  {
    name: { zh: "王嘉尔", en: "Jackson Wang" },
    summary: {
      zh: "他在社交平台上悼念梁杰财，并谴责这种暴力。",
      en: "He mourned Liang on social media and condemned the violence.",
    },
    sources: [
      {
        label: "The Standard",
        href: "https://www.thestandard.com.hk/entertainment/article/350802/Asian-stars-show-support-for-family-of-Chinese-chef-killed-in-New-York-Jackson-Wang-donates-100000",
      },
    ],
  },
  {
    name: { zh: "周杰伦与林书豪", en: "Jay Chou and Jeremy Lin" },
    summary: {
      zh: "两人各自在社交平台上公开悼念梁杰财。",
      en: "Both shared public tributes to Liang on social media.",
    },
    sources: [south],
  },
  {
    name: { zh: "王力宏", en: "Wang Leehom" },
    summary: {
      zh: "他公开悼念梁杰财，并表示将捐出布鲁克林演出的收入。",
      en: "He paid tribute to Liang and pledged to donate the proceeds from his Brooklyn concert.",
    },
    sources: [south],
  },
];

export const donationSnapshot = {
  checkedAt: "2026-12-11T11:19:00-05:00",
  rows: [
    { rank: 1, name: "YUCHEN SUN", amount: 150000 },
    { rank: 2, name: "Eileen Gu", amount: 111111 },
    { rank: 3, name: "Mayday 五月天", amount: 100000 },
    { rank: 3, name: "Andrew So - Salt Lake Chinatown", amount: 100000 },
    { rank: 3, name: "Jackson Wang", amount: 100000 },
    { rank: 6, name: "Four Meme", amount: 80774 },
    { rank: 7, name: "Michael Gao", amount: 80000 },
    { rank: 8, name: "Yifei Liu", amount: 60000 },
    { rank: 9, name: "Heytea 喜茶", amount: 50000 },
    { rank: 9, name: "Anonymous", amount: 50000 },
  ],
};

export const communityCopy = {
  zh: {
    photoAlt: "梁杰财面向镜头的黑白肖像。",
    photoCaption: "梁杰财",
    messages: "公众声援",
    messagesIntro: "公开悼念和声援的报道摘录。",
    donations: "公开捐款榜快照",
    checkedAt: "纽约 2026-12-11 11:19 EST（北京 2026-12-12 00:19）",
    snapshotNote: "GoFundMe 榜单会更新。名称沿用平台公开显示，不能据此确认捐款人身份。",
    rank: "名次",
    donor: "公开显示名称",
    amount: "单笔金额（美元）",
    viewDonations: "查看 GoFundMe 原榜",
  },
  en: {
    photoAlt: "Black-and-white portrait of Jacky Jie Cai Liang facing the camera.",
    photoCaption: "Jacky Jie Cai Liang",
    messages: "Public messages of support",
    messagesIntro: "Selected tributes and expressions of support, as reported in the press.",
    donations: "Public donation snapshot",
    checkedAt: "Dec. 11, 2026, 11:19 a.m. EST (New York) / Dec. 12, 2026, 12:19 a.m. (Beijing)",
    snapshotNote: "GoFundMe’s list changes over time. Public display names do not verify donors’ identities.",
    rank: "Rank",
    donor: "Public display name",
    amount: "Single gift (USD)",
    viewDonations: "View the GoFundMe list",
  },
};
