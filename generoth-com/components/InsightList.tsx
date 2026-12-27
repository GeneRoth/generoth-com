import Link from "next/link";
import { formatDate, type InsightMeta } from "@/lib/insights";

export default function InsightList({
  items,
  showTags = false,
  headingLevel = 3,
}: {
  items: InsightMeta[];
  showTags?: boolean;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="insight-list">
      {items.map((item) => (
        <li key={item.slug}>
          <H className="insight-title">
            <Link href={`/insights/${item.slug}`}>{item.title}</Link>
          </H>
          <p className="insight-date">
            <time dateTime={item.date}>{formatDate(item.date)}</time>
            {item.edition ? ` \u00b7 ${item.edition}` : ""}
          </p>
          <p className="insight-summary">{item.summary}</p>
          {showTags && item.tags.length > 0 && (
            <ul className="tag-list" aria-label="Tags">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
