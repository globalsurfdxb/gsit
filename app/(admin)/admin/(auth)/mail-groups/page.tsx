"use client";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { toast } from "sonner";
import { Mail, Pencil, Plus, Send, Trash2, X } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import AdminCustomButton from "@/app/components/common/AdminCustomButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { FORM_KEY_CATEGORIES, type FormKey } from "@/app/types/formSubmission";
import { formDefinition } from "@/app/lib/form-registry";

type Group = {
  _id?: string;
  name: string;
  isDefault: boolean;
  enabled: boolean;
  to: string[];
  cc: string[];
  bcc: string[];
  formKeys: string[];
};

const ALL_FORMS = (Object.keys(FORM_KEY_CATEGORIES) as FormKey[])
  .map((key) => ({ key, title: formDefinition(key).title }))
  .sort((a, b) => a.title.localeCompare(b.title));

const formTitle = (key: string) => ALL_FORMS.find((form) => form.key === key)?.title ?? key;
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const emptyGroup = (): Group => ({ name: "", isDefault: false, enabled: true, to: [], cc: [], bcc: [], formKeys: [] });

/** Email chips: type an address and press Enter, comma or Tab to add it. */
function EmailInput({ label, value, onChange }: { label: string; value: string[]; onChange: (next: string[]) => void }) {
  const [draft, setDraft] = useState("");

  const commit = () => {
    const parts = draft.split(/[\s,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean);
    if (!parts.length) return true;
    const bad = parts.find((item) => !EMAIL_PATTERN.test(item));
    if (bad) {
      toast.error(`"${bad}" is not a valid email`);
      return false;
    }
    onChange([...new Set([...value, ...parts])]);
    setDraft("");
    return true;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (["Enter", ",", ";"].includes(event.key) || (event.key === "Tab" && draft.trim())) {
      event.preventDefault();
      commit();
    } else if (event.key === "Backspace" && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="font-bold">{label}</Label>
      <div className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1.5">
        {value.map((email) => (
          <span key={email} className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-sm text-[#114A9F]">
            {email}
            <button type="button" aria-label={`Remove ${email}`} onClick={() => onChange(value.filter((item) => item !== email))}>
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        ))}
        <input
          className="min-w-[180px] flex-1 border-0 bg-transparent text-sm outline-none"
          placeholder={value.length ? "" : "name@company.com, press Enter"}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={commit}
        />
      </div>
    </div>
  );
}

const MailGroupsPage = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [configured, setConfigured] = useState(true);
  const [from, setFrom] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Group | null>(null);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);

  const load = () =>
    fetch("/api/admin/mail-groups")
      .then((res) => res.json())
      .then((data) => {
        setGroups(data.data ?? []);
        setConfigured(Boolean(data.configured));
        setFrom(data.from ?? "");
      })
      .catch(() => toast.error("Failed to load mail groups"))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  /** Which group each form is in now, so the editor can say "moves from X". */
  const ownerOf = useMemo(() => {
    const map = new Map<string, Group>();
    for (const group of groups) if (!group.isDefault) for (const key of group.formKeys) map.set(key, group);
    return map;
  }, [groups]);

  const defaultFormCount = ALL_FORMS.filter((form) => !ownerOf.has(form.key)).length;

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.isDefault && !editing.name.trim()) return toast.error("Give the group a name");
    if (editing.enabled && editing.to.length === 0) return toast.error("Add at least one To address");

    setSaving(true);
    try {
      const response = await fetch(editing._id ? `/api/admin/mail-groups/${editing._id}` : "/api/admin/mail-groups", {
        method: editing._id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await response.json();
      if (!response.ok) return toast.error(data.message ?? "Failed to save group");
      toast.success(data.message ?? "Saved");
      setEditing(null);
      await load();
    } catch {
      toast.error("Failed to save group");
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async (group: Group) => {
    if (group.to.length === 0) return toast.error("Add at least one To address first");
    setTesting(true);
    try {
      const response = await fetch("/api/admin/mail-groups/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: group.to, cc: group.cc, bcc: group.bcc }),
      });
      const data = await response.json();
      if (response.ok) toast.success(data.message);
      else toast.error(data.message ?? "Test email failed");
    } catch {
      toast.error("Test email failed");
    } finally {
      setTesting(false);
    }
  };

  const handleDelete = async (group: Group) => {
    const response = await fetch(`/api/admin/mail-groups/${group._id}`, { method: "DELETE" });
    const data = await response.json();
    if (response.ok) {
      toast.success(data.message);
      load();
    } else {
      toast.error(data.message ?? "Failed to delete group");
    }
  };

  const toggleForm = (key: string) =>
    setEditing((prev) =>
      prev && {
        ...prev,
        formKeys: prev.formKeys.includes(key) ? prev.formKeys.filter((item) => item !== key) : [...prev.formKeys, key],
      },
    );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Mail Groups</h1>
          <p className="text-sm text-gray-500">
            Choose who is emailed when a website form is submitted. Forms not in any group go to the Default group.
          </p>
        </div>
        <AdminCustomButton type="button" className="gap-1.5 text-white" onClick={() => setEditing(emptyGroup())} disabled={loading}>
          <Plus className="h-4 w-4" />
          New group
        </AdminCustomButton>
      </div>

      {!loading && !configured && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Emails are not being sent: <code>RESEND_API_KEY</code> is not set on the server.
        </div>
      )}
      {!loading && from && <p className="-mt-3 text-xs text-gray-500">Sent from: {from}</p>}

      {editing && (
        <div className="flex flex-col gap-5 rounded-xl border border-[#114A9F]/20 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">
              {editing._id ? `Edit ${editing.isDefault ? "Default group" : editing.name || "group"}` : "New group"}
            </h2>
            <button type="button" aria-label="Close" onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-700">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-1.5">
              <Label className="font-bold">Group name</Label>
              <Input
                noVariables
                value={editing.name}
                disabled={editing.isDefault}
                placeholder="e.g. HR, Sales, AV team"
                onChange={(event) => setEditing({ ...editing, name: event.target.value })}
              />
            </div>
            <label className="flex items-center gap-2 self-end pb-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={editing.enabled}
                onChange={(event) => setEditing({ ...editing, enabled: event.target.checked })}
              />
              Send emails
            </label>
          </div>

          <EmailInput label="To" value={editing.to} onChange={(to) => setEditing({ ...editing, to })} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <EmailInput label="CC" value={editing.cc} onChange={(cc) => setEditing({ ...editing, cc })} />
            <EmailInput label="BCC" value={editing.bcc} onChange={(bcc) => setEditing({ ...editing, bcc })} />
          </div>

          {editing.isDefault ? (
            <p className="text-sm text-gray-500">The Default group receives every form that is not in another group.</p>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label className="font-bold">Forms in this group</Label>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={editing.formKeys.length === ALL_FORMS.length}
                    ref={(input) => {
                      if (input) input.indeterminate = editing.formKeys.length > 0 && editing.formKeys.length < ALL_FORMS.length;
                    }}
                    onChange={(event) =>
                      setEditing({ ...editing, formKeys: event.target.checked ? ALL_FORMS.map((form) => form.key) : [] })
                    }
                  />
                  Select all ({editing.formKeys.length}/{ALL_FORMS.length})
                </label>
              </div>
              <p className="text-xs text-gray-500">A form can be in one group only. Ticking a form here moves it out of its current group.</p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {ALL_FORMS.map((form) => {
                  const owner = ownerOf.get(form.key);
                  const elsewhere = owner && owner._id !== editing._id ? owner.name : "";
                  return (
                    <label key={form.key} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-gray-50">
                      <input type="checkbox" checked={editing.formKeys.includes(form.key)} onChange={() => toggleForm(form.key)} />
                      <span className="text-gray-800">{form.title}</span>
                      {elsewhere && <span className="text-xs text-gray-400">(now in {elsewhere})</span>}
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <AdminCustomButton
              type="button"
              dark={false}
              bgButton="bg-gray-100"
              className="gap-1.5 !text-gray-700"
              onClick={() => handleTest(editing)}
              loading={testing}
            >
              <Send className="h-4 w-4" />
              Send test email
            </AdminCustomButton>
            <AdminCustomButton type="button" className="text-white" onClick={handleSave} loading={saving}>
              {saving ? "Saving" : "Save"}
            </AdminCustomButton>
          </div>
        </div>
      )}

      {loading ? (
        <AdminLoader />
      ) : (
        <div className="flex flex-col gap-3">
          {groups.map((group) => (
            <div key={group._id} className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-[#114A9F]" />
                  <h3 className="font-semibold text-gray-900">{group.isDefault ? "Default" : group.name}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${group.enabled ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}
                  >
                    {group.enabled ? "On" : "Off"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...group })}
                    className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  {!group.isDefault && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete {group.name}?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Its forms will go back to the Default group.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel asChild>
                            <AdminCustomButton type="button" dark={false} bgButton="bg-gray-100" className="!text-gray-700">
                              Cancel
                            </AdminCustomButton>
                          </AlertDialogCancel>
                          <AlertDialogAction asChild onClick={() => handleDelete(group)}>
                            <AdminCustomButton type="button" bgButton="bg-red-600" hoverBg="bg-red-700" className="text-white">
                              Delete
                            </AdminCustomButton>
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </div>

              <dl className="grid grid-cols-[60px_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-gray-500">To</dt>
                <dd className="text-gray-900">{group.to.join(", ") || <span className="text-amber-600">Not set</span>}</dd>
                {group.cc.length > 0 && (
                  <>
                    <dt className="text-gray-500">CC</dt>
                    <dd className="text-gray-900">{group.cc.join(", ")}</dd>
                  </>
                )}
                {group.bcc.length > 0 && (
                  <>
                    <dt className="text-gray-500">BCC</dt>
                    <dd className="text-gray-900">{group.bcc.join(", ")}</dd>
                  </>
                )}
                <dt className="text-gray-500">Forms</dt>
                <dd className="text-gray-700">
                  {group.isDefault
                    ? `${defaultFormCount} form${defaultFormCount === 1 ? "" : "s"} (all not in another group)`
                    : group.formKeys.length
                      ? group.formKeys.map(formTitle).join(", ")
                      : <span className="text-gray-400">No forms yet</span>}
                </dd>
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MailGroupsPage;
