"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { idle, type FormState } from "@/lib/form-state";

/** Hides one tracking update from the customer, after a confirmation: it cannot be restored from here. */
export function RemoveUpdate({ id, eventId, label, action }: { id: string; eventId: string; label: string; action: (prev: FormState, fd: FormData) => Promise<FormState> }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(action, idle);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className="admin-btn">
          Remove…<span className="sr-only"> {label}</span>
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remove “{label}”?</DialogTitle>
          <DialogDescription>The customer will no longer see it. It stays in the history here, marked as removed. To bring it back, post it again.</DialogDescription>
        </DialogHeader>
        {state.status === "error" && <p role="alert" className="text-sm font-medium text-destructive">{state.message}</p>}
        <form action={formAction}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="eventId" value={eventId} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="destructive" disabled={pending}>{pending ? "Removing…" : "Remove update"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
