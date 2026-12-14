export default function PageHead({
  kicker,
  children,
  lead,
}: {
  kicker: string;
  children: React.ReactNode;
  lead?: string;
}) {
  return (
    <section className="pagehead wrap">
      <p className="label pagehead__kicker">{kicker}</p>
      <h1 className="display">{children}</h1>
      {lead && <p className="pagehead__lead">{lead}</p>}
    </section>
  );
}
