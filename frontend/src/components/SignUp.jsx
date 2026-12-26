import { useState } from "react";
import Button from "./Button";
import Field from "./Field";
import { registerEmail } from "../services/api";

export default function SignUp({ go, notify }) {
  const [mode, setMode] = useState("mobile");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emailMode = mode === "email";

  function switchMode() {
    setMode(emailMode ? "mobile" : "email");
    setValue("");
    setError("");
  }

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (!emailMode) {
      setError("Mobile registration is not configured yet.");
      return;
    }

    if (!value.trim()) {
      setError("Enter your email address.");
      return;
    }

    setLoading(true);
    try {
      const result = await registerEmail(value);
      notify(result.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-full w-full max-w-[400px] mx-auto flex flex-col px-5 pb-5">
      <div className="h-14 flex items-center">
        <button
          type="button"
          aria-label="Back"
          onClick={() => go("login")}
          className="-ml-2 w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/5"
        >
          <span className="text-2xl">‹</span>
        </button>
      </div>
      <h1 className="mt-2 text-[28px] leading-tight font-bold">
        {emailMode ? "What’s your email?" : "What’s your mobile number?"}
      </h1>
      <p className="mt-2 mb-6 text-[#C7C7CC]">
        {emailMode
          ? "Enter an email where you can be reached."
          : "Enter the mobile number where you can be reached."}{" "}
        No one will see this on your profile.
      </p>
      <form noValidate onSubmit={submit} className="flex flex-col gap-3">
        <Field
          label={emailMode ? "Email address" : "Mobile number"}
          type={emailMode ? "email" : "tel"}
          inputMode={emailMode ? "email" : "tel"}
          autoComplete={emailMode ? "email" : "tel"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <p className="text-[13px] leading-relaxed text-[#98989F] mb-2">
          {emailMode
            ? "FunGram will use this email for account verification."
            : "FunGram uses SMS verification to confirm your mobile number."}
        </p>
        {error && (
          <p role="alert" className="text-sm text-[#FF8A8A]">
            {error}
          </p>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Next"}
        </Button>
        <Button kind="gray" onClick={switchMode}>
          {emailMode ? "Sign up with mobile number" : "Sign up with email"}
        </Button>
      </form>
      <div className="mt-auto pt-8 text-center text-[#6AA8FF]">
        <button
          type="button"
          className="py-2 px-3 rounded-lg font-semibold text-sm"
          onClick={() => go("login")}
        >
          I already have an account
        </button>
      </div>
    </main>
  );
}
