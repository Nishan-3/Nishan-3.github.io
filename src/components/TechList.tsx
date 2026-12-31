export function TechList({ name, items }: { name: string; items: string[] }) {
  return <ul className="tech-list" aria-label={`${name} technologies`}>{items.map(item => <li key={item}>{item}</li>)}</ul>
}
