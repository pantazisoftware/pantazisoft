import type { ComponentType, ReactNode } from "react";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import {
  Check,
  FileText,
  FolderOpen,
  Lock,
  MailX,
  ShieldCheck,
  Star,
  Reply,
} from "lucide-react";
import { cn } from "../bookify/cn";
import { d } from "../frames";
import "./scope.css";

/*
 * VayaMail, one replica per feature in the order of `features` in the copy.
 *
 * Each is a piece of VayaMail's own interface, redrawn from its codebase
 * (~/coding/mailmove/apps/web/src): the folder review table
 * (components/wizard/review-step.tsx), the live progress and finished
 * report (components/progress/progress-view.tsx), the hero card and its
 * progress bar (components/landing.tsx, hero-progress.tsx), the mailbox step
 * and its "Connected to …" notice (wizard/mailbox-step.tsx), the steps rail
 * (wizard/steps-nav.tsx), the bulk table and its status pills
 * (bulk/bulk-table.tsx, status-pill.tsx) and the CLI page's terminal
 * (app/cli/page.tsx). Wording and sizes are VayaMail's; data is the example
 * data its own pages use (6,415 messages, Invoices 2025, cPanel → Hostinger).
 * Drawn inside `.vm` for VayaMail's palette and faces; rp-* classes add the
 * motion.
 */

const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-vm-schibsted",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-vm-jetbrains",
});

function Scene({ children }: { children: ReactNode }) {
  return (
    <div className={cn("vm absolute inset-0", schibsted.variable, jetbrains.variable)}>
      {children}
    </div>
  );
}

/** The inset surface (416 × 296), laid out at 1/k and scaled by k. */
function Fit({ k = 1, className, children }: { k?: number; className?: string; children: ReactNode }) {
  return (
    <div className={cn("rp-fill", className)}>
      <div
        className="origin-top-left overflow-hidden"
        style={{ width: 416 / k, height: 296 / k, scale: String(k) }}
      >
        {children}
      </div>
    </div>
  );
}

/** components/toggle.tsx, on or off. */
function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[22px] w-[38px] shrink-0 rounded-full transition-colors",
        on ? "bg-(--vm-blue)" : "bg-(--vm-line)",
      )}
    >
      <span
        className={cn(
          "absolute top-[3px] size-4 rounded-full bg-white shadow-sm",
          on ? "left-[19px]" : "left-[3px]",
        )}
      />
    </span>
  );
}

// ─── 1 · Every folder, matched by role ───────────────────────────────────────

const PLAN = [
  { src: "INBOX", dst: "Inbox", n: "4,812", on: true },
  { src: "INBOX.Sent", dst: "Sent", n: "1,203", on: true, note: "matched by role" },
  { src: "INBOX.Drafts", dst: "Drafts", n: "14", on: true, note: "matched by role" },
  { src: "INBOX.Invoices 2025", dst: "Invoices 2025", n: "388", on: true, create: true },
  { src: "INBOX.Trash", dst: "Trash", n: "211", on: false },
];

/** review-step.tsx: "Check the folders", the plan table and its total. */
function Folders() {
  return (
    <Scene>
      <Fit k={0.64} className="bg-white">
        <div className="flex h-full flex-col gap-4 p-6">
          <div>
            <p className="m-0 text-[24px] font-extrabold tracking-[-0.02em]">Check the folders</p>
            <p className="mt-1 mb-0 text-[15px] text-(--vm-muted-ink)">
              We matched special folders by their role. Untick anything you want to leave behind.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-(--vm-line)">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr className="bg-(--vm-paper) text-left">
                  <th className="px-4 py-2.5 text-[13px]">Copy</th>
                  <th className="px-4 py-2.5 text-[13px]">Old mailbox</th>
                  <th className="px-4 py-2.5 text-[13px]">New mailbox</th>
                  <th className="px-4 py-2.5 text-right text-[13px]">Messages</th>
                </tr>
              </thead>
              <tbody>
                {PLAN.map((r, i) => (
                  <tr
                    key={r.src}
                    className={cn(
                      "rp-in border-t border-(--vm-line-soft)",
                      r.on ? "text-(--vm-ink)" : "text-(--vm-subtle)",
                    )}
                    style={d(0.2 + i * 0.25)}
                  >
                    <td className="px-4 py-2">
                      <Toggle on={r.on} />
                    </td>
                    <td className="vm-mono px-4 py-2 text-[13px]">{r.src}</td>
                    <td className="px-4 py-2">
                      <span className="flex items-center gap-2">
                        {r.dst}
                        {r.create ? (
                          <span className="rounded-md bg-(--vm-blue-soft) px-2 py-0.5 text-[12px] text-(--vm-blue-hover)">
                            will be created
                          </span>
                        ) : r.note ? (
                          <span className="text-[12px] text-(--vm-subtle)">{r.note}</span>
                        ) : null}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums">{r.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rp-in flex items-center justify-between rounded-xl bg-(--vm-paper) px-5 py-3.5" style={d(1.6)}>
            <span className="text-[17px] font-bold">4 folders, 6,417 messages</span>
            <span className="rp-press rounded-lg bg-(--vm-blue) px-5 py-2.5 text-[15px] font-bold text-white" style={d(2.4)}>
              Start migration
            </span>
          </div>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 2 · Dates, read status and flags kept ───────────────────────────────────

const MESSAGES = [
  { from: "Andrei Popescu", subject: "Invoice 0412 for March", date: "12 Mar 2019", unread: true, star: true },
  { from: "Hostinger", subject: "Your domain renews in 30 days", date: "4 Feb 2021", unread: false, replied: true },
  { from: "Maria Ionescu", subject: "Re: Offer for the new office", date: "27 Nov 2022", unread: true },
  { from: "Bank statement", subject: "Statement for October 2023", date: "2 Nov 2023", unread: false, star: true },
  { from: "Elena Dumitru", subject: "Contract, signed copy", date: "18 Jun 2024", unread: false, replied: true },
];

/** The new mailbox after the copy, each message as it was: original date,
 *  unread dot, star and answered flag. Above it, the hero's progress line. */
function Dates() {
  return (
    <Scene>
      <Fit k={0.8} className="bg-white">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-(--vm-line-soft) bg-(--vm-paper) px-5 py-3">
            <span className="flex items-center gap-2 text-[15px] font-bold">
              <FolderOpen className="size-4 text-(--vm-blue)" aria-hidden="true" />
              Inbox, new mailbox
            </span>
            <span className="text-[13px] text-(--vm-muted-ink)">4,812 messages</span>
          </div>
          {MESSAGES.map((m, i) => (
            <div
              key={m.subject}
              className="rp-in grid grid-cols-[14px_18px_130px_1fr_auto] items-center gap-2.5 border-b border-(--vm-line-soft) px-5 py-3 text-[14px]"
              style={d(0.2 + i * 0.2)}
            >
              <span className={cn("size-2 rounded-full", m.unread ? "bg-(--vm-blue)" : "bg-transparent")} />
              <span className="flex">
                {m.star ? (
                  <Star className="rp-pop size-4 fill-(--vm-amber) text-(--vm-amber)" style={d(0.9 + i * 0.2)} aria-hidden="true" />
                ) : m.replied ? (
                  <Reply className="rp-pop size-4 text-(--vm-muted-ink)" style={d(0.9 + i * 0.2)} aria-hidden="true" />
                ) : null}
              </span>
              <span className={cn("truncate", m.unread && "font-bold")}>{m.from}</span>
              <span className={cn("truncate text-(--vm-muted-ink)", m.unread && "text-(--vm-ink)")}>{m.subject}</span>
              <span className="text-[13px] text-(--vm-muted-ink) tabular-nums">{m.date}</span>
            </div>
          ))}
          <div className="rp-in mx-5 mt-auto mb-4 flex items-center justify-between gap-3 rounded-xl bg-(--vm-ink) px-4 py-3 text-[14px] text-(--vm-on-dark)" style={d(1.5)}>
            <span className="flex items-center gap-1.5 font-bold text-(--vm-mint)">
              <Check className="size-4" aria-hidden="true" />
              All folders copied, nothing missed
            </span>
            <span className="text-(--vm-on-dark-muted)">dates and flags kept</span>
          </div>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 3 · Nothing copied twice ────────────────────────────────────────────────

/** progress-view.tsx, a finished sync: the three totals and "Sync new mail again". */
function NoDuplicates() {
  return (
    <Scene>
      <Fit k={0.74} className="bg-white">
        <div className="flex h-full flex-col gap-5 p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Sync finished</p>
              <p className="mt-1.5 mb-0 text-[16px] text-(--vm-muted-ink)">Only mail that arrived after the first run.</p>
            </div>
            <span className="text-[40px] font-extrabold text-(--vm-blue) tabular-nums">100%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-md bg-(--vm-line-soft)">
            <div className="rp-grow-x h-3 rounded-md bg-(--vm-green)" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="rp-in rounded-xl bg-(--vm-green-soft) p-4" style={d(0.6)}>
              <div className="rp-count text-[32px] font-extrabold text-(--vm-green-ink) tabular-nums" style={d(0.7, { "--to": 37 })} />
              <div className="text-(--vm-green-deep)">copied</div>
            </div>
            <div className="rp-in rounded-xl bg-(--vm-paper) p-4" style={d(0.8)}>
              <div className="text-[32px] font-extrabold tabular-nums">6,403</div>
              <div className="text-(--vm-muted-ink)">already there, skipped</div>
            </div>
            <div className="rp-in rounded-xl bg-(--vm-paper) p-4" style={d(1)}>
              <div className="text-[32px] font-extrabold tabular-nums">0</div>
              <div className="text-(--vm-muted-ink)">not copied</div>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="rp-press rounded-lg bg-(--vm-blue) px-5 py-3 text-[15px] font-bold text-white" style={d(2.2)}>
              Sync new mail again
            </span>
            <span className="rounded-lg border border-(--vm-ink) px-5 py-3 text-[15px] font-bold">Download report (CSV)</span>
          </div>
          <p className="m-0 text-[14px] leading-normal text-(--vm-muted-ink)">
            Changed the MX records to the new host? Run a sync in an hour or two to bring over anything that arrived on the old server meanwhile.
          </p>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 4 · Read-only and private ───────────────────────────────────────────────

/** landing.tsx: the hero card's promise list, and the three trust badges under the form. */
function Private() {
  const checks = [
    "Old mailbox opened read-only",
    "Mail streamed, never stored",
    "Passwords encrypted for the job",
    "Credentials deleted when it ends",
  ];
  const badges = [
    { icon: ShieldCheck, label: "Data protected" },
    { icon: Lock, label: "Connection secured" },
    { icon: MailX, label: "Emails not stored on our server" },
  ];
  return (
    <Scene>
      <div className="rp-fill bg-(--vm-night) p-7 text-(--vm-on-dark)">
        <p className="m-0 text-[13px] font-bold tracking-[0.08em] text-(--vm-amber) uppercase">Your mail, untouched</p>
        <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0 text-[15px]">
          {checks.map((c, i) => (
            <li key={c} className="rp-in flex items-center gap-3" style={d(0.2 + i * 0.3)}>
              <Check className="rp-pop size-[18px] text-(--vm-mint)" style={d(0.3 + i * 0.3)} aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-[14px] left-[54px] flex flex-col items-start gap-2">
        {badges.map((b, i) => (
          <span
            key={b.label}
            className="rp-slide rp-lift flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-(--vm-ink)"
            style={d(1.5 + i * 0.25, { "--from-x": "-16px" })}
          >
            <b.icon className="size-3.5 text-(--vm-green)" aria-hidden="true" />
            {b.label}
          </span>
        ))}
      </div>
    </Scene>
  );
}

// ─── 5 · Server settings found for you ───────────────────────────────────────

/** mailbox-step.tsx: the address typed, the server found, "Connected to …". */
function Autodetect() {
  return (
    <Scene>
      <Fit k={0.72} className="bg-white">
        <div className="flex h-full flex-col gap-4 p-6">
          <div>
            <p className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Where is your mail now?</p>
            <p className="mt-1.5 mb-0 text-[16px] text-(--vm-muted-ink)">Sign in to the old mailbox. We only read from it.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-[14px] font-bold">
              Email address
              <span className="flex h-12 items-center rounded-lg border border-(--vm-line) bg-(--vm-field) px-4 text-[16px] font-normal">
                <span className="rp-type whitespace-pre" style={d(0.1, { "--steps": 21 })}>office@clientfirm.ro</span>
              </span>
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-bold">
              Password
              <span className="flex h-12 items-center rounded-lg border border-(--vm-line) bg-(--vm-field) px-4 text-[16px] font-normal tracking-[0.2em]">
                <span className="rp-in" style={d(1)}>••••••••••</span>
              </span>
            </label>
          </div>
          <div className="rp-in flex items-center justify-between rounded-lg border border-(--vm-line) px-4 py-3 text-[15px]" style={d(1.4)}>
            <span className="font-bold">Server settings</span>
            <span className="vm-mono text-[13px] text-(--vm-muted-ink)">mail.clientfirm.ro · 993 · SSL/TLS</span>
          </div>
          <div className="rp-pop flex flex-col gap-1 rounded-xl border border-[#9dcfb2] bg-(--vm-green-soft) px-4 py-3" style={d(2.1)}>
            <span className="flex items-center gap-2 text-[15px] font-bold text-(--vm-green-ink)">
              <Check className="size-4" aria-hidden="true" />
              Connected to mail.clientfirm.ro on port 993
            </span>
            <span className="text-[14px] text-(--vm-green-deep)">12 folders, 6,415 messages, 2.1 GB.</span>
          </div>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 6 · Import saved mail ───────────────────────────────────────────────────

const FILES = [
  { name: "Inbox.mbox", from: "Thunderbird", size: "412 MB" },
  { name: "Sent.mbox", from: "Thunderbird", size: "96 MB" },
  { name: "Archive 2019.mbox", from: "Apple Mail", size: "1.3 GB" },
  { name: "All mail Including Spam and Trash.mbox", from: "Gmail Takeout", size: "2.8 GB" },
];

/** import-wizard.tsx: "Which mail do you want to import?" with the files
 *  picked and the upload filling. */
function Import() {
  return (
    <Scene>
      <Fit k={0.68} className="bg-white">
        <div className="flex h-full flex-col gap-4 p-6">
          <p className="m-0 text-[26px] font-extrabold tracking-[-0.02em]">Which mail do you want to import?</p>
          <div className="flex flex-col overflow-hidden rounded-xl border border-dashed border-(--vm-line-strong)">
            {FILES.map((f, i) => (
              <div
                key={f.name}
                className="rp-slide flex items-center gap-3 border-b border-(--vm-line-soft) px-4 py-3 text-[15px] last:border-0"
                style={d(0.2 + i * 0.25, { "--from-y": "-10px", "--from-x": "0px" })}
              >
                <FileText className="size-5 shrink-0 text-(--vm-blue)" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate font-bold">{f.name}</span>
                <span className="text-[13px] text-(--vm-muted-ink)">{f.from}</span>
                <span className="w-16 text-right text-[13px] text-(--vm-muted-ink) tabular-nums">{f.size}</span>
              </div>
            ))}
          </div>
          <div className="rp-in flex flex-col gap-2" style={d(1.4)}>
            <div className="flex justify-between text-[15px]">
              <span className="font-bold">Uploading Archive 2019.mbox</span>
              <span className="text-(--vm-muted-ink)">Keep this tab open</span>
            </div>
            <div className="h-3 overflow-hidden rounded-md bg-(--vm-line-soft)">
              <div className="rp-grow-x h-3 w-[62%] rounded-md bg-(--vm-blue)" style={d(1.5)} />
            </div>
          </div>
          <p className="m-0 text-[14px] text-(--vm-muted-ink)">It is read in this browser and goes straight into the new mailbox; we never store it.</p>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 7 · Bulk migration from a CSV ───────────────────────────────────────────

const PILL = {
  done: ["Done", "bg-(--vm-green-soft) text-(--vm-green-ink)"],
  running: ["Copying", "bg-(--vm-blue-soft) text-(--vm-blue)"],
  queued: ["Queued", "bg-(--vm-paper) text-(--vm-muted-ink)"],
} as const;

const ROWS: { src: string; dst: string; status: keyof typeof PILL; pct: number }[] = [
  { src: "ana@clientfirm.ro", dst: "ana@clientfirm.com", status: "done", pct: 100 },
  { src: "office@clientfirm.ro", dst: "office@clientfirm.com", status: "done", pct: 100 },
  { src: "mihai@clientfirm.ro", dst: "mihai@clientfirm.com", status: "running", pct: 64 },
  { src: "contabil@clientfirm.ro", dst: "contabil@clientfirm.com", status: "running", pct: 21 },
  { src: "sales@clientfirm.ro", dst: "sales@clientfirm.com", status: "queued", pct: 0 },
];

/** bulk-table.tsx with status-pill.tsx: one row per mailbox, each with its progress. */
function Bulk() {
  return (
    <Scene>
      <Fit k={0.72} className="bg-white">
        <div className="flex h-full flex-col gap-4 p-6">
          <div className="flex items-end justify-between">
            <p className="m-0 text-[26px] font-extrabold tracking-[-0.02em]">clientfirm.ro, 5 mailboxes</p>
            <span className="text-[15px] text-(--vm-muted-ink)">2 done · 2 copying</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-(--vm-line)">
            <table className="w-full table-fixed border-collapse text-[14px]">
              <thead className="bg-(--vm-paper)">
                <tr className="text-left text-[13px]">
                  <th className="w-8 px-2 py-2.5 text-center text-(--vm-muted-ink)">#</th>
                  <th className="px-3 py-2.5">Old mailbox</th>
                  <th className="border-l border-(--vm-line) px-3 py-2.5 text-(--vm-blue)">New mailbox</th>
                  <th className="w-[150px] px-3 py-2.5 text-(--vm-muted-ink)">Status</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => {
                  const [label, cls] = PILL[r.status];
                  return (
                    <tr key={r.src} className="rp-in border-t border-(--vm-line-soft)" style={d(0.2 + i * 0.2)}>
                      <td className="px-2 py-2.5 text-center text-[13px] text-(--vm-muted-ink) tabular-nums">{i + 1}</td>
                      <td className="truncate px-3 py-2.5">{r.src}</td>
                      <td className="truncate border-l border-(--vm-line) px-3 py-2.5">{r.dst}</td>
                      <td className="px-3 py-2.5">
                        <span className="flex items-center gap-2">
                          <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold whitespace-nowrap", cls)}>{label}</span>
                          {r.status === "running" ? (
                            <span className="h-1.5 flex-1 overflow-hidden rounded bg-(--vm-line-soft)">
                              <span className="rp-grow-x block h-1.5 bg-(--vm-blue)" style={d(0.8 + i * 0.2, { width: `${r.pct}%` })} />
                            </span>
                          ) : null}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="m-0 vm-mono text-[12px] text-(--vm-muted-ink)">src_email,src_password,dst_email,dst_password[,src_host,dst_host]</p>
        </div>
      </Fit>
    </Scene>
  );
}

// ─── 8 · A free command-line tool ────────────────────────────────────────────

const TERMINAL: { t: string; c?: string; steps: number }[] = [
  { t: "$ vayamail migrate \\", steps: 20 },
  { t: "    --from office@example.com \\", steps: 30 },
  { t: "    --to office@example.com", steps: 27 },
  { t: "ok  old  mail.example.com:993  6,415 messages  2.1 GB", c: "", steps: 1 },
  { t: "ok  new  imap.hostinger.com:993  0 messages", steps: 1 },
  { t: "    INBOX          4,812 / 4,812", steps: 1 },
  { t: "    Sent           1,203 / 1,203", steps: 1 },
  { t: "    Invoices 2025    388 /   388", steps: 1 },
  { t: "Done in 14m 22s. 6,403 copied, 12 already there.", c: "text-(--vm-amber)", steps: 1 },
];

/** app/cli/page.tsx: the hero terminal, line by line. */
function Cli() {
  return (
    <Scene>
      <div className="rp-fill flex flex-col bg-(--vm-night)">
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-white/10 px-4">
          <span className="size-2.5 rounded-full bg-[#ff6b5f]" />
          <span className="size-2.5 rounded-full bg-[#f5bf4f]" />
          <span className="size-2.5 rounded-full bg-[#62c97c]" />
          <span className="vm-mono ml-2 text-[10px] text-(--vm-on-dark-muted)">terminal</span>
        </div>
        <div className="vm-mono flex flex-col gap-[5px] px-5 py-4 text-[10.5px] leading-[1.45] text-(--vm-on-dark)">
          {TERMINAL.map((l, i) => {
            const ok = l.t.startsWith("ok");
            return (
              <span
                key={l.t}
                className={cn(l.steps > 1 ? "rp-type" : "rp-in", "whitespace-pre", l.c)}
                style={d(i < 3 ? i * 0.45 : 1.5 + (i - 3) * 0.3, { "--steps": l.steps })}
              >
                {ok ? (
                  <>
                    <span className="text-(--vm-mint)">ok</span>
                    {l.t.slice(2)}
                  </>
                ) : (
                  l.t
                )}
              </span>
            );
          })}
        </div>
      </div>
      <span
        className="rp-pop rp-lift vm-mono absolute right-[18px] bottom-[18px] rounded-lg bg-white px-3 py-2 text-[11px] font-medium text-(--vm-ink)"
        style={d(3.6)}
      >
        npm install -g vayamail
      </span>
    </Scene>
  );
}

export const vayamailReplicas: ComponentType[] = [
  Folders,
  Dates,
  NoDuplicates,
  Private,
  Autodetect,
  Import,
  Bulk,
  Cli,
];
