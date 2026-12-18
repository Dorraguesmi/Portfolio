// A little editor window: three dots, a file name, and a picture inside.
export default function CodeWindow({ file, className = '', children }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar" aria-hidden="true"><i /><i /><i /><span>{file}</span></div>
      <div className="window-view">{children}</div>
    </div>
  );
}
