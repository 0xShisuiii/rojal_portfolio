import VideoLoop from "./VideoLoop";

export default function Phone({ id, dur, href, label }) {
  const inner = (
    <>
      <VideoLoop id={id} />
      <span className="rec" />
      {dur ? <span className="dur">{dur}</span> : null}
    </>
  );
  if (!href) return <div className="phone">{inner}</div>;
  const external = href.startsWith("http");
  return (
    <a className="phone" href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  );
}
