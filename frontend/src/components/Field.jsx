export default function Field({ label, error, trailing, ...props }) {
  return (
    <div>
      <div
        className={`flex items-center h-14 rounded-2xl bg-[#2C2C2E] border focus-within:border-[#3D8BFF] ${
          error ? "border-[#FF6B6B]" : "border-[#3A3A3C]"
        }`}
      >
        <input
          aria-label={label}
          placeholder={label}
          aria-invalid={!!error}
          autoCapitalize="none"
          spellCheck="false"
          className="flex-1 min-w-0 h-full bg-transparent px-4 text-base placeholder-[#98989F] outline-none"
          {...props}
        />
        {trailing}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 px-2 text-sm text-[#FF8A8A]">
          {error}
        </p>
      )}
    </div>
  );
}
