import { pipelineSteps } from "../../data/mockData.js";

const tones = {
  blue: "bg-blue-50 text-blue-700 ring-blue-100",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-100",
  sky: "bg-sky-50 text-sky-700 ring-sky-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  violet: "bg-violet-50 text-violet-700 ring-violet-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
};

export default function Pipeline() {
  return (
    <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-9">
      {pipelineSteps.map((step, index) => (
        <div key={step.label} className="relative flex flex-col items-center text-center">
          {index < pipelineSteps.length - 1 && <div className="absolute left-1/2 top-5 hidden h-px w-full bg-line lg:block" />}
          <div className={`relative z-10 grid h-11 w-11 place-items-center rounded-full ring-8 ${tones[step.tone]}`}>
            {index + 1}
          </div>
          <span className="mt-3 text-xs font-medium text-ink">{step.label}</span>
          <span className="mt-1 text-sm font-semibold text-brand-700">{step.value}</span>
        </div>
      ))}
    </div>
  );
}
