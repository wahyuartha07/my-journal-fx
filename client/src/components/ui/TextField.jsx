function TextField({ label, icon: Icon, error, required, ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm text-muted">
        {label}
        {required && '*'}
      </span>

      <div
        className={`mt-1 flex items-center gap-3 rounded-lg border bg-white px-3 py-2.5 focus-within:border-primary ${
          error ? 'border-danger' : 'border-line-strong'
        }`}
      >
        {Icon && <Icon className="h-5 w-5 text-ink" strokeWidth={1.5} />}
        <input
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          required={required}
          {...inputProps}
        />
      </div>

      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </label>
  );
}

export default TextField;