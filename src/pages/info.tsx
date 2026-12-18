const CLIENTS = [
  { src: "/images/tmall.png", alt: "tmall", class: "w-20 h-auto items-center" },
  { src: "/images/dingding.png", alt: "dingding", class: "w-20 h-auto" },
  { src: "/images/taobao.png", alt: "taobao", class: "w-20 h-auto" },
  { src: "/images/alibaba.png", alt: "alibaba", class: "w-20 h-auto" },
  { src: "/images/flypigg.png", alt: "flypigg", class: "w-20 h-auto" },
  { src: "/images/starbucks.png", alt: "starbucks", class: "w-20 h-auto" },
  { src: "/images/honeywell.png", alt: "honeywell", class: "w-20 h-auto" },
  { src: "/images/alihealth.jpg", alt: "alihealth", class: "w-20 h-auto pt-4" },
  { src: "/images/dhl.png", alt: "dhl", class: "w-20 h-auto" },
  { src: "/images/bershka.png", alt: "bershka", class: "w-20 h-auto" },
  { src: "/images/EF.png", alt: "EF", class: "w-20 h-auto" },
  { src: "/images/tengxun.png", alt: "tengxun", class: "w-20 h-auto" },
  { src: "/images/jiale.jpg", alt: "jiale", class: "w-20 h-auto" },
  { src: "/images/unilever.jpg", alt: "unilever", class: "w-20 h-auto" },
  { src: "/images/thegoodstuff.jpg", alt: "thegoodstuff", class: "w-20 h-auto" },
  { src: "/images/xufuji.jpg", alt: "xufuji", class: "w-20 h-auto" },
];

const AWARDS = [
  "2022 APD 18 Asia-Pacific Design",
  "2022 站酷大设计奖",
  "2023 APD 19 Asia-Pacific Design",
];

const PRESS = [
  "2020 InspoFindsCollectionII",
  "2020 Brand 创意呈现7",
  "2021 Brand 创意呈现8",
  "2021 PRINTmag",
  "2022 Behance专题刊登",
  "2024 设计与工艺",
];

const SERVICES = [
  "品牌全案策划",
  "品牌视觉设计",
  "包装设计",
  "平面物料设计",
  "插画",
  "动态视觉设计",
  "商业动画短片",
  "打样生产",
];

const CJK_STYLE = {
  fontFamily: "source-han-sans-simplified-c, sans-serif",
  fontWeight: "400",
};

export function InfoPage() {
  return (
    <div class="w-full pr-7 pl-7">
      <div class="mt-28 md:text-xl text-lg" style={CJK_STYLE}>
        <div class="md:w-4/6 w-full text-start leading-normal md:leading-loose">
          <p>
            我们是额外叙事EXTRA NARRATIVE，一家小型多元创意型设计工作室，为海内外领先客户提供设计服务。
          </p>
          <p>
            我们将围绕情感体验与制造惊喜，致力于为客户解决难点，创造经得起时间的考验、具有功能性的设计，透过设计为品牌传达核心价值，与消费者建立连接，完善产品体验。
          </p>
        </div>
      </div>

      <div class="mt-28 w-full">
        <div class="w-full md:flex border-b">
          <div class="md:w-1/2 w-full md:flex md:text-start text-center md:text-xl text-lg md:mb-0 mb-4">
            Client
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center mb-14">
            <div class="w-full grid grid-cols-4 gap-4">
              {CLIENTS.map((client) => (
                <img class={client.class} src={client.src} alt={client.alt} />
              ))}
            </div>
          </div>
        </div>

        <div class="w-full md:flex mt-6 border-b">
          <div class="md:w-1/2 w-full md:flex md:text-start text-center md:text-xl text-lg md:mb-0 mb-4">
            Award
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center mb-14">
            <div class="md:w-3/4" style={CJK_STYLE}>
              {AWARDS.map((item) => (
                <p>{item}</p>
              ))}
            </div>
          </div>
        </div>

        <div class="w-full md:flex mt-6 border-b">
          <div class="md:w-1/2 w-full md:flex md:text-start text-center md:text-xl text-lg md:mb-0 mb-4">
            Press
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center mb-14">
            <div class="md:w-3/4" style={CJK_STYLE}>
              {PRESS.map((item) => (
                <p>{item}</p>
              ))}
            </div>
          </div>
        </div>

        <div class="w-full md:flex mt-6">
          <div class="md:w-1/2 w-full md:flex md:text-start text-center md:text-xl text-lg md:mb-0 mb-4">
            Service
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center mb-14">
            <div class="md:w-3/4" style={CJK_STYLE}>
              {SERVICES.map((item) => (
                <p>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
