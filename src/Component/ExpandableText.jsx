// import { IoMdClose } from "react-icons/io";

// Stateless Popup Dropdown / Popover Feature (No useState used)
export const ExpandableText = ({ text, id, maxLength = 16 }) => {
  if (!text || text.length <= maxLength) {
    return <span className="text-slate-100">{text}</span>;
  }

  const truncatedText = `${text.substring(0, maxLength)}...`;
  const uniqueModalId = `popover-check-${id}`;

  return (
    <div className="relative inline-block w-full group">
      {/* Click Trigger Label */}
      <label
        htmlFor={uniqueModalId}
        className="cursor-pointer hover:text-indigo-300 hover:underline transition-colors font-medium select-none block w-full truncate"
        title="Click to view details"
      >
        {truncatedText}
      </label>

      {/* Hidden engine tracking checkbox status */}
      <input id={uniqueModalId} type="checkbox" className="peer hidden" />

      {/* Full screen transparent intercept shield allowing close actions anywhere on page click */}
      <label
        htmlFor={uniqueModalId}
        className="fixed inset-0 z-[90] hidden peer-checked:block cursor-default bg-transparent"
      />

      {/* THE FIX: Changed from 'absolute' to 'fixed'.
        Using transform -translate-x-1/2 helps keep it safe on mobile screens.
      */}
      <div className="fixed left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 mt-2 z-[100] hidden w-60 rounded-xl border border-white/10 bg-slate-900 p-3.5 shadow-2xl peer-checked:block text-left max-w-[90vw]">
        <div className="text-slate-100 text-xs whitespace-pre-wrap break-words leading-relaxed max-h-[20vh] overflow-y-auto pr-1 w-full font-mono bg-slate-950/60 p-2 rounded-lg border border-white/5">
          {text}
        </div>
      </div>
    </div>
  );
};