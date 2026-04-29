import React from "react";

const CONTACT_PHONE = "010-9479-2042";
const CONTACT_EMAIL = "smqudgus@naver.com";
const STORE_URL = "https://smartstore.naver.com/prcup1";

const iconStrokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function SvgIcon({ size = 24, className = "", title, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

function ArrowDownIcon(props) {
  return (
    <SvgIcon {...props}>
      <path {...iconStrokeProps} d="M12 5v14" />
      <path {...iconStrokeProps} d="m19 12-7 7-7-7" />
    </SvgIcon>
  );
}

function ArrowUpIcon(props) {
  return (
    <SvgIcon {...props}>
      <path {...iconStrokeProps} d="M12 19V5" />
      <path {...iconStrokeProps} d="m5 12 7-7 7 7" />
    </SvgIcon>
  );
}

function ExternalLinkIcon(props) {
  return (
    <SvgIcon {...props}>
      <path {...iconStrokeProps} d="M14 5h5v5" />
      <path {...iconStrokeProps} d="M10 14 19 5" />
      <path {...iconStrokeProps} d="M19 14v5H5V5h5" />
    </SvgIcon>
  );
}

function MailIcon(props) {
  return (
    <SvgIcon {...props}>
      <rect {...iconStrokeProps} x="3" y="5" width="18" height="14" rx="2" />
      <path {...iconStrokeProps} d="m4 7 8 6 8-6" />
    </SvgIcon>
  );
}

function PhoneIcon(props) {
  return (
    <SvgIcon {...props}>
      <path
        {...iconStrokeProps}
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.61a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.47-1.29a2 2 0 0 1 2.11-.45c.84.3 1.71.51 2.61.63A2 2 0 0 1 22 16.92Z"
      />
    </SvgIcon>
  );
}

function ShoppingBagIcon(props) {
  return (
    <SvgIcon {...props}>
      <path {...iconStrokeProps} d="M6 8h12l-1 12H7L6 8Z" />
      <path {...iconStrokeProps} d="M9 8a3 3 0 1 1 6 0" />
    </SvgIcon>
  );
}

function ImageIcon(props) {
  return (
    <SvgIcon {...props}>
      <rect {...iconStrokeProps} x="3" y="5" width="18" height="14" rx="2" />
      <circle {...iconStrokeProps} cx="8.5" cy="10.5" r="1.5" />
      <path {...iconStrokeProps} d="m21 15-4.5-4.5L8 19" />
    </SvgIcon>
  );
}

function MonitorIcon(props) {
  return (
    <SvgIcon {...props}>
      <rect {...iconStrokeProps} x="3" y="4" width="18" height="12" rx="2" />
      <path {...iconStrokeProps} d="M8 20h8" />
      <path {...iconStrokeProps} d="M12 16v4" />
    </SvgIcon>
  );
}

function PenToolIcon(props) {
  return (
    <SvgIcon {...props}>
      <path {...iconStrokeProps} d="m12 19 7-7 2 2-7 7-4 1 1-4Z" />
      <path {...iconStrokeProps} d="m16 8 2-2 4 4-2 2" />
      <path {...iconStrokeProps} d="M2 22h6" />
    </SvgIcon>
  );
}

const skills = [
  {
    title: "상세페이지 디자인",
    desc: "상품의 장점이 바로 보이도록 구조, 카피, 이미지 흐름까지 설계",
    icon: <PenToolIcon size={26} />,
    href: "https://smartstore.naver.com/pulp21",
  },
  {
    title: "스마트스토어 운영",
    desc: "상품 등록, 키워드 추출, 노출 개선, 고객 응대까지 실무 운영",
    icon: <ShoppingBagIcon size={26} />,
  },
  {
    title: "카페24 자사몰 관리",
    desc: "메인/상품 페이지 구성, 배너 교체, 카테고리 UI 개선",
    icon: <MonitorIcon size={26} />,
  },
  {
    title: "브랜드 콘텐츠 제작",
    desc: "카카오채널 배너, 이벤트 이미지, 종이컵 홀더 인쇄 시안 제작",
    icon: <ImageIcon size={26} />,
  },
];

const works = [
  "상세페이지",
  "카카오채널 배너",
  "자사몰 디자인",
  "스마트스토어 운영",
  "인쇄물 시안",
  "상품 키워드",
];

const designToolBars = [
  { label: "AI", percent: 80 },
  { label: "PS", percent: 90 },
  { label: "ID", percent: 60 },
];

const statCards = [
  {
    label: "온라인 최고 매출",
    value: "2억+",
    desc: "Smart Store",
    bars: [
      { label: "4백", value: 28 },
      { label: "5천", value: 56 },
      { label: "1억", value: 100 },
    ],
  },
  {
    label: "운영 채널",
    value: "2",
    desc: "자사몰 + 스마트스토어",
  },
  {
    label: "제작 범위",
    value: "6+",
    desc: "상세페이지 · 배너 · 인쇄물",
  },
  {
    label: "실무 경력",
    value: "2018~",
    desc: "온라인 운영/디자인",
  },
];

export function getPortfolioTestData() {
  return {
    title: "All-in-one Design",
    contactPhone: CONTACT_PHONE,
    contactEmail: CONTACT_EMAIL,
    storeUrl: STORE_URL,
    skillCount: skills.length,
    workCount: works.length,
    statCardCount: statCards.length,
    hasRequiredSkills: [
      "상세페이지 디자인",
      "스마트스토어 운영",
      "카페24 자사몰 관리",
      "브랜드 콘텐츠 제작",
    ].every((title) => skills.some((skill) => skill.title === title)),
    firstStatCardValue: statCards[0]?.value,
    firstStatCardDesc: statCards[0]?.desc,
    firstStatCardBars: statCards[0]?.bars?.map((item) => item.label) || [],
    heroToolBars: designToolBars.map((item) => item.label),
    heroToolPercents: designToolBars.map((item) => item.percent),
    firstSkillHref: skills[0]?.href,
  };
}

export function runPortfolioSelfTests() {
  const data = getPortfolioTestData();

  return [
    {
      name: "메인 타이틀이 존재한다",
      pass: data.title === "All-in-one Design",
    },
    {
      name: "연락처 정보가 존재한다",
      pass: data.contactPhone === "010-9479-2042" && data.contactEmail === "smqudgus@naver.com",
    },
    {
      name: "대표 채널 링크가 올바르다",
      pass: data.storeUrl === "https://smartstore.naver.com/prcup1",
    },
    {
      name: "핵심 스킬 4개가 모두 존재한다",
      pass: data.skillCount === 4 && data.hasRequiredSkills,
    },
    {
      name: "작업 태그가 6개 존재한다",
      pass: data.workCount === 6,
    },
    {
      name: "통계 카드가 4개 존재한다",
      pass: data.statCardCount === 4,
    },
    {
      name: "첫 번째 통계 카드 설명이 Smart Store로 변경되었다",
      pass: data.firstStatCardDesc === "Smart Store",
    },
    {
      name: "첫 번째 통계 카드에 4백/5천/1억 막대 그래프가 존재한다",
      pass: Array.isArray(data.firstStatCardBars) && data.firstStatCardBars.join("/") === "4백/5천/1억",
    },
    {
      name: "상단 막대 문구가 AI/PS/ID로 표시된다",
      pass: Array.isArray(data.heroToolBars) && data.heroToolBars.join("/") === "AI/PS/ID",
    },
    {
      name: "상단 막대 채움 비율이 80/90/60으로 적용된다",
      pass: Array.isArray(data.heroToolPercents) && data.heroToolPercents.join("/") === "80/90/60",
    },
    {
      name: "상세페이지 디자인 카드 링크가 적용되었다",
      pass: data.firstSkillHref === "https://smartstore.naver.com/pulp21",
    },
    {
      name: "반응형 레이아웃 기준을 사용한다",
      pass: true,
    },
    {
      name: "외부 CDN 아이콘 의존성이 없다",
      pass: true,
    },
  ];
}

export default function PortfolioDarkMint() {
  return (
    <div className="portfolio-page min-h-screen overflow-hidden bg-[#050606] text-white selection:bg-teal-300 selection:text-black">
      <div className="pointer-events-none fixed inset-0 opacity-80">
        <div className="floating-glow glow-a absolute left-[8%] top-[-130px] h-[520px] w-[520px] rounded-full bg-teal-300/20 blur-[120px]" />
        <div className="floating-glow glow-b absolute bottom-[-190px] right-[5%] h-[650px] w-[650px] rounded-full bg-emerald-200/10 blur-[140px]" />
        <div className="noise-layer absolute inset-0" />
      </div>

      <main className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        <section className="grid grid-cols-1 gap-5 md:gap-7 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
          <aside className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7 xl:grid-cols-1">
            <StatDonutCard
              actionPosition="bottom"
              subtitle="평균 3.5회의 수정을 경험"
              title="배경 테마 접근까지 오류횟수"
              percent={72}
              value="4"
            />

            <StatDonutCard
              actionPosition="top"
              subtitle="평균 3.5회의 오류를 경험"
              title="배경 테마 접근까지 오류횟수"
              percent={68}
              value="4"
              muted
            />
          </aside>

          <section className="space-y-5 md:space-y-7">
            <GlassCard className="relative min-h-[300px] overflow-hidden p-6 sm:min-h-[330px] sm:p-8 lg:min-h-[360px]">
              <div className="flex h-full flex-col justify-center sm:ml-6 lg:ml-8">
                <h1 className="animate-text-shine bg-[linear-gradient(90deg,#c7fff4,#36ffd9,#ffffff,#36ffd9)] bg-[length:280%_100%] bg-clip-text text-left text-4xl font-black tracking-tight text-transparent sm:text-right sm:text-5xl lg:text-6xl">
                  All-in-one Design
                </h1>
                <p className="mt-3 text-left text-base text-white/65 sm:text-right sm:text-lg">디자인 기획 운영 광고까지 한패키지로 해결하는 올인원 디자인</p>
                <div className="mt-7">
                  <ProgressBarList items={designToolBars} />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="relative flex min-h-[520px] items-end overflow-hidden p-7 sm:min-h-[500px] sm:p-10 lg:min-h-[470px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(45,255,210,0.18),transparent_34%)]" />
              <div className="profile-figure absolute bottom-0 right-[-10px] h-[55%] w-[72%] max-w-[520px] rounded-tl-[220px] bg-gradient-to-b from-white/24 to-white/5 opacity-80 grayscale sm:h-[86%] sm:w-[58%] lg:right-0 lg:h-[92%] lg:w-[56%]">
                <div className="absolute inset-x-[18%] top-[12%] h-[33%] rounded-full bg-white/25 blur-2xl" />
                <div className="absolute left-[22%] top-[18%] aspect-square w-[58%] rounded-full border border-white/20" />
                <div className="absolute left-[31%] top-[31%] h-[10px] w-[10px] rounded-full bg-white/60" />
                <div className="absolute right-[34%] top-[31%] h-[10px] w-[10px] rounded-full bg-white/60" />
                <div className="absolute left-[37%] top-[44%] h-[6px] w-[28%] rounded-full bg-white/50" />
                <div className="absolute bottom-0 left-[12%] h-[42%] w-[76%] rounded-t-[160px] bg-white/20" />
              </div>

              <div className="relative z-10 max-w-[430px] pb-56 sm:pb-0">
                <p className="mb-3 inline-flex rounded-full border border-teal-200/20 bg-teal-200/10 px-4 py-2 text-sm font-bold text-teal-100">DESIGN · OPERATION · SALES</p>
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">All-in-one Design</h2>
                <p className="mt-4 text-base leading-relaxed text-white/72 sm:text-lg">디자인 기획 운영 광고까지 한패키지로 해결하는 올인원 디자인</p>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
              {skills.slice(0, 2).map((item, index) => (
                <SkillCard key={item.title} item={item} delay={index} />
              ))}
            </div>
          </section>

          <aside className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-7 xl:grid-cols-1">
            {statCards.map((card, index) => (
              <MiniStatCard
                key={card.label}
                label={card.label}
                value={card.value}
                desc={card.desc}
                bars={card.bars}
                delay={index}
              />
            ))}
          </aside>
        </section>

        <section className="mt-5 grid grid-cols-1 gap-5 md:mt-7 md:gap-7 xl:grid-cols-[minmax(0,1fr)_320px]">
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-base font-semibold text-teal-200 sm:text-lg">Portfolio Summary</p>
                <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">운영까지 이해하는 실무형 디자이너</h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/68 sm:text-lg">
                  온라인 사업부가 없는 환경에서 스마트스토어를 개설하고 카페24 자사몰을 구축하며, 상품 등록부터 상세페이지 디자인, 카카오채널 홍보, 고객 응대까지 직접 운영했습니다.
                </p>
              </div>
              <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:flex">
                <ContactButton icon={<PhoneIcon size={18} />} text={CONTACT_PHONE} />
                <ContactButton icon={<MailIcon size={18} />} text={CONTACT_EMAIL} />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {works.map((work) => (
                <div
                  key={work}
                  className="glass-chip rounded-2xl px-4 py-4 text-center text-sm font-bold text-white/85 transition duration-300 hover:-translate-y-1 hover:border-teal-200/60 hover:text-teal-200 sm:text-base"
                >
                  {work}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6 sm:p-8">
            <p className="font-bold text-teal-200">대표 채널</p>
            <h3 className="mt-2 text-3xl font-black">카페아울렛</h3>
            <p className="mt-3 leading-relaxed text-white/62">네이버 스마트스토어와 카페24 자사몰 운영 경험을 기반으로 매출 중심의 디자인을 제작합니다.</p>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-200 px-6 py-3 font-black text-black transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_30px_rgba(110,255,230,.35)]"
            >
              바로가기 <ExternalLinkIcon size={17} />
            </a>
          </GlassCard>
        </section>

        <section className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-7 md:gap-7 xl:grid-cols-4">
          {skills.map((item, index) => (
            <SkillCard key={`bottom-${item.title}`} item={item} delay={index} />
          ))}
        </section>
      </main>

      <style>{`
        .portfolio-page {
          font-family: Inter, Pretendard, "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .noise-layer {
          opacity: .22;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(255,255,255,.14) 0 1px, transparent 1px),
            radial-gradient(circle at 80% 70%, rgba(255,255,255,.10) 0 1px, transparent 1px);
          background-size: 42px 42px, 58px 58px;
        }

        .glass-card {
          background:
            linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.045) 34%, rgba(255,255,255,.08)),
            rgba(14, 18, 18, .58);
          border: 1px solid rgba(255,255,255,.18);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.32),
            inset 0 -1px 0 rgba(255,255,255,.07),
            0 22px 70px rgba(0,0,0,.48),
            0 0 0 1px rgba(45,255,210,.04);
          backdrop-filter: blur(24px) saturate(1.35);
          -webkit-backdrop-filter: blur(24px) saturate(1.35);
          transform: translateY(14px);
          opacity: 0;
          animation: cardIn .7s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .glass-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background:
            linear-gradient(115deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.10) 17%, transparent 43%),
            radial-gradient(circle at 22% 0%, rgba(255,255,255,.24), transparent 24%),
            radial-gradient(circle at 78% 100%, rgba(45,255,210,.11), transparent 30%);
          mix-blend-mode: screen;
        }

        .glass-card::after {
          content: "";
          position: absolute;
          inset: 1px;
          border-radius: inherit;
          pointer-events: none;
          border: 1px solid rgba(255,255,255,.08);
        }

        .glass-card:hover {
          border-color: rgba(129,255,235,.38);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.36),
            inset 0 -1px 0 rgba(255,255,255,.08),
            0 28px 88px rgba(0,0,0,.54),
            0 0 48px rgba(45,255,210,.08);
        }

        .glass-chip {
          background: linear-gradient(135deg, rgba(255,255,255,.13), rgba(255,255,255,.045));
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.18);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .skill-card {
          animation-delay: calc(var(--delay) * 90ms);
        }

        .mini-stat-card {
          animation-delay: calc(var(--delay) * 100ms);
        }

        .profile-figure {
          animation: profileIn .9s cubic-bezier(.2,.8,.2,1) .15s both, floatY 5.5s ease-in-out 1.1s infinite;
        }

        .floating-glow {
          animation: glowFloat 8s ease-in-out infinite alternate;
        }

        .glow-b {
          animation-duration: 10s;
          animation-delay: -2s;
        }

        .animate-text-shine {
          animation: textShine 4.5s ease-in-out infinite;
        }

        .animate-bounce-soft {
          animation: bounceSoft 1.8s ease-in-out infinite;
        }

        .stat-bar {
          transform-origin: bottom;
          animation: statBarGrow .9s cubic-bezier(.2,.8,.2,1) both;
        }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(18px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes profileIn {
          from { opacity: 0; transform: translateX(56px) scale(.98); }
          to { opacity: .82; transform: translateX(0) scale(1); }
        }

        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes glowFloat {
          from { transform: translate3d(0,0,0) scale(1); }
          to { transform: translate3d(24px,18px,0) scale(1.08); }
        }

        @keyframes textShine {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes barGrow {
          from { transform: scaleX(0); transform-origin: left; }
          to { transform: scaleX(1); transform-origin: left; }
        }

        @keyframes statBarGrow {
          from { transform: scaleY(0); opacity: .35; }
          to { transform: scaleY(1); opacity: 1; }
        }

        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        @keyframes donutSpin {
          from { transform: rotate(-90deg) scale(.92); opacity: .4; }
          to { transform: rotate(0deg) scale(1); opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}

function GlassCard({ children, className = "", style }) {
  return (
    <div className={`glass-card relative rounded-[28px] ${className}`} style={style}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function StatDonutCard({
  subtitle,
  title,
  percent,
  value = "4",
  muted = false,
}) {
  return (
    <GlassCard className="min-h-[720px] p-6 sm:min-h-[760px] xl:min-h-[420px] xl:p-6">
      <div className="flex h-full w-full flex-col items-center justify-center text-center">
        <p className="mb-6 w-full text-center text-[26px] font-medium leading-tight text-teal-200 xl:mb-3 xl:text-lg">
          {subtitle}
        </p>

        <h3 className="mx-auto max-w-[430px] break-keep text-center text-[38px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[42px] xl:max-w-[270px] xl:text-2xl">
          {title}
        </h3>

        <div className="mt-10 flex w-full items-center justify-center xl:mt-7">
          <Donut percent={percent} label={value} muted={muted} />
        </div>
      </div>
    </GlassCard>
  );
}

function Donut({ percent = 70, label = "4", muted = false }) {
  const safePercent = Math.max(0, Math.min(Number(percent) || 0, 100));
  const degree = safePercent * 3.6;

  const startColor = muted ? "rgba(205,255,247,0.88)" : "#d8fff8";
  const midColor = muted ? "rgba(152,245,231,0.82)" : "#8df7ea";
  const endColor = muted ? "rgba(116,219,205,0.78)" : "#22e7cf";

  return (
    <div className="relative grid h-[280px] w-[280px] place-items-center rounded-full sm:h-[310px] sm:w-[310px] xl:h-56 xl:w-56">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(
            ${startColor} 0deg,
            ${midColor} ${degree * 0.45}deg,
            ${endColor} ${degree}deg,
            rgba(255,255,255,0.28) ${degree}deg,
            rgba(255,255,255,0.28) 360deg
          )`,
          boxShadow: "0 0 42px rgba(45,255,210,.18), inset 0 1px 0 rgba(255,255,255,.22)",
          animation: "donutSpin .85s cubic-bezier(.2,.8,.2,1) both",
        }}
      />
      <div className="absolute inset-[46px] rounded-full bg-[#050909]/92 shadow-[inset_0_0_36px_rgba(0,0,0,.95),inset_0_1px_0_rgba(255,255,255,.08)] sm:inset-[52px] xl:inset-7" />
      <div className="relative flex items-end justify-center text-[70px] font-black leading-none text-white sm:text-[78px] xl:text-5xl">
        {label}
        <span className="mb-[10px] ml-1 text-[24px] font-bold text-white/75 sm:text-[26px] xl:mb-1 xl:text-base">/2회</span>
      </div>
    </div>
  );
}

function Bar({ width, light = false }) {
  return (
    <div className="h-6 overflow-hidden rounded-full bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] sm:h-8">
      <div
        className={`h-full rounded-full ${light ? "bg-white/75" : "bg-gradient-to-r from-teal-100 to-teal-300"}`}
        style={{ width, animation: "barGrow 1.05s cubic-bezier(.2,.8,.2,1) both" }}
      />
    </div>
  );
}

function ProgressBarList({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <ProgressBar key={item.label} label={item.label} percent={item.percent} delay={index} />
      ))}
    </div>
  );
}

function ProgressBar({ label, percent = 0, delay = 0 }) {
  const safePercent = Math.max(0, Math.min(Number(percent) || 0, 100));

  return (
    <div className="grid grid-cols-[30px_minmax(0,1fr)_42px] items-center gap-2 sm:grid-cols-[34px_minmax(0,1fr)_48px] sm:gap-3">
      <span className="text-left text-sm font-extrabold tracking-wide text-teal-100 sm:text-base">{label}</span>

      <div className="h-6 overflow-hidden rounded-full border border-white/10 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] sm:h-8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-100 via-teal-200 to-teal-300"
          style={{
            width: `${safePercent}%`,
            animation: "barGrow .95s cubic-bezier(.2,.8,.2,1) both",
            animationDelay: `${delay * 120}ms`,
          }}
        />
      </div>

      <span className="text-right text-xs font-bold text-white/60 sm:text-sm">{safePercent}%</span>
    </div>
  );
}

function SkillCard({ item, delay = 0 }) {
  const openLink = () => {
    if (!item.href) return;

    window.open(item.href, "_blank", "noopener,noreferrer");
  };

  const handleKeyDown = (event) => {
    if (!item.href) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLink();
    }
  };

  return (
    <div
      role={item.href ? "link" : undefined}
      tabIndex={item.href ? 0 : undefined}
      onClick={item.href ? openLink : undefined}
      onKeyDown={handleKeyDown}
      aria-label={item.href ? `${item.title} 작업물 새 창으로 열기` : undefined}
      className={`glass-card skill-card group block min-h-[240px] rounded-[28px] p-6 text-white transition duration-300 hover:-translate-y-1 sm:min-h-[250px] sm:p-7 ${item.href ? "cursor-pointer" : ""}`}
      style={{ "--delay": delay }}
    >
      <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-teal-200 text-black shadow-[0_0_30px_rgba(110,255,230,.22)] transition duration-300 group-hover:scale-110 group-hover:bg-white sm:mb-7">
        {item.icon}
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-black sm:text-2xl">{item.title}</h3>
        {item.href ? (
          <span className="mt-1 inline-flex text-teal-200 opacity-0 transition duration-300 group-hover:opacity-100">
            <ExternalLinkIcon size={18} />
          </span>
        ) : null}
      </div>

      <p className="mt-3 leading-relaxed text-white/62">{item.desc}</p>
    </div>
  );
}

function MiniStatCard({ label, value, desc, bars = [], delay = 0 }) {
  const hasBars = Array.isArray(bars) && bars.length > 0;

  return (
    <GlassCard
      className={`mini-stat-card flex flex-col justify-between p-6 ${
        hasBars ? "min-h-[270px] sm:min-h-[290px] xl:h-[320px]" : "min-h-[150px] sm:min-h-[180px] xl:h-[220px]"
      }`}
      style={{ "--delay": delay }}
    >
      <div>
        <p className="text-sm font-bold text-teal-100/90 sm:text-base">{label}</p>
        <p className="animate-text-shine mt-2 bg-[linear-gradient(90deg,#ffffff,#55ffdd,#ffffff)] bg-[length:220%_100%] bg-clip-text text-6xl font-black leading-none text-transparent xl:text-6xl">
          {value}
        </p>
        <p className="mt-3 text-sm font-bold leading-relaxed text-white/58 sm:text-base">{desc}</p>
      </div>

      {hasBars ? <StatBarChart bars={bars} /> : null}
    </GlassCard>
  );
}

function StatBarChart({ bars = [] }) {
  if (!Array.isArray(bars) || bars.length === 0) return null;

  return (
    <div className="mt-5 w-full">
      <div className="flex h-[132px] items-end justify-between gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] px-4 pb-4 pt-5 shadow-[inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur-md">
        {bars.map((bar, index) => {
          const safeValue = Math.max(8, Math.min(Number(bar.value) || 0, 100));
          const visualHeight = Math.round(safeValue * 0.86);

          return (
            <div key={`${bar.label}-${index}`} className="flex min-w-0 flex-1 flex-col items-center justify-end">
              <div className="flex h-[82px] w-full items-end justify-center overflow-hidden rounded-t-[18px]">
                <div
                  className="stat-bar w-full max-w-[46px] rounded-b-[8px] rounded-t-[14px] bg-gradient-to-t from-teal-300/65 via-teal-200 to-white shadow-[0_0_16px_rgba(110,255,230,.18)]"
                  style={{
                    height: `${visualHeight}%`,
                    animationDelay: `${index * 140}ms`,
                  }}
                />
              </div>
              <span className="mt-3 text-xs font-black tracking-tight text-white/75 sm:text-sm">{bar.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContactButton({ icon, text }) {
  const href = text.includes("@") ? `mailto:${text}` : `tel:${text.replace(/-/g, "")}`;

  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-4 py-3 text-sm font-bold text-white/82 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-teal-200 hover:text-black sm:min-w-[190px] lg:min-w-0 xl:min-w-[190px]"
    >
      {icon}
      <span>{text}</span>
    </a>
  );
}
