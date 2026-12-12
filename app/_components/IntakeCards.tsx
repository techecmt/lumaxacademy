import { FiCheck } from "react-icons/fi";

export type IntakeMonth = { value: string; label: string; year: number };

/**
 * Intake picker as a native radio group, so arrow keys, screen readers and
 * required-field validation work without extra code.
 */
export default function IntakeCards({
  months,
  value,
  onChange,
}: {
  months: IntakeMonth[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-wide text-[#193764]/80 sm:text-xs sm:normal-case sm:tracking-normal sm:text-[#193764]">
        Which intake would you like to join?{" "}
        <span className="text-red-500" aria-hidden>
          *
        </span>
      </legend>
      <div className="grid grid-cols-3 gap-2 max-[359px]:gap-1.5 sm:gap-3">
        {months.map((m) => (
          <label key={m.value} className="group relative cursor-pointer">
            <input
              type="radio"
              name="startMonth"
              value={m.value}
              checked={value === m.value}
              onChange={() => onChange(m.value)}
              required
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <span className="pointer-events-none flex h-full flex-col rounded-xl border-2 border-[#dfe5ed] bg-white px-2.5 py-2.5 text-[#193764] max-[359px]:px-1.5 transition-colors duration-200 group-hover:border-[#faa426] peer-checked:border-[#193764] peer-checked:bg-[#193764] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#faa426] peer-focus-visible:ring-offset-2 sm:px-4 sm:py-3">
              <span className="text-[13px] font-extrabold leading-tight max-[359px]:text-[11px] sm:text-base">
                {m.label}
              </span>
              <span className="mt-0.5 text-xs font-semibold opacity-75">
                {m.year}
              </span>
              {/* Always takes up a row, so choosing a card never shifts the form. */}
              <span className="mt-2 flex h-4 items-center gap-1.5 text-[11px] font-bold text-[#faa426] max-[359px]:gap-1 sm:text-xs">
                {value === m.value ? (
                  <>
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#faa426] text-[#193764]">
                      <FiCheck className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    Selected
                  </>
                ) : (
                  <span className="h-4 w-4 rounded-full border-2 border-[#b4c0d0]" />
                )}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
