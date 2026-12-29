"use client";

import { useActionState, useState, type KeyboardEvent } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { idle } from "@/lib/form-state";
import { cn } from "@/lib/utils";
import { login } from "@/server/actions/admin/auth";

const field = "h-12 w-full rounded-lg border bg-card pl-11 text-[15px] outline-none transition-shadow focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-destructive";
const icon = "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground";

export function LoginForm() {
  const [attempts, setAttempts] = useState(0);
  const [state, action, pending] = useActionState(login, idle);
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const failed = state.status === "error" && !pending;
  const checkCaps = (e: KeyboardEvent) => setCaps(e.getModifierState("CapsLock"));

  return (
    <form action={action} onSubmit={() => setAttempts((n) => n + 1)} className="space-y-5">
      {/* Keyed by attempt so a second wrong password shakes again. */}
      {failed && (
        <p key={attempts} role="alert" className="admin-shake flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" aria-hidden /> {state.message}
        </p>
      )}
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-semibold">Email</label>
        <div className="relative">
          <Mail className={icon} aria-hidden />
          <input id="email" name="email" type="email" autoComplete="username" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={failed} className={cn(field, "pr-3")} />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-semibold">Password</label>
        <div className="relative">
          <Lock className={icon} aria-hidden />
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required aria-invalid={failed} aria-describedby={caps ? "caps" : undefined} onKeyDown={checkCaps} onKeyUp={checkCaps} className={cn(field, "pr-12")} />
          <button type="button" onClick={() => setShow((v) => !v)} aria-pressed={show} aria-label="Show password" className="admin-icon-btn absolute top-1/2 right-2 size-9 -translate-y-1/2">
            {show ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>
        {caps && <p id="caps" className="text-xs font-medium text-warning">Caps Lock is on.</p>}
      </div>
      <button type="submit" disabled={pending} className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary text-[15px] font-bold text-white outline-none hover:bg-admin-red-bright focus-visible:ring-4 focus-visible:ring-primary/30 disabled:cursor-wait">
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Signing in…
            <span aria-hidden className="admin-progress absolute bottom-0 left-0 h-1 w-2/5 bg-white/70" />
          </>
        ) : (
          <>
            Sign in <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
