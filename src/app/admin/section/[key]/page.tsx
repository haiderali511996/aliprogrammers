import { notFound } from "next/navigation";
import JsonEditor from "../../JsonEditor";
import Shell from "../../Shell";
import { sectionInfo } from "../../sections";
import { defaultSite, readSite, type SectionKey } from "@/lib/content";

export default async function SectionPage({ params }: PageProps<"/admin/section/[key]">) {
  const { key } = await params;
  const info = sectionInfo[key];
  if (!info || !(key in defaultSite)) notFound();
  return (
    <Shell active={key}>
      <Editor sectionKey={key as SectionKey} label={info.label} help={info.help} />
    </Shell>
  );
}

async function Editor({ sectionKey, label, help }: { sectionKey: SectionKey; label: string; help: string }) {
  const site = await readSite();
  return (
    <>
      <h1>{label}</h1>
      <p className="adm__help">{help}</p>
      <JsonEditor sectionKey={sectionKey} initial={site[sectionKey]} template={defaultSite[sectionKey]} />
    </>
  );
}
