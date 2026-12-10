// Splits text into words that light up one by one as the scene scrolls (driven by --q).
export default function Words({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={className}>
      {words.map((w, i) => (
        <span key={i} className="w" style={{ ["--wi" as string]: (i / words.length).toFixed(3) }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
