/** A plain GET form: it works before (and without) JavaScript. */
export function TrackForm({ value, error }: { value?: string; error?: string }) {
  return (
    <form method="get" action="/track/" role="search" className="w-full">
      <label htmlFor="n" className="mb-1.5 block text-sm font-bold">Tracking number</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="n"
          name="n"
          required
          defaultValue={value}
          maxLength={20}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="VX7K2M9P"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "n-error" : undefined}
          className="h-12 min-w-0 flex-1 border border-option-border bg-paper px-4 text-lg font-semibold tracking-wider text-ink uppercase focus-visible:outline-2 focus-visible:outline-brand-red"
        />
        <button type="submit" className="h-12 bg-brand-red px-8 font-bold text-paper slant hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
          Track
        </button>
      </div>
      {error && <p id="n-error" role="alert" className="mt-2 text-sm font-medium text-brand-red">{error}</p>}
    </form>
  );
}
