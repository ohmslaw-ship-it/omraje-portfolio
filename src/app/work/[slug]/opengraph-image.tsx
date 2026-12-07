import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProjectBySlug, projects } from "@/content/projects";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const generalSansRegular = await readFile(
  join(process.cwd(), "src/fonts/GeneralSans-Regular.ttf")
);
const generalSansSemibold = await readFile(
  join(process.cwd(), "src/fonts/GeneralSans-Semibold.ttf")
);

const ogFonts = [
  {
    name: "General Sans",
    data: generalSansRegular,
    weight: 400 as const,
    style: "normal" as const,
  },
  {
    name: "General Sans",
    data: generalSansSemibold,
    weight: 600 as const,
    style: "normal" as const,
  },
];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProjectBySlug(params.slug);
  const alt = project
    ? `${project.title} — ${site.name}`
    : site.name;

  return [
    {
      id: "default",
      alt,
      size,
      contentType,
    },
  ];
}

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpengraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "#050505",
            color: "#f4f4f5",
            padding: "80px 96px",
            fontFamily: "General Sans",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {site.name}
          </div>
        </div>
      ),
      { ...size, fonts: ogFonts }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050505",
          color: "#f4f4f5",
          padding: "80px 96px",
          fontFamily: "General Sans",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#f4f4f5",
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 32,
              fontWeight: 400,
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
              lineHeight: 1.35,
              maxWidth: 960,
            }}
          >
            {project.oneLiner}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              width: 80,
              height: 2,
              background: "#27272a",
              marginBottom: 28,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 600,
              color: "#f4f4f5",
              letterSpacing: "-0.02em",
            }}
          >
            {site.name}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts }
  );
}