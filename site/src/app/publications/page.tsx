import { JsonLd } from "../(components)/JsonLd";
import { PublicationsGrid } from "../(components)/PublicationsGrid";
import { publications } from "./data";
import { breadcrumbSchema, generateSchemas } from "@/lib/schema";

const { itemList, schemas } = generateSchemas(publications);

export default function PublicationsPage() {
  return (
    <>
      {/* ItemList schema for publications collection */}
      <JsonLd data={itemList} />
      {/* Individual publication schemas */}
      {schemas.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
      <JsonLd data={breadcrumbSchema(["Publications", "/publications/"])} />
      <main className="min-h-screen px-6 md:px-8 pt-8 pb-16 text-terminal-cyan">
        {/* Page header */}
        <div className="mx-auto max-w-5xl mb-12">
          <p className="text-[11px] tracking-[4px] uppercase text-terminal-cyan-35 mb-4">
            {"// writing, talks & appearances"}
          </p>
          <h1 className="text-[40px] font-bold tracking-tight text-terminal-cyan [text-shadow:0_0_30px_rgba(0,229,229,0.2)] leading-none mb-4">
            Publications
            <span
              className="text-[10px] tracking-[2px] border border-[rgba(0,229,229,0.15)] px-2.5 py-1 ml-4 align-middle font-normal"
              aria-label={`${publications.length} publications`}
            >
              {publications.length}
            </span>
          </h1>
          <p className="text-[13px] text-[rgba(0,229,229,0.5)] leading-[1.7] max-w-[560px]">
            A non-exhaustive collection of blogs, podcasts, articles, conference
            talks, and other publications I&apos;ve created, co-created, or been
            involved in.
          </p>
        </div>

        <PublicationsGrid publications={publications} />
      </main>
    </>
  );
}
