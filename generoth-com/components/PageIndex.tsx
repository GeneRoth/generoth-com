// A short "On this page" list of jump links for longer pages.
export default function PageIndex({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className="page-index" aria-label="On this page">
      <p>On this page</p>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`}>{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
