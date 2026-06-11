const TricolorBar = ({ className = "" }) => (
  <div className={`flex h-1 w-full ${className}`} aria-hidden="true">
    <div className="flex-1 bg-saffron" />
    <div className="flex-1 bg-white dark:bg-slate-200" />
    <div className="flex-1 bg-india-green" />
  </div>
);

export default TricolorBar;
