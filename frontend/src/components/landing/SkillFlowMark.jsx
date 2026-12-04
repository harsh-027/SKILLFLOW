export default function SkillFlowMark({ className = "" }) {
  return (
    <span className={`skillflow-mark ${className}`} aria-hidden="true">
      <img src="/logo.svg" alt="" />
    </span>
  );
}
