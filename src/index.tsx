import { Hono, type Context } from "hono";
import { html } from "hono/html";
import type { Child } from "hono/jsx";
import { projectDetails, projects } from "virtual:project-data";
import { Layout } from "./components/layout";
import type { WorkerBindings } from "./types";
import { ContactPage } from "./pages/contact";
import { HomePage } from "./pages/home";
import { InfoPage } from "./pages/info";
import { ProjectDetailPage } from "./pages/project-detail";

const app = new Hono<{ Bindings: WorkerBindings }>();

const PAGE_CACHE_CONTROL = "public, max-age=300, s-maxage=3600";

function renderDocument(
  c: Context<{ Bindings: WorkerBindings }>,
  children: Child,
  options?: { title?: string; includeLottie?: boolean; status?: 200 | 404 }
) {
  const status = options?.status ?? 200;
  if (status === 200) {
    c.header("Cache-Control", PAGE_CACHE_CONTROL);
  }
  return c.html(
    html`<!DOCTYPE html>${(
      <Layout
        title={options?.title}
        includeLottie={options?.includeLottie}
        analyticsToken={c.env?.CF_WEB_ANALYTICS_TOKEN}
      >
        {children}
      </Layout>
    )}`,
    status
  );
}

app.get("/", (c) => {
  return renderDocument(c, <HomePage projects={projects} />, {
    includeLottie: true,
  });
});

app.get("/info", (c) => {
  return renderDocument(c, <InfoPage />, {
    title: "Info | EXTRA NARRATIVE",
  });
});

app.get("/contact", (c) => {
  return renderDocument(c, <ContactPage />, {
    title: "Contact | EXTRA NARRATIVE",
  });
});

app.get("/project/detail/:slug", (c) => {
  const slug = c.req.param("slug");
  const detail = projectDetails[slug];
  if (!detail) {
    return c.notFound();
  }

  const currentProjectNum = Number(slug);
  const totalProjectNum = projects.length;
  const nextProjectNum =
    currentProjectNum < totalProjectNum ? currentProjectNum + 1 : 1;
  const nextSlug = String(nextProjectNum).padStart(2, "0");
  const nextDetail = projectDetails[nextSlug];

  return renderDocument(
    c,
    <ProjectDetailPage
      projectDetail={detail}
      nextSlug={nextSlug}
      nextLeftTopic={nextDetail?.leftTopic}
      nextRightTopic={nextDetail?.rightTopic}
    />,
    {
      title: detail.leftTopic
        ? `${detail.leftTopic} | EXTRA NARRATIVE`
        : "EXTRA NARRATIVE",
    }
  );
});

app.notFound((c) => {
  return renderDocument(
    c,
    <div class="w-full py-32 text-center">
      <h1 class="text-3xl font-light">404 — Page Not Found</h1>
      <p class="mt-6">
        <a href="/" class="text-extra-red hover:underline">
          Back to work
        </a>
      </p>
    </div>,
    { title: "404 | EXTRA NARRATIVE", status: 404 }
  );
});

export default app;
