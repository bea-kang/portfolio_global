import type { Locale } from "@/lib/i18n";
import type { ZigzagCase } from "./types";

export const sideHeader: Record<
  Locale,
  { eyebrow: string; title: string; meta: string }
> = {
  en: {
    eyebrow: "Personal",
    title: "Side Projects",
    meta: "Projects where I defined the problem and ran it myself.",
  },
  ko: {
    eyebrow: "개인 프로젝트",
    title: "Side Projects",
    meta: "직접 문제를 정의하고 실행했던 프로젝트입니다.",
  },
};

export const sideCases: Record<Locale, ZigzagCase[]> = {
  en: [
    {
      number: "01",
      title: "B2B2C Live AI for Beauty Salons",
      period: "Oct 2026–Present",
      background: [
        "With lash extensions, the same design can turn out very differently from one customer to the next. So customers often drop off right before booking or change the design during the consultation, which adds consultation time and redo costs.",
        "I built a service that lets customers check a salon's design portfolio live on their own eyes before visiting, and book from there.",
        "**Hypothesis:** if customers can see each salon's designs live on their own eyes, fewer drop off before booking, and salon owners save on consultation and complaint costs. The feature links from the salon's social bio and is monetized through usage fees such as a monthly subscription.",
      ],
      action: [
        "**1. Initial plan:** wrote up research (Korea, Japan, Taiwan), cost and roadmap, MVP, and marketing plan, and set up an agent that researches similar services so I notice when the direction needs to change.",
        "**2. Live quality check:** before building screens, built three rendering approaches and compared them: parametric rendering, generative compositing, and transferring lash pixels from a reference. Automated a model judge (length, distribution, texture, density, realism) and compared results across AI models.",
        "**3. Prototyping and pricing:** connected Figma Make to keep design in sync with development, and I'm deploying and iterating on it. Before gauging salon owners' demand, I worked out the AI model costs and set the fee at a minimum margin (14-day free trial, then KRW 29,000 a month).",
        "**4. Build-in-public content:** shared the product build process through short-form content and used audience signals to decide what to explain next.",
      ],
      results: [
        { label: "Status", value: "Live-only MVP built" },
      ],
      resultsAsText: true,
      demoLinks: [
        { label: "Landing A — full", href: "https://lash-tryon.fly.dev/main?v=a" },
        { label: "Landing B — short", href: "https://lash-tryon.fly.dev/main?v=b" },
      ],
      lesson: [
        "AI let me cover research, code, scoring, and content on my own, but what decided the product was what to leave out. The MVP settled once I cut the generative capture, the part I had worked hardest on, for privacy and speed. Now I keep a weekly decision log, including reversed decisions and why.",
      ],
      media: [],
    },
    {
      number: "02",
      title: "K-lash Canada Market Test",
      period: "Dec 2026–Present",
      background: [
        "While staying in Vancouver, I noticed new shops focused entirely on Korean products opening around me. I felt how visible Korean beauty had become in the North American market.",
        "I was curious whether that interest extended to Korean lash styles, a category I personally care about. I also saw hands-on marketing as an experience gap in my PM toolkit.",
        "Before investing in a physical product, I wanted to test whether a K-beauty-inspired lash concept could earn awareness and follow interest in Canada. This is an early market test, not a product launch.",
      ],
      action: [
        "**1. Content plan:** prepared a five-day Instagram plan around eye-focused AI-generated concepts across Cat-Eye, Fairy, and Doll styles. I varied model appearance and eyes-open or eyes-closed views; six feed posts were live at the first review.",
        "**2. Initial ad snapshot:** recorded a mid-campaign read from the first two-day ad. At the snapshot, CA$7.12 of the CA$30 budget had been spent, reaching 698 people and generating 759 views and 85 profile visits at CA$0.08 per visit. This is an interim baseline, not a final result.",
        "**3. Next audience test:** the snapshot showed 65.2% male reach. After this campaign ends, I will run the same creative with a women-focused Canadian audience. Holding the creative constant lets me isolate how the audience changes delivery and profile visits.",
        "**4. Repeatable ad loop:** I record each ad’s spend, elapsed time, reach, views, profile visits, follows, and audience mix. I compare ads at similar elapsed times, then change one variable at a time so each round informs the next creative and audience choice. The account also gives me hands-on marketing practice and signals for a creative evaluator that can generate and compare variants when the SaaS workflow is ready.",
      ],
      results: [
        { label: "Ad spend at snapshot", value: "CA$7.12 / CA$30" },
        { label: "Profile visits", value: "85 · CA$0.08 each" },
      ],
      resultsNote: "This first ad was still running at the snapshot. The figures are an interim baseline, not cumulative campaign performance. Profile visits and follows are early signals; purchase intent and sales have not been confirmed. I will compare each follow-up ad separately at a similar elapsed time.",
      lesson: [
        "One ad cannot prove market demand. I separate awareness, profile visits, follows, and purchase intent rather than treating them as the same signal. I use the first ad as a baseline, keep the creative constant for the next audience test, then vary one creative element at a time. This gives each round a clear question and helps me build an evidence-based creative evaluator for the SaaS workflow.",
      ],
      media: [
        {
          src: "/images/side/klash-market-test-strip.webp",
          alt: "One-row portfolio strip showing Cat-Eye, Fairy, Doll, and a false-lash product packaging concept",
        },
      ],
    },
    {
      number: "03",
      title: "Repackaging Crowdfunding",
      period: "2019–2020",
      background: [
        "At the time, a string of stocking thefts and resale crimes had given the product a negative image in Korea. I planned a crowdfunding project to repackage and resell stockings, aiming to give the people who wear them a better experience of the product.",
      ],
      action: [
        "**Sourcing:** I had about KRW 500K in capital, but the manufacturer's minimum order was more than twice that. I negotiated directly with the owner: in exchange for actively producing real wear reviews and content from the core customer group, women in their 20s, they let me order 50% of the required minimum.",
        "**Selling:** Ran promotion and sales on a crowdfunding platform, and handled pricing, shipping, and customer service myself.",
      ],
      results: [
        { label: "Minimum order", value: "Negotiated down to 50%" },
        { label: "Scope", value: "Planning → sourcing → sales → shipping · CS" },
      ],
      resultsNote: "Closed the project with a small profit.",
      lesson: [
        "When capital is short, finding something else the other side values can change the terms. It was small, but I ran every step of getting a product from an idea into a customer's hands.",
      ],
      media: [
        {
          src: "/images/side/stocking-package.jpg",
          alt: "Gift packaging shaped like a letter envelope",
          caption: "Gift packaging designed as a letter envelope",
        },
        {
          src: "/images/side/stocking-page.jpg",
          alt: "Part of the crowdfunding product page",
          caption: "Part of the crowdfunding product page",
        },
      ],
    },
    {
      number: "04",
      title: "Public Bike App Usability",
      period: "2019–2020",
      background: [
        "As more public services move into apps, people who aren't comfortable with apps can get locked out of them. Seoul's public bike service required the app for every rental and return, so I looked at how people in their 50s and 60s were actually using it.",
      ],
      action: [
        "Designed and ran a survey of 100 people in their 50s and 60s to find what drives usage, splitting out variables such as physical limitations, how often they ride a regular bike, intent to use the service, and whether they own a bike.",
        "The main barrier turned out to be the complexity of the app itself, not the bikes.",
        "Drafted a UI improvement proposal and a step-by-step usage guide, requested approval from the responsible Seoul city department, and had the guide placed at a number of rental stations.",
      ],
      results: [
        { label: "Survey respondents", value: "100 (ages 50–69)" },
        { label: "Field rollout", value: "City-approved guide at stations" },
      ],
      lesson: [
        "Sometimes the point where users drop off sits outside what you can change in the product. Without access to the app, a printed guide at the station still reached the people who were stuck.",
      ],
      media: [
        {
          src: "/images/side/bike-usage.png",
          alt: "Seoul public bike usage by age group",
          caption: "Public bike usage by age group",
        },
        {
          src: "/images/side/bike-problem.png",
          alt: "Top barriers from the survey and solutions by age group",
          caption: "Top barriers from the survey, and a solution for each age group",
        },
        {
          src: "/images/side/bike-guide.jpg",
          alt: "Usage guide booklet pages",
          caption: "Usage guide written for older riders",
        },
        {
          src: "/images/side/bike-stations.jpg",
          alt: "Guides placed at two rental stations",
          caption: "Guides placed at rental stations (Jongno 3-ga Station Exit 2, Seoul Women's University south gate)",
        },
      ],
    },

  ],
  ko: [
    {
      number: "01",
      title: "B2B2C 뷰티샵 Live AI",
      period: "2026.10–진행 중",
      background: [
        "속눈썹 연장은 고객에 따라 같은 디자인도 시술 결과 차이가 큽니다. 이에 예약 직전 이탈 또는 실제 상담시 디자인이 변경되는 경우가 많고, 상담 시간, 재시술 등 비용이 추가되는 구조입니다.",
        "방문 전에 샵의 디자인 포트폴리오를 라이브로 확인해보고, 예약할 수 있는 서비스를 빌딩했습니다.",
        "**가설:** 소비자가 자신의 눈에 샵별 디자인을 라이브로 확인할 수 있는 경우 예약 전 이탈이 줄고, 샵 사장님은 상담·클레임 비용을 절약할 수 있다. 해당 기능을 SNS 바이오에 연동시키고 월 요금 등 사용 요금으로 수익화한다.",
      ],
      action: [
        "**1. 최초 설계:** 리서치(국내·일본·대만), 비용·로드맵, MVP 및 마케팅 계획을 정리하고 에이전트를 생성하여 유사 서비스를 리서치, 방향 수정이 필요한 경우 인지할 수 있도록 설계했습니다.",
        "**2. live 품질 검증:** 화면 개발 전 렌더링 3방식(파라미터 렌더링, 생성형 합성, 레퍼런스 속눈썹 픽셀 이식)을 만들어 비교했습니다. 모델 심사(길이·분포·질감·밀도·실제감)를 자동화하고 AI별 결과값을 비교했습니다.",
        "**3. 프로토타이핑 및 프라이싱 설계:** Figma Make 연동을 통해 개발과 싱크하고 배포, 수정 중입니다. 뷰티샵 운영자의 수요 파악 전, AI 모델 사용 비용을 파악하고 최소 마진을 잡아 사용료를 책정했습니다. (14일 무료, 1개월 2만9천원)",
        "**4. 빌드 과정 콘텐츠:** 서비스 제작 과정을 숏폼으로 공유하고, 콘텐츠 반응을 다음 설명 주제에 반영했습니다.",
      ],
      results: [
        { label: "현재", value: "라이브 전용 MVP 완성" },
      ],
      resultsAsText: true,
      demoLinks: [
        { label: "랜딩 A — 풀 버전", href: "https://lash-tryon.fly.dev/main?v=a" },
        { label: "랜딩 B — 숏 버전", href: "https://lash-tryon.fly.dev/main?v=b" },
      ],
      lesson: [
        "AI로 리서치·개발·채점·콘텐츠를 혼자 커버할 수 있었지만, 제품을 결정한 건 무엇을 뺄지였습니다. 가장 공들인 생성형 캡처를 개인정보와 속도 기준으로 빼고 나서 MVP가 정리됐습니다. 지금은 매주 결정 로그를 남기고, 뒤집은 결정도 이유와 함께 기록합니다.",
      ],
      media: [],
    },
    {
      number: "02",
      title: "캐나다 K-lash 시장 테스트",
      period: "2026.12–진행 중",
      background: [
        "밴쿠버에 머물며 한국 상품만 취급하는 매장이 새로 생기는 모습을 현장에서 봤습니다. 북미 시장에서 K-뷰티가 생각보다 가까이 있고 존재감도 크다는 점을 체감했습니다.",
        "개인적으로 관심 있는 속눈썹 분야에서도 한국식 래시 스타일의 수요가 있을지 궁금했습니다. PM으로 제품과 서비스를 기획해왔지만, 마케팅은 더 직접 경험을 쌓고 싶은 영역이었습니다.",
        "실물 상품을 만들기 전에 한국 뷰티에서 영감을 얻은 래시 콘셉트가 캐나다에서 인지와 팔로우 관심을 얻는지 확인하고자 했습니다. 초기 시장 테스트이며 제품 출시를 의미하지 않습니다.",
      ],
      action: [
        "**1. 콘텐츠 계획:** Cat-Eye, Fairy, Doll 스타일의 눈 중심 AI 이미지를 바탕으로 5일 콘텐츠 계획을 세웠습니다. 모델과 눈 뜬 모습·감은 모습을 바꾸어 시안을 준비했고, 첫 성과 확인 시점에 피드 게시물 6개가 게시되어 있었습니다.",
        "**2. 첫 광고 중간 스냅샷:** 진행 중인 2일 광고의 중간 수치를 기록했습니다. CA$30 예산 중 CA$7.12를 집행했고, 698명 도달·759회 조회·프로필 방문 85회·방문당 CA$0.08을 확인했습니다. 최종 성과가 아닌 다음 테스트의 기준점입니다.",
        "**3. 다음 타깃 테스트:** 중간 스냅샷에서 남성 도달 비중이 65.2%였습니다. 현재 광고가 끝나면 같은 이미지를 유지하고 여성 중심 캐나다 타깃으로 테스트해, 소재는 고정한 채 타깃에 따른 도달과 프로필 방문 차이를 확인합니다.",
        "**4. 반복 광고 루프:** 광고별 지출, 집행 경과 시간, 도달, 조회, 프로필 방문, 팔로우, 타깃 구성을 기록합니다. 비슷한 경과 시점끼리 비교하고, 한 번에 한 변수만 바꾸어 다음 소재와 타깃 선택에 반영합니다. 계정 운영으로 마케팅을 직접 경험하고 크리에이티브 평가 모델에 필요한 신호를 모읍니다. SaaS 흐름이 완성되면 모델로 여러 소재를 만들고 비교해 효과가 확인된 패턴을 확장할 계획입니다.",
      ],
      results: [
        { label: "광고 지출(중간 스냅샷)", value: "CA$7.12 / CA$30" },
        { label: "프로필 방문", value: "85회 · 방문당 CA$0.08" },
      ],
      resultsNote: "첫 광고는 캡처 당시 진행 중이었습니다. 수치는 중간 기준점이며 누적 성과가 아닙니다. 프로필 방문과 팔로우는 초기 관심 신호이고, 구매 의향이나 판매가 확인된 것은 아닙니다. 이후 광고는 비슷한 집행 경과 시점끼리 따로 비교합니다.",
      lesson: [
        "한 번의 광고로 시장 수요를 확정할 수는 없습니다. 인지, 프로필 방문, 팔로우, 구매 의향을 분리해 봅니다. 첫 광고를 기준점으로 삼고 다음 테스트는 소재를 유지한 채 타깃을 바꾸며, 이후에는 한 번에 한 소재 요소만 바꿔 비교합니다. 이렇게 쌓은 결과를 바탕으로 크리에이티브 평가 모델을 고도화하고 SaaS 이미지 제작·비교 흐름에 연결하고자 합니다.",
      ],
      media: [
        {
          src: "/images/side/klash-market-test-strip.webp",
          alt: "Cat-Eye, Fairy, Doll 래시 스타일과 속눈썹 제품 패키지 시안을 한 줄로 보여주는 이미지",
        },
      ],
    },
    {
      number: "03",
      title: "스타킹 리패키징 펀딩",
      period: "2019–2020",
      background: [
        "당시 스타킹 관련 절도·거래 범죄가 사회 문제로 떠올랐습니다. 스타킹에 대한 인식을 바꾸고 착용자에게 긍정적인 경험을 주고자, 제품을 새로 포장해 재판매하는 펀딩 프로젝트를 기획했습니다.",
      ],
      action: [
        "**소싱:** 자본금은 50만 원이었는데, 생산 업체의 필수 발주 물량은 그 2배를 넘었습니다. 업체 대표님과 직접 협상해, 주 고객층인 20대 여성의 실제 착용 후기와 콘텐츠를 적극 만드는 조건으로 필수 물량의 50%만 발주할 수 있었습니다.",
        "**판매:** 펀딩 플랫폼에서 홍보와 판매를 진행했고, 가격 책정·발송·CS까지 직접 맡았습니다.",
      ],
      results: [
        { label: "최소 발주량", value: "필수 물량의 50%로 협상" },
        { label: "담당 범위", value: "기획 → 소싱 → 판매 → 발송 · CS" },
      ],
      resultsNote: "작게나마 수익을 내고 마무리했습니다.",
      lesson: [
        "자본이 부족해도 상대에게 줄 수 있는 다른 가치를 찾으면 조건을 바꿀 수 있었습니다. 작은 규모였지만, 상품이 기획에서 고객 손에 닿기까지의 전 과정을 직접 겪어봤습니다.",
      ],
      media: [
        {
          src: "/images/side/stocking-package.jpg",
          alt: "편지 봉투 모양의 선물용 패키지",
          caption: "편지 봉투 모양으로 만든 선물용 패키지",
        },
        {
          src: "/images/side/stocking-page.jpg",
          alt: "펀딩 상세 페이지 일부",
          caption: "펀딩 상세 페이지 일부",
        },
      ],
    },
    {
      number: "04",
      title: "공공자전거 앱 사용성 개선",
      period: "2019–2020",
      background: [
        "앱 서비스가 보편화되면서, 앱이 익숙하지 않은 사람은 공공 서비스에서도 밀려날 수 있다고 봤습니다. 서울시 공공자전거는 대여부터 반납까지 앱을 거쳐야 했고, 50~60대의 실제 이용 상황을 들여다봤습니다.",
      ],
      action: [
        "50~60대 100명을 대상으로 설문을 설계·진행해 이용률에 영향을 주는 요인을 파악했습니다. 신체 제약, 일반 자전거 이용 빈도, 이용 의사, 자전거 보유 여부 등 변수를 나눠 검증했습니다.",
        "이용을 막는 주된 원인은 자전거가 아니라 앱 서비스의 복잡도였습니다.",
        "앱 UI 개선안과 이용 안내서를 만들고, 서울시 담당 부서에 허가를 요청해 일부 대여소에 안내서를 비치했습니다.",
      ],
      results: [
        { label: "설문 응답", value: "50~60대 100명" },
        { label: "현장 적용", value: "서울시 허가 후 대여소 비치" },
      ],
      lesson: [
        "사용자가 막히는 지점이 제품 바깥에 있을 때도 있습니다. 앱을 고칠 권한이 없어도, 대여소의 안내서처럼 사용자에게 닿을 수 있는 수단으로 문제를 줄일 수 있었습니다.",
      ],
      media: [
        {
          src: "/images/side/bike-usage.png",
          alt: "연령대별 따릉이 이용 현황 차트",
          caption: "연령대별 따릉이 이용 현황",
        },
        {
          src: "/images/side/bike-problem.png",
          alt: "설문으로 꼽은 이용 장벽과 연령대별 해결 방안",
          caption: "설문으로 꼽은 이용 장벽과 연령대별 해결 방안",
        },
        {
          src: "/images/side/bike-guide.jpg",
          alt: "이용 안내 책자 페이지",
          caption: "어르신 눈높이에 맞춘 이용 안내 책자",
        },
        {
          src: "/images/side/bike-stations.jpg",
          alt: "대여소 두 곳에 비치한 안내 책자",
          caption: "실제 비치 모습 (종로3가역 2번 출구 뒤, 서울여대 남문 대여소)",
        },
      ],
    },

  ],
};
