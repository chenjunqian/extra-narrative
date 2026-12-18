const CJK_STYLE = {
  fontFamily: "source-han-sans-simplified-c, sans-serif",
  fontWeight: "400",
};

export function ContactPage() {
  return (
    <div class="w-full pr-7 pl-7">
      <div class="w-full mt-28 md:text-xl text-lg" style={CJK_STYLE}>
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
        <div class="w-full md:flex justify-center">
          <div class="w-1/4" />
          <div class="md:w-1/4 w-full md:flex md:text-start text-center md:text-xl text-lg">
            Consult
          </div>
          <div class="md:w-1/2 w-full md:flex md:text-start text-center md:text-lg text-base md:mt-0 mt-4">
            extranarrative@foxmail.com
          </div>
        </div>
        <div class="w-full md:flex justify-center mt-16">
          <div class="w-1/4" />
          <div class="md:w-1/4 w-full md:flex md:text-start text-center md:text-xl text-lg">
            Social Media
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center md:text-lg text-base md:mt-0 mt-4">
            We are on&ensp;
            <a
              href="https://behance.net"
              class="text-gray-500 hover:underline hover:text-extra-red"
            >
              Behance
            </a>
            ,{" "}
            <a
              href="https://instagram.com"
              class="text-gray-500 hover:underline hover:text-extra-red"
            >
              Instagram
            </a>
            ,{" "}
            <a
              href="https://gtn9.com"
              class="text-gray-500 hover:underline hover:text-extra-red"
            >
              gtn9
            </a>
          </div>
        </div>
        <div class="w-full md:flex justify-center mt-2">
          <div class="w-1/2" />
          <div class="md:w-1/2 w-full flex md:justify-start justify-center">
            <div class="md:w-1/2 w-full">
              <div class="md:text-xl text-lg w-full md:text-start text-center">
                微信公众号
              </div>
              <div class="md:block flex md:justify-start justify-center">
                <img
                  class="w-32 h-auto md:-ml-2"
                  src="/icons/qrcode.jpg"
                  alt="wechat"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="w-full md:flex justify-center mt-20 mb-48">
          <div class="w-1/4" />
          <div class="md:w-1/4 w-full md:flex md:text-start text-center md:text-xl text-lg">
            Address
          </div>
          <div class="md:w-1/2 w-full flex md:justify-start justify-center md:text-lg text-base">
            <div class="md:text-base text-sm md:mt-0 mt-4">
              <div class="w-full md:text-start text-center">
                EXTRA NARRATIVE
              </div>
              <div class="w-full md:text-start text-center">
                上海市 青浦区 淀山湖大道 3699弄
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
