import type { Locale } from "@/lib/i18n";

export type HomeContent = {
  eyebrow: string;
  name: string;
  /** One paragraph per entry. */
  intro: string[];
  /** Location + relocation status, shown quietly under the contact links. */
  availability: string;
  competencies: { title: string; body: string }[];
  experienceLabel: string;
  educationLabel: string;
  abroadLabel: string;
  experience: { org: string; role: string; period: string }[];
  education: { org: string; role: string; period: string }[];
  /** Shown under education. `note` is a short line of context, e.g. what a gap year was for. */
  abroad: { org: string; role: string; period: string; note?: string }[];
  projectsLabel: string;
  sideProjectsLabel: string;
  /** Gallery under the main projects; each card links to a case on /projects/side. */
  sideProjects: HomeContent["projects"];
  projects: {
    href: string;
    eyebrow: string;
    title: string;
    period: string;
    blurb: string;
    cta: string;
    /** Card cover. `dim` tones down a photo
     * that stands out too much next to the others. */
    image?: { src: string; alt: string; dim?: boolean };
  }[];
};

export const home: Record<Locale, HomeContent> = {
  en: {
    eyebrow: "Product Manager",
    name: "Yebeen (Bea) Kang",
    intro:
      [
        "Five years as a PM across a 7M MAU commerce platform and a B2B2C research platform. I use AI to take on more of the work around the PM role. Next, I want to solve problems beyond the product, in monetization and marketing.",
      ],
    availability: "Based in Vancouver, Canada · Open to relocation",
    competencies: [
      {
        title: "I understand the product, the user, and the business",
        body: "I look at user interviews and business metrics together to set the product direction quickly.",
      },
      {
        title: "I look for my own lessons learned",
        body: "I wrote up what I learned and what fell short after every project, and built a team habit of retrospecting together.",
      },
    ],
    experienceLabel: "Experience",
    educationLabel: "Education",
    abroadLabel: "Time Abroad",
    experience: [
      {
        org: "kakaostyle",
        role: "Product Owner · Global Beauty TF",
        period: "Dec 2025–Mar 2026",
      },
      {
        org: "kakaostyle",
        role: "Product Owner · Commerce Platform",
        period: "Jul 2022–Nov 2025",
      },
      {
        org: "methinks",
        role: "Associate PM · PM",
        period: "Feb 2021–Feb 2022",
      },
      {
        org: "methinks",
        role: "Intern Researcher · UX Research",
        period: "Nov 2020–Feb 2021",
      },
    ],
    education: [
      {
        org: "Seoul Women's University",
        role: "B.A. Business Administration",
        period: "Mar 2016–Feb 2021",
      },
      {
        org: "Tsinghua University",
        role: "Exchange program",
        period: "Jul 2019–Jan 2020",
      },
    ],
    abroad: [
      {
        org: "Philippines, Canada",
        role: "Language study and work abroad",
        period: "Mar 2026–Present",
        note: "After leaving, I spent four months in language school in the Philippines and Canada, and I'm now living in Canada and working in retail at COS. Alongside that, I network with local PMs, work on side projects, and tutor.",
      },
    ],
    projectsLabel: "Projects",
    sideProjectsLabel: "Side Projects",
    sideProjects: [
      {
        href: "/projects/side#case-01",
        image: { src: "/images/side/thumb-lash.jpg", alt: "Live try-on demo: a salon's branded try-on page" },
        eyebrow: "Personal · B2B2C",
        title: "Live AI Try-on for Beauty Salons",
        period: "Oct 2026–Present",
        blurb:
          "A service for trying a salon's lash designs live before booking. I'm building the whole thing: planning, development, user validation, and content.",
        cta: "View project",
      },
      {
        href: "/projects/side#case-02",
        image: { src: "/images/side/thumb-stocking.jpg", alt: "Gift packaging shaped like a letter envelope", dim: true },
        eyebrow: "Personal · Commerce",
        title: "Repackaging Crowdfunding",
        period: "2019–2020",
        blurb:
          "Short on capital, I negotiated the manufacturer's minimum order down by half, then ran sourcing, sales, shipping, and CS myself.",
        cta: "View project",
      },
      {
        href: "/projects/side#case-03",
        image: { src: "/images/side/thumb-bike.jpg", alt: "Usage guide placed at a public bike rental station", dim: true },
        eyebrow: "Personal · Research",
        title: "Public Bike App Usability",
        period: "2019–2020",
        blurb:
          "Surveyed 100 people in their 50s and 60s to find what kept them off Seoul's public bikes, then got city approval to place a usage guide at rental stations.",
        cta: "View project",
      },
    ],
    projects: [
      {
        href: "/projects/piyonna",
        image: { src: "/images/piyonna/live-2.jpg", alt: "Piyonna storefront campaign banner" },
        eyebrow: "kakaostyle · Global Beauty TF",
        title: "Piyonna",
        period: "Product Owner",
        blurb:
          "Led the launch of a K-beauty platform in France, applying AI throughout: local research, competitor data scraping, building the ops site, and policy design.",
        cta: "View case study",
      },
      {
        href: "/projects/zigzag",
        image: { src: "/images/zigzag/cover.jpg", alt: "Zigzag coupon screen recommending items to unlock a bigger discount" },
        eyebrow: "kakaostyle",
        title: "Zigzag",
        period: "Product Owner",
        blurb:
          "Led projects across seeding, reviews, coupons, and promotions on a commerce app with 7M MAU.",
        cta: "View case study",
      },
      {
        href: "/projects/methinks-pm",
        image: { src: "/images/methinks/cover-pm.jpg", alt: "methinks research platform admin dashboard" },
        eyebrow: "methinks",
        title: "B2B2C Research Platform",
        period: "Associate PM · PM",
        blurb:
          "Feature design and business-client communication for a research SaaS web and app platform.",
        cta: "View case study",
      },
      {
        href: "/projects/methinks-research",
        image: { src: "/images/methinks/cover-research.jpg", alt: "Signup and remittance screens from a moin UX evaluation" },
        eyebrow: "methinks",
        title: "UX Research",
        period: "Intern Researcher",
        blurb:
          "Ran enterprise UX research projects, owning product usability tests, interview moderation, and reporting.",
        cta: "View case study",
      },
    ],
  },
  ko: {
    eyebrow: "Product Manager",
    name: "강예빈 (Bea Kang)",
    intro:
      [
        "5년 차 PM으로, MAU 700만 커머스 플랫폼과 B2B2C 리서치 플랫폼에서 일했습니다.",
        "AI로 PM의 업무 범위를 넓히며 일하고 있습니다. 앞으로는 제품을 넘어 수익화와 마케팅 문제까지 직접 해결하고 싶습니다.",
      ],
    availability: "캐나다(밴쿠버) 거주 · 해외 이주 가능",
    competencies: [
      {
        title: "제품과 사용자, 비즈니스를 이해합니다",
        body: "사용자 인터뷰와 비즈니스 지표를 함께 보고 제품 방향을 빠르게 정합니다.",
      },
      {
        title: "스스로 레슨런을 찾습니다",
        body: "프로젝트마다 배운 점, 아쉬운 점을 스스로 정리했고, 팀원과 회고하는 업무 문화를 만들었습니다.",
      },
    ],
    experienceLabel: "경력",
    educationLabel: "학력",
    abroadLabel: "해외 경험",
    experience: [
      {
        org: "kakaostyle (카카오스타일)",
        role: "Product Owner · 글로벌 뷰티 TF",
        period: "2025.12–2026.03",
      },
      {
        org: "kakaostyle (카카오스타일)",
        role: "Product Owner · 커머스플랫폼 기획",
        period: "2022.07–2025.11",
      },
      {
        org: "methinks",
        role: "Associate PM · PM",
        period: "2021.02–2022.02",
      },
      {
        org: "methinks",
        role: "Intern Researcher · UX Research",
        period: "2020.11–2021.02",
      },
    ],
    education: [
      {
        org: "서울여자대학교",
        role: "경영학과 학사",
        period: "2016.03–2021.02",
      },
      {
        org: "Tsinghua University",
        role: "교환학생",
        period: "2019.07–2020.01",
      },
    ],
    abroad: [
      {
        org: "필리핀, 캐나다",
        role: "어학 및 현지 근무",
        period: "2026.03–현재",
        note: "퇴사 후 필리핀과 캐나다에서 4개월간 어학연수를 했고, 지금은 캐나다에 머물며 리테일 매장(COS)에서 일하고 있습니다. 현지 PM 네트워킹, 사이드 프로젝트, 튜터 활동도 함께 하고 있습니다.",
      },
    ],
    projectsLabel: "프로젝트",
    sideProjectsLabel: "Side Projects",
    sideProjects: [
      {
        href: "/projects/side#case-01",
        image: { src: "/images/side/thumb-lash.jpg", alt: "라이브 트라이온 데모: 샵 전용 트라이온 페이지" },
        eyebrow: "개인 프로젝트 · B2B2C",
        title: "뷰티샵 전용 Live AI 서비스",
        period: "2026.10–진행 중",
        blurb:
          "뷰티샵의 속눈썹 디자인을 예약 전에 실시간으로 체험해보는 서비스입니다. 기획, 개발, 사용자 검증, 콘텐츠 제작까지 직접 빌딩하고 있습니다.",
        cta: "자세히 보기",
      },
      {
        href: "/projects/side#case-02",
        image: { src: "/images/side/thumb-stocking.jpg", alt: "편지 봉투 모양의 선물 패키지", dim: true },
        eyebrow: "개인 프로젝트 · 커머스",
        title: "스타킹 리패키징 펀딩",
        period: "2019–2020",
        blurb:
          "자본금이 부족한 상황에서 생산 업체와 협상해 발주량을 절반으로 줄이고, 소싱부터 판매, 발송, CS까지 직접 운영했습니다.",
        cta: "자세히 보기",
      },
      {
        href: "/projects/side#case-03",
        image: { src: "/images/side/thumb-bike.jpg", alt: "공공자전거 대여소에 비치한 이용 안내서", dim: true },
        eyebrow: "개인 프로젝트 · 리서치",
        title: "공공자전거 앱 사용성 개선",
        period: "2019–2020",
        blurb:
          "50~60대 100명 설문으로 공공자전거 이용을 막는 원인을 찾고, 서울시 허가를 받아 대여소에 이용 안내서를 비치했습니다.",
        cta: "자세히 보기",
      },
    ],
    projects: [
      {
        href: "/projects/piyonna",
        image: { src: "/images/piyonna/live-2.jpg", alt: "피어나 스토어 캠페인 배너" },
        eyebrow: "kakaostyle · 글로벌 뷰티 TF",
        title: "Piyonna (피어나)",
        period: "Product Owner",
        blurb:
          "프랑스 K뷰티 플랫폼 런칭을 맡아 현지 리서치, 경쟁사 데이터 스크래핑, 운영 사이트 구축, 정책 설계를 진행했습니다. 이 과정에서 AI를 적극적으로 활용했습니다.",
        cta: "케이스 스터디 보기",
      },
      {
        href: "/projects/zigzag",
        image: { src: "/images/zigzag/cover.jpg", alt: "지그재그 상향 쿠폰 추천 화면" },
        eyebrow: "kakaostyle",
        title: "Zigzag (지그재그)",
        period: "Product Owner",
        blurb:
          "700만 MAU 커머스 앱에서 체험단, 리뷰, 쿠폰, 프로모션 등 프로젝트를 리딩했습니다.",
        cta: "케이스 스터디 보기",
      },
      {
        href: "/projects/methinks-pm",
        image: { src: "/images/methinks/cover-pm.jpg", alt: "methinks 리서치 플랫폼 어드민 화면" },
        eyebrow: "methinks",
        title: "B2B2C 리서치 플랫폼",
        period: "Associate PM · PM",
        blurb:
          "리서치 SaaS 웹, 앱 플랫폼의 기능 설계와 비즈니스 클라이언트 커뮤니케이션을 담당했습니다.",
        cta: "케이스 스터디 보기",
      },
      {
        href: "/projects/methinks-research",
        image: { src: "/images/methinks/cover-research.jpg", alt: "moin UX 평가의 회원가입·송금 화면" },
        eyebrow: "methinks",
        title: "UX 리서치",
        period: "Intern Researcher",
        blurb:
          "기업 UX 리서치 프로젝트를 운영하며 제품 UT, 인터뷰 모더레이팅, 리포팅을 담당했습니다.",
        cta: "케이스 스터디 보기",
      },
    ],
  },
};
