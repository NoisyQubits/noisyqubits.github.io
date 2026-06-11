/**
 * A graduated hairline - the lab-notebook ruler that replaces plain borders
 * under section headers. Minor ticks every 2.5%, major every 10%.
 */
export default function TickRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-2 ${className}`}>
      <span className="bg-rule absolute inset-x-0 bottom-0 h-px" />
      {Array.from({ length: 41 }, (_, i) => (
        <span
          key={i}
          className={`absolute bottom-0 w-px ${
            i % 4 === 0 ? "bg-rule-strong h-2" : "bg-rule h-1"
          }`}
          style={{ left: `${i * 2.5}%` }}
        />
      ))}
    </div>
  );
}
