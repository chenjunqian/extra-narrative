import type { Child } from "hono/jsx";
import { buildId } from "virtual:project-data";
import { SiteFooter } from "./footer";
import { SiteHeader } from "./header";

interface LayoutProps {
  title?: string;
  includeLottie?: boolean;
  analyticsToken?: string;
  children: Child;
}

export function Layout({
  title = "EXTRA NARRATIVE",
  includeLottie = false,
  analyticsToken = "",
  children,
}: LayoutProps) {
  const isDev = import.meta.env.DEV;
  const stylesheetHref = isDev
    ? "/src/styles/app.css"
    : `/assets/styles.css?v=${buildId}`;
  const lottieScriptSrc = isDev
    ? "/src/client/lottie.ts"
    : `/assets/lottie.js?v=${buildId}`;

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta
          name="description"
          content="我们是额外叙事Extra Narrative，一家小型多元创意型设计工作室，2017年成立于上海，为海内外领先客户提供设计服务。我们专注于平面设计、视觉传达与插画，为企业实现永续的经营而努力。"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href={stylesheetHref} />
        {isDev && <script type="module" src="/@vite/client" />}
      </head>
      <body class="font-noway">
        <div class="w-full flex justify-center">
          <div class="w-full max-w-screen-xl">
            <SiteHeader />
            <div>{children}</div>
            <SiteFooter />
          </div>
        </div>
        {includeLottie && <script type="module" src={lottieScriptSrc} />}
        {analyticsToken ? (
          <script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}
