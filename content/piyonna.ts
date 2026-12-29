import type { Locale } from "@/lib/i18n";
import type { SectionBlock } from "@/components/CaseStudy";

export type PiyonnaShot = { src: string; alt: string; caption?: string };

/** `gallery` puts the live-storefront images above that section; `shots`
 * puts design screenshots below it. */
export type PiyonnaBlock =
  | SectionBlock
  | { gallery: true }
  | { shots: PiyonnaShot[] };

export type PiyonnaSection = { title: string; blocks: PiyonnaBlock[] };

export type PiyonnaContent = {
  eyebrow: string;
  title: string;
  meta: string;
  intro: string;
  sections: PiyonnaSection[];
  lessonLabel: string;
  lesson: string[];
  liveCta: string;
};

export const piyonna: Record<Locale, PiyonnaContent> = {
  en: {
    eyebrow: "kakaostyle · Global Beauty TF",
    title: "Launching a K-beauty platform in France",
    meta: "Product Owner · Dec 2025–Mar 2026",
    intro:
      "A new business buying from beauty brands listed on Zigzag and reselling to French customers. I defined the market, the target customer, and the product structure from zero, and launched within three months. I actively stretched the PM role along the way: AI-assisted research, building an internal ops site, and data scraping.",
    sections: [
      {
        title: "Background",
        blocks: [
          { gallery: true },
          {
            p: "K-beauty's popularity in Europe was rising, and with it beauty brands' appetite for selling abroad, so the company planned a new business line.",
          },
        ],
      },
      {
        title: "Action 1: Why we started with the product page",
        blocks: [
          {
            summary: "Influencer links led French shoppers straight to product pages, so we prioritized reviews from Korean buyers and competitive pricing.",
            steps: [
              {
                label: "How shoppers arrived",
                text: "French shoppers told me they followed influencer links straight to product pages.",
              },
              {
                label: "What mattered",
                text: "Did people in Korea actually use the product? Could shoppers get it for less elsewhere?",
              },
              {
                label: "What we prioritized",
                text: "I put Korean buyer reviews up front and gave our buying team competitor prices to guide pricing.",
              },
            ],
          },
          {
            p: "When stakeholders asked for more features, I used the interviews to explain what shoppers needed first and proposed a phased rollout for the rest.",
          },
        ],
      },
      {
        title: "Two selling points",
        blocks: [
          {
            ul: [
              {
                text: "**Prove that real Koreans use these products.**",
                sub: [
                  "French shoppers wanted proof that Koreans really use the product and that it is popular there. We processed the user reviews accumulated on Zigzag and used them as the hook on the product detail page.",
                ],
              },
              {
                text: "**Hold a price advantage over competitors.**",
                sub: [
                  "Shoppers were price-sensitive: the products already cost more than local ones before shipping was added. The strategy was to land a selling price below competitors.",
                ],
              },
            ],
          },
          {
            shots: [
              {
                src: "/images/piyonna/pdp-reviews.jpg",
                alt: "Piyonna product page review area: AI summary of Korean buyers' reviews, review photos, and a review from a Korean buyer",
                caption: "Reviews: an AI summary of Korean buyers' reviews, up front",
              },
              {
                src: "/images/piyonna/pdp-price.jpg",
                alt: "Piyonna product page price area: Piyonna's price compared with other French and international sites",
                caption: "Price: Piyonna against other French and international sites",
              },
            ],
          },
        ],
      },
      {
        title: "Action 2: closing the grey zones with AI",
        blocks: [
          {
            p: "I built these myself with Claude Code, to speed up the launch and cut the operating load.",
          },
          {
            ul: [
              {
                text: "**Competitor price and category scraping, and the reporting on it**",
                sub: [
                  "An automated pull of competitor products and prices, handed to the merchandising team, who used it for inventory buying and category structure.",
                ],
              },
              {
                text: "**Review data localization pipeline**",
                sub: [
                  "Built and shared a page that runs extraction of Zigzag's review data, prompting and processing, display, and localization QA.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Outcome",
        blocks: [
          {
            p: "Sharpening the acquisition funnel and the MVP got the platform launched inside the three-month ETA, and it is running now.",
          },
        ],
      },
    ],
    lessonLabel: "Lesson learned",
    lesson: [
      "On the way to launch, I looked for grey zones with no clear owner and handled them myself. AI lets a PM cover more work than before, so when the product goal needs something done, I act on it first instead of waiting for roles to be sorted out.",
    ],
    liveCta: "Visit piyonna.com ↗",
  },
  ko: {
    eyebrow: "kakaostyle · 글로벌 뷰티 TF",
    title: "프랑스 K뷰티 플랫폼 런칭",
    meta: "Product Owner · 2025.12–2026.03",
    intro:
      "지그재그에 입점한 뷰티 브랜드 상품을 매입해 프랑스 고객에게 판매하는 신사업입니다. 시장, 타깃 고객, 제품 구조를 0부터 정의해 3개월 안에 런칭했습니다. AI를 활용한 리서치, 운영 사이트 구축, 데이터 스크래핑까지 PM의 역할을 넓혀 일했습니다.",
    sections: [
      {
        title: "배경",
        blocks: [
          { gallery: true },
          {
            p: "유럽의 K뷰티 인기와 함께 뷰티 브랜드사의 해외 판매 니즈 역시 성장하고 있었고, 신사업 확장을 계획했습니다.",
          },
        ],
      },
      {
        title: "액션 1: 현지인 유입 시나리오에 맞춘 MVP 집중",
        blocks: [
          {
            ul: [
              {
                text: "프랑스 소비자 5명 인터뷰를 통해 must have를 도출하고 집중했습니다.",
                sub: [
                  "현지의 K뷰티와 해외 상품 인식, 구매 여정 → PDP 후킹",
                  "현지의 구매 의사결정 영향 요인 → 상품 사입 및 가격 최적화 구현",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "두 가지 셀링 포인트",
        blocks: [
          {
            ul: [
              {
                text: "**실제 한국인이 쓰는 제품을 증명한다.**",
                sub: [
                  "프랑스 소비자는 한국 사람들이 실제로 많이 쓰는 제품인지 확인하고 싶어 했습니다. 지그재그에 쌓인 사용자 리뷰를 가공해 PDP 후킹 포인트로 활용했습니다.",
                ],
              },
              {
                text: "**경쟁사보다 가격 우위를 점한다.**",
                sub: [
                  "현지 상품 대비 비싼 가격과 배송비로 가격 민감도가 높았습니다. 그래서 경쟁사보다 낮은 판매가를 목표로 잡았습니다.",
                ],
              },
            ],
          },
          {
            shots: [
              {
                src: "/images/piyonna/pdp-reviews.jpg",
                alt: "피어나 PDP 리뷰 영역: 한국 구매자 리뷰 AI 요약, 리뷰 사진, 한국 구매자 리뷰",
                caption: "리뷰 영역: 한국 구매자 리뷰를 AI로 요약해 상단에 노출",
              },
              {
                src: "/images/piyonna/pdp-price.jpg",
                alt: "피어나 PDP 가격 영역: 피어나와 프랑스·해외 타 사이트 판매가 비교",
                caption: "가격 영역: 프랑스와 해외 타 사이트 대비 판매가 비교",
              },
            ],
          },
        ],
      },
      {
        title: "액션 2: 그레이존은 AI로 해결했습니다",
        blocks: [
          {
            p: "런칭 속도를 높이고 운영 부담을 줄이기 위해 필요한 도구를 Claude Code로 직접 만들었습니다.",
          },
          {
            ul: [
              {
                text: "**경쟁사 가격, 카테고리 스크래핑과 리포팅 지원**",
                sub: [
                  "경쟁사 상품과 가격을 자동으로 수집해 MD팀에 전달했고, 상품 사입과 카테고리 구성에 활용했습니다.",
                ],
              },
              {
                text: "**리뷰 데이터 현지화 파이프라인 구축**",
                sub: [
                  "지그재그 리뷰 데이터 추출, 프롬프팅과 가공, 노출, 현지화 검수를 한 곳에서 운영하는 페이지를 만들어 팀과 공유했습니다.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "결과",
        blocks: [
          {
            p: "유입 퍼널과 MVP를 구체화해 목표 ETA인 3개월 안에 런칭했고, 현재 운영 중입니다.",
          },
        ],
      },
    ],
    lessonLabel: "레슨런",
    lesson: [
      "런칭까지 담당자가 명확하지 않은 그레이존을 먼저 찾아 직접 실행했습니다. AI로 PM이 직접 다룰 수 있는 업무가 늘어난 만큼, 제품 목표에 필요한 일이라면 역할을 나누기 전에 먼저 실행하겠습니다.",
    ],
    liveCta: "piyonna.com 방문하기 ↗",
  },
};
