import LogoTraceLoader from "@/components/LogoTraceLoader";

type LoadingIndicatorProps = {
  label?: string;
  className?: string;
  iconClassName?: string;
};

export default function LoadingIndicator({
  label = "Loading...",
  className = "",
  iconClassName = "h-12 w-12",
}: LoadingIndicatorProps) {
  return (
    <div
      className={`flex min-h-32 flex-col items-center justify-center gap-3 text-center text-slate-300 ${className}`}
    >
      <LogoTraceLoader
        loading
        size={48}
        className={`text-current ${iconClassName}`}
        ariaLabel={label || "Loading"}
      />
      {label ? <p className="muted">{label}</p> : null}
    </div>
  );
}

export function InlineLoadingIndicator({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center justify-center gap-2">
      <LogoTraceLoader loading size={20} ariaLabel={label} />
      {label}
    </span>
  );
}
