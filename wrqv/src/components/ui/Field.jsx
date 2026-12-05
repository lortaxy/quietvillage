/** Labelled form control. Pass the input, select or textarea as children. */
export default function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
    </label>
  );
}
