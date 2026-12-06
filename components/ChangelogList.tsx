import Link from "next/link";
import Markdown from "./Markdown";
import { projects, type Entry } from "@/lib/changelog";

const date = new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function ChangelogList({ entries, showProject }: { entries: Entry[]; showProject?: boolean }) {
  if (entries.length === 0) return <p className="muted">Nothing yet.</p>;
  return (
    <ol className="changelog">
      {entries.map((e) => (
        <li key={`${e.project}-${e.label}`} className="card">
          <p className="meta">
            <time dateTime={e.date}>{date.format(new Date(e.date))}</time>
            {showProject && <> · <Link href={`/changelog/${e.project}`}>{projects[e.project].name}</Link></>}
            {" · "}<a href={e.url}>{e.label}</a>
          </p>
          <h3>{e.title}</h3>
          {e.body && (e.kind === "release" ? (
            <div className="md"><Markdown>{e.body}</Markdown></div>
          ) : (
            <details>
              <summary>Details</summary>
              <div className="md"><Markdown>{e.body}</Markdown></div>
            </details>
          ))}
        </li>
      ))}
    </ol>
  );
}
