export default function Stamp({ value }: { value: number | null }) {
  return value === null ? (
    <span className="stamp empty">Нет оценок</span>
  ) : (
    <span className="stamp">{value.toFixed(1)}</span>
  );
}
