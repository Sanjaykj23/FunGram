import { useEffect, useState } from "react";
import Login from "./components/Login";
import SignUp from "./components/SignUp";

function readPage() {
  return window.location.hash === "#signup" ? "signup" : "login";
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setPage(readPage());
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast("");
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  function go(destination) {
    setToast("");
    setPage(destination);
    window.location.hash = destination;
  }

  const Page = page === "signup" ? SignUp : Login;

  return (
    <>
      <Page go={go} notify={setToast} />
      <div
        role="status"
        className="fixed inset-x-0 bottom-0 flex justify-center p-4 pointer-events-none"
        style={{
          marginBottom: "env(safe-area-inset-bottom,0px)"
        }}
      >
        {toast && (
          <div className="max-w-[360px] rounded-2xl bg-[#F5F5F7] text-[#1C1C1E] px-4 py-3 text-sm font-semibold shadow-xl">
            {toast}
          </div>
        )}
      </div>
    </>
  );
}
