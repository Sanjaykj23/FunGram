const focus =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8AB8FF]";

const styles = {
  primary: "bg-[#1877F2] hover:bg-[#2D86FF] text-white",
  gray: "bg-[#3A3A3C] hover:bg-[#48484A] text-white",
  outline: "border border-[#3D8BFF] text-[#6AA8FF] hover:bg-[#3D8BFF]/10",
  social: "bg-[#2C2C2E] hover:bg-[#3A3A3C] text-[#D1D1D6]"
};

export default function Button({ kind = "primary", children, ...props }) {
  return (
    <button
      type="button"
      className={`w-full h-12 shrink-0 rounded-full font-semibold flex items-center justify-center gap-2 transition active:scale-[.98] ${styles[kind]} ${focus}`}
      {...props}
    >
      {children}
    </button>
  );
}
