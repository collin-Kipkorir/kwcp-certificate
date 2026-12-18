import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import {
  FiArrowRight,
  FiCheckCircle,
  FiCreditCard,
  FiLoader,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiSmartphone,
  FiUser,
} from "react-icons/fi";
import coatOfArms from "@/assets/coat-of-arms.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/context/AuthContext";
import { APP_FULL_NAME, APP_NAME, COUNTIES } from "@/utils/constants";

type Mode = "register" | "login";

export function AuthScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    nationalId: "",
    county: "Nairobi",
    password: "",
    confirm: "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const u = await login(form.email, form.password);
        toast.success(`Welcome back, ${u.fullName.split(" ")[0]}`);
      } else {
        if (form.password.length < 6) throw new Error("Password must be at least 6 characters");
        if (form.password !== form.confirm) throw new Error("Passwords do not match");
        const u = await register(form);
        toast.success(`Account created — welcome, ${u.fullName.split(" ")[0]}`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="kenya-bg relative grid min-h-svh overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8rem] bottom-[-10rem] h-96 w-96 rounded-full bg-red-400/10 blur-3xl" />

      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between p-8 text-white lg:flex xl:p-12">
        <div className="kenya-stripe absolute inset-x-0 top-0 h-1.5" />
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur">
            <img src={coatOfArms} alt="Kenya coat of arms" className="h-10 w-10 object-contain" />
          </span>
          <div className="min-w-0">
            <p className="text-2xl font-bold tracking-tight">{APP_NAME}</p>
            <p className="text-sm text-white/70">{APP_FULL_NAME}</p>
          </div>
        </div>

        <div className="max-w-xl space-y-7 py-10">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-white/80 uppercase backdrop-blur">
            Official certification portal
          </span>
          <h2 className="text-4xl leading-[1.12] font-bold tracking-tight xl:text-5xl">
            Certified workers. Verified certificates.
          </h2>
          <p className="max-w-lg text-base leading-7 text-white/70">
            A secure, simple way to create, verify and download official Kenyan worker certificates.
          </p>
          <ul className="grid gap-3 text-sm text-white/90">
            {[
              { icon: FiShield, text: "QR-verified certificates issued in your name" },
              { icon: FiSmartphone, text: "Pay securely with M-Pesa STK Push" },
              { icon: FiCheckCircle, text: "Instant PDF, PNG and print-ready A4 download" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-sm">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs tracking-wide text-white/55">
          Secure access · Verified records · Instant downloads
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative z-10 flex items-center justify-center px-4 py-6 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="animate-in fade-in slide-in-from-bottom-3 w-full max-w-xl">
          <div className="mb-5 flex items-center justify-center gap-3 text-center text-white lg:hidden">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/20 bg-white/10 shadow-lg">
              <img src={coatOfArms} alt="Kenya coat of arms" className="h-9 w-9 object-contain" />
            </span>
            <div className="min-w-0 text-left">
              <p className="text-xl font-bold tracking-tight">{APP_NAME}</p>
              <p className="text-xs text-white/70">{APP_FULL_NAME}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/70 bg-card/95 p-5 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:p-8 lg:p-9">
            <div className="mb-7 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1" role="tablist" aria-label="Account access">
              {(["login", "register"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                    mode === m
                      ? "bg-card text-foreground shadow-sm ring-1 ring-border/70"
                      : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  {m === "register" ? "Create account" : "Log in"}
                </button>
              ))}
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">
              {mode === "register" ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {mode === "register"
                ? "Start your professional certification journey."
                : "Log in to generate and download your certificates."}
            </p>

            <form onSubmit={onSubmit} className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {mode === "register" ? (
                <Field
                  id="fullName"
                  label="Full Name"
                  className="sm:col-span-2"
                  value={form.fullName}
                  onChange={(v) => set("fullName", v)}
                  placeholder="Enter your full name"
                  icon={<FiUser />}
                  autoComplete="name"
                />
              ) : null}

              <Field
                id="email"
                label="Email"
                type="email"
                className={mode === "login" ? "sm:col-span-2" : ""}
                value={form.email}
                onChange={(v) => set("email", v)}
                placeholder="Email"
                icon={<FiMail />}
                autoComplete="email"
              />

              {mode === "register" ? (
                <>
                  <Field
                    id="phone"
                    label="Phone (M-Pesa)"
                    value={form.phone}
                    onChange={(v) => set("phone", v)}
                    placeholder="+254 7..."
                    icon={<FiPhone />}
                    autoComplete="tel"
                  />
                  <Field
                    id="nationalId"
                    label="National ID"
                    value={form.nationalId}
                    onChange={(v) => set("nationalId", v)}
                    icon={<FiCreditCard />}
                    autoComplete="off"
                  />
                  <div className="relative space-y-2">
                    <Label htmlFor="county">County</Label>
                    <Select value={form.county} onValueChange={(v) => set("county", v)}>
                      <SelectTrigger id="county" className="h-12 pl-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-64">
                        {COUNTIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FiMapPin className="pointer-events-none absolute top-[2.65rem] left-3 h-4 w-4 text-muted-foreground" />
                  </div>
                </>
              ) : null}

              <Field
                id="password"
                label="Password"
                type="password"
                className={mode === "login" ? "sm:col-span-2" : ""}
                value={form.password}
                onChange={(v) => set("password", v)}
                icon={<FiLock />}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />

              {mode === "register" ? (
                <Field
                  id="confirm"
                  label="Confirm Password"
                  type="password"
                  value={form.confirm}
                  onChange={(v) => set("confirm", v)}
                  icon={<FiLock />}
                  autoComplete="new-password"
                />
              ) : null}

              <Button type="submit" disabled={loading} className="mt-1 h-12 w-full text-sm font-semibold sm:col-span-2">
                {loading ? <FiLoader className="mr-2 h-4 w-4 animate-spin" /> : null}
                {loading
                  ? "Please wait…"
                  : mode === "register"
                    ? "Create account"
                    : "Log in"}
                {!loading ? <FiArrowRight className="ml-2 h-4 w-4" /> : null}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {mode === "register" ? "Already have an account?" : "New to KWCP?"}{" "}
              <button
                type="button"
                className="font-semibold text-primary hover:underline"
                onClick={() => setMode(mode === "register" ? "login" : "register")}
              >
                {mode === "register" ? "Log in" : "Create one"}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
  icon,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  className?: string;
  icon?: ReactNode;
  autoComplete?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        {icon ? (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground [&>svg]:h-4 [&>svg]:w-4">
            {icon}
          </span>
        ) : null}
        <Input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          required
          maxLength={120}
          autoComplete={autoComplete}
          className={icon ? "h-12 pl-10" : "h-12"}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
