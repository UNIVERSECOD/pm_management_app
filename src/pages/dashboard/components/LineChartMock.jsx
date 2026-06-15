export default function LineChartMock() {
  const points = [16, 22, 25, 20, 24, 28, 30, 26, 24, 27, 31, 29];
  const labels = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];

  return (
    <div className="h-48">
      <div className="relative h-36 border-b border-l border-line">
        <svg className="h-full w-full overflow-visible" viewBox="0 0 360 130" preserveAspectRatio="none">
          <polyline
            fill="none"
            points={points.map((point, index) => `${index * 32 + 8},${120 - point * 3}`).join(" ")}
            stroke="#0f6ae8"
            strokeWidth="3"
          />
          {points.map((point, index) => (
            <circle key={index} cx={index * 32 + 8} cy={120 - point * 3} fill="#0f6ae8" r="3" />
          ))}
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-12 text-center text-[11px] text-slate-500">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
