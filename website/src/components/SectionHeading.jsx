export default function SectionHeading({ index, label, title, lede, align = 'left' }) {
  return (
    <header className={`section-head section-head--${align}`}>
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__rule" />
        {label}
      </p>
      <h2 className="section-head__title">{title}</h2>
      {lede && <p className="section-head__lede">{lede}</p>}
    </header>
  );
}
