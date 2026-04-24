import { Controller, useFormContext } from "react-hook-form";

function FormController({
  name,
  type,
  label,
  placeholder,
  options = [],
  accept,
  defaultValue,
  disabled = false,
  className = "",
}) {
  const {
    register,
    control,
    formState: { errors, touchedFields, submitCount },
  } = useFormContext();

  const error = errors[name];
  const showError = error && (touchedFields[name] || submitCount > 0);
  const baseInputClass = [
    "w-full rounded-lg border px-3 py-2 text-slate-900 transition focus:outline-none focus:ring-2 focus:ring-blue-500",
    showError
      ? "border-red-300 bg-red-50/70"
      : "border-slate-200 bg-white/90 focus:border-blue-400",
    disabled ? "cursor-not-allowed opacity-60" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const fieldLabel = label ? (
    <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
      {label}
    </label>
  ) : null;

  const renderError = () =>
    showError ? (
      <p className="mt-1 text-sm text-red-500">{error.message}</p>
    ) : null;

  if (type === "select") {
    return (
      <div>
        {fieldLabel}
        <select
          id={name}
          disabled={disabled}
          defaultValue={defaultValue ?? ""}
          className={baseInputClass}
          {...register(name)}
        >
          <option value="">{placeholder ?? "Select an option"}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {renderError()}
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ?? false}
        render={({ field }) => (
          <div>
            <label
              htmlFor={name}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-700"
            >
              <input
                id={name}
                type="checkbox"
                checked={Boolean(field.value)}
                onChange={(event) => field.onChange(event.target.checked)}
                onBlur={field.onBlur}
                disabled={disabled}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <span>{label}</span>
            </label>
            {renderError()}
          </div>
        )}
      />
    );
  }

  if (type === "file") {
    return (
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ?? null}
        render={({ field }) => (
          <div>
            {fieldLabel}
            <input
              id={name}
              type="file"
              accept={accept}
              disabled={disabled}
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(event.target.files?.[0] ?? null)}
              className={`${baseInputClass} file:mr-4 file:rounded-full file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700`}
            />
            {renderError()}
          </div>
        )}
      />
    );
  }

  return (
    <div>
      {fieldLabel}
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        defaultValue={defaultValue}
        className={baseInputClass}
        {...register(name)}
      />
      {renderError()}
    </div>
  );
}

export default FormController;
