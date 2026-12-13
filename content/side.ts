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
      title: "AI Lash Try-On + K-lash Market Test",
      period: "Oct 2026–Present",
      background: [
        "While staying in Vancouver, I noticed new shops focused entirely on Korean products and felt the presence of K-beauty in the North American market firsthand. That made me curious about demand for Korean lash styles, a category I personally care about.",
        "I also saw marketing as an experience gap in my PM toolkit. I wanted to learn by running real tests instead of waiting until a physical product was ready.",
        "The first question: can a K-beauty-inspired lash concept earn awareness and follow interest in Canada before product development? The images and packaging here are AI-generated concepts; no physical product has been made or is for sale.",
      ],
      action: [
        "**1. Initial plan:** wrote up research (Korea, Japan, Taiwan), cost and roadmap, MVP, and marketing plan, and set up an agent that researches similar services so I notice when the direction needs to change.",
        "**2. Live quality check:** before building screens, built three rendering approaches and compared them: parametric rendering, generative compositing, and transferring lash pixels from a reference. Automated a model judge (length, distribution, texture, density, realism) and compared results across AI models.",
        "**3. Prototyping and pricing:** connected Figma Make to keep design in sync with development, and I'm deploying and iterating on it. Before gauging salon owners' demand, I worked out the AI model costs and set the fee at a minimum margin (14-day free trial, then KRW 29,000 a month).",
        "**4. Canadian demand test:** opened an Instagram account and tested AI-generated close-up concepts across Cat-Eye, Fairy, and Doll styles, with diverse models and open or closed eyes. Six feed posts were live at the first review. The aim was to learn whether people understand and follow a Korean lash concept before investing in a physical product.",
        "**5. Ad readout:** reviewed the first ad while it was still running and recorded spend, reach, profile visits, and cost per visit. The snapshot showed CA$7.12 spent, 698 reached, 85 profile visits, and CA$0.08 per visit. Men accounted for 65.2% of the audience, prompting a follow-up test with the same creative and a women-focused audience. This was an early funnel signal, not purchase validation.",
        "**6. Next:** I plan to refine a creative evaluation model using campaign results. Once the SaaS workflow is ready, I plan to use it to produce and compare multiple creative variants and scale the patterns that perform best.",
      ],
      results: [
        { label: "MVP", value: "Live-only try-on built" },
        { label: "First ad snapshot", value: "85 profile visits · CA$0.08 each" },
      ],
      resultsAsText: true,
      resultsNote: "One campaign snapshot taken mid-flight; no physical product or purchase result is being claimed.",
      video: { src: "/videos/lash-demo.mp4" },
      lesson: [
        "AI let me cover research, code, scoring, and content on my own, but the product was shaped by what I chose to leave out. I cut generative capture for privacy and speed. I am applying the same discipline to marketing: profile visits are early interest signals, not proof of purchase demand. The next step is to improve the creative evaluation model, then use it to generate and compare multiple variants when the SaaS workflow is ready.",
      ],
      media: [
        {
          src: "/images/side/klash-cat-eye.webp",
          alt: "AI-generated Cat-Eye lash concept, eyes open",
          caption: "Cat-Eye · AI-generated style concept",
        },
        {
          src: "/images/side/klash-fairy.webp",
          alt: "AI-generated Fairy lash concept on an East Asian model, eyes open",
          caption: "Fairy · AI-generated style concept",
        },
        {
          src: "/images/side/klash-doll.webp",
          alt: "AI-generated Doll lash concept on a Black model, eyes closed",
          caption: "Doll · AI-generated style concept",
        },
        {
          src: "/images/side/klash-kit-concept.webp",
          alt: "AI-generated concept mockup of a three-style false-lash kit and packaging",
          caption: "Exploratory product and packaging concept only · Not manufactured or for sale",
        },
      ],
    },
    {
      number: "02",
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
      number: "03",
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
      title: "AI 속눈썹 체험과 K-lash 시장 테스트",
      period: "2026.10–진행 중",
      background: [
        "밴쿠버에 머물며 한국 상품만 취급하는 매장이 새로 생기는 모습을 보고, 북미 시장에서 K-뷰티가 생각보다 넓게 자리 잡고 있다는 점을 현장에서 체감했습니다. 개인적으로 관심 있는 속눈썹 분야에서도 한국식 래시 스타일에 대한 수요가 있을지 궁금했습니다.",
        "PM으로 제품 문제 정의와 서비스 빌딩 경험은 쌓았지만, 마케팅은 직접 실행하며 경험을 더 보완하고 싶은 영역이었습니다. 실물 제품을 먼저 개발하지 않고 계정을 열어 이미지와 광고로 가설을 테스트하기로 했습니다.",
        "첫 질문은 한국 뷰티에서 영감을 얻은 래시 콘셉트가 캐나다에서 이해와 팔로우 관심을 얻을 수 있는지였습니다. 이미지와 패키지는 생성형 AI로 만든 콘셉트 시안이며, 실물 제품은 제작되지 않았고 판매나 Amazon.ca 출시도 확정되지 않았습니다.",
      ],
      action: [
        "**1. 최초 설계:** 리서치(국내·일본·대만), 비용·로드맵, MVP 및 마케팅 계획을 정리하고 에이전트를 생성하여 유사 서비스를 리서치, 방향 수정이 필요한 경우 인지할 수 있도록 설계했습니다.",
        "**2. live 품질 검증:** 화면 개발 전 렌더링 3방식(파라미터 렌더링, 생성형 합성, 레퍼런스 속눈썹 픽셀 이식)을 만들어 비교했습니다. 모델 심사(길이·분포·질감·밀도·실제감)를 자동화하고 AI별 결과값을 비교했습니다.",
        "**3. 프로토타이핑 및 프라이싱 설계:** Figma Make 연동을 통해 개발과 싱크하고 배포, 수정 중입니다. 뷰티샵 운영자의 수요 파악 전, AI 모델 사용 비용을 파악하고 최소 마진을 잡아 사용료를 책정했습니다. (14일 무료, 1개월 2만9천원)",
        "**4. 캐나다 수요 테스트:** 인스타그램 계정을 열고 Cat-Eye, Fairy, Doll 스타일을 다양한 모델과 눈 뜬 컷·감은 컷으로 제작해 올렸습니다. 첫 성과 확인 시점에 피드 게시물 6개가 게시되어 있었습니다. 실물 제품 개발 전에 한국식 래시 콘셉트의 인지와 팔로우 관심을 살펴보는 것이 목적이었습니다.",
        "**5. 광고 분석:** 첫 광고가 진행 중일 때 지출, 도달, 프로필 방문, 방문당 비용을 기록했습니다. 중간 스냅샷은 CA$7.12 집행, 도달 698명, 프로필 방문 85회, 방문당 CA$0.08이었습니다. 남성 도달 비중 65.2%를 확인해 같은 이미지를 유지하고 여성 중심 타깃과 비교하는 다음 테스트를 설계했습니다. 광고가 종료되기 전 수치라 구매 수요의 증거로 해석하지 않았습니다.",
        "**6. 다음 단계:** 광고 성과를 바탕으로 크리에이티브 평가 모델을 고도화하고자 합니다. SaaS 빌딩이 완료되면 이 평가 방식을 이미지 여러 버전을 제작·비교하는 과정에 적용해 효과를 높일 계획입니다.",
      ],
      results: [
        { label: "MVP", value: "라이브 전용 체험 기능 완성" },
        { label: "첫 광고 스냅샷", value: "프로필 방문 85회 · 방문당 CA$0.08" },
      ],
      resultsAsText: true,
      resultsNote: "진행 중인 광고의 중간 수치입니다. 실물 제품이나 구매 결과를 확인한 것은 아닙니다.",
      video: { src: "/videos/lash-demo.mp4" },
      lesson: [
        "AI로 리서치·개발·채점·콘텐츠를 직접 다룰 수 있었지만, 제품은 무엇을 빼는지 결정하면서 구체화됐습니다. 개인정보와 속도를 고려해 생성형 캡처를 제외했습니다. 마케팅에서도 프로필 방문을 구매 수요로 단정하지 않고, 초기 관심 신호와 실제 구매 의향을 구분하려 합니다. 광고 결과로 크리에이티브 평가 모델을 개선하고, SaaS 완성 후 이미지 여러 버전을 만들고 비교하는 흐름에 적용할 계획입니다.",
      ],
      media: [
        {
          src: "/images/side/klash-cat-eye.webp",
          alt: "눈 뜬 Cat-Eye 속눈썹 스타일 AI 콘셉트",
          caption: "Cat-Eye · AI 생성 스타일 콘셉트",
        },
        {
          src: "/images/side/klash-fairy.webp",
          alt: "눈 뜬 동아시아 모델의 Fairy 속눈썹 AI 콘셉트",
          caption: "Fairy · AI 생성 스타일 콘셉트",
        },
        {
          src: "/images/side/klash-doll.webp",
          alt: "눈 감은 흑인 모델의 Doll 속눈썹 AI 콘셉트",
          caption: "Doll · AI 생성 스타일 콘셉트",
        },
        {
          src: "/images/side/klash-kit-concept.webp",
          alt: "세 가지 속눈썹 스타일을 담은 키트 패키지 AI 시안",
          caption: "탐색용 제품·패키지 시안 · 미제작, 판매하지 않음",
        },
      ],
    },
    {
      number: "02",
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
      number: "03",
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
