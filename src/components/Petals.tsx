const petals = Array.from({ length: 14 }, (_, index) => index);

export function Petals() {
  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((index) => (
        <span key={index} className={`petal petal-${index + 1}`} />
      ))}
    </div>
  );
}
