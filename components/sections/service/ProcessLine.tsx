import type { ReactNode } from "react";
import CurbLine from "@/components/ui/CurbLine";
import type { Item, StepKind } from "@/lib/content/services/types";
import { cn } from "@/lib/utils/cn";
import Head from "./Head";
import styles from "./ProcessLine.module.css";

/**
 * The process (business / index): steps hanging from one curb line, a node
 * each, every step a paper card (home v3). Order reads left to right (top to
 * bottom on mobile); no numbered boxes. Sits on the onyx band.
 *
 * Each step with a `kind` carries a small fragment of the trip plan above its
 * title, drawn in the booking form's own language (fields, pills, gold A/B
 * discs), and the review step stacks the steps before it into the assembled
 * plan: the section reads as the plan being built. Fragments are decorative
 * (aria-hidden); the title and text still carry the step.
 *
 * Motion (components/effects/process.ts, through `data-process`): the line
 * draws, each node fills as the line reaches it, then that card and its
 * fragment pieces appear; the review rows tick and the "Confirmed" pill
 * lands last. Without JS or with reduced motion everything is static.
 */
export default function ProcessLine({
  title,
  items,
  note,
  kicker = "How it works",
}: {
  title: string;
  items: readonly Item[];
  note?: string;
  kicker?: ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <Head id="process-title" kicker={kicker} icon="route" title={title} />
      <div className={styles.track} data-process="">
        <CurbLine className={styles.line} />
        <ol className={styles.steps}>
          {items.map((s, i) => {
            const plan = fragment(s.kind, items.slice(0, i));
            return (
              <li key={s.title} className={styles.step} data-process-step="">
                <span className={styles.node} aria-hidden="true">
                  <span className={styles.nodeFill} data-process-fill="" />
                </span>
                <span className={styles.drop} aria-hidden="true" data-process-drop="" />
                <div className={cn(styles.card, plan && styles.cardPlan)} data-process-card="">
                  {plan ? (
                    <div className={styles.plan} aria-hidden="true">
                      {plan}
                    </div>
                  ) : null}
                  <div className={styles.body}>
                    <h3 className={styles.stepTitle}>{s.title}</h3>
                    <p className={styles.text}>{s.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      {note ? <p className={styles.note}>{note}</p> : null}
    </div>
  );
}

/* ─── Plan fragments ─── */

/** One revealable piece of a fragment (motion staggers these). */
function Chip({ tone, children }: { tone?: "gold" | "ghost"; children: ReactNode }) {
  return (
    <span data-chip="" className={cn(styles.chip, tone === "gold" && styles.chipGold, tone === "ghost" && styles.chipGhost)}>
      {children}
    </span>
  );
}

/** A mini form field: label over a placeholder value. */
function Field({ label, value }: { label: string; value: string }) {
  return (
    <span data-chip="" className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.fieldValue}>{value}</span>
    </span>
  );
}

const Row = ({ children }: { children: ReactNode }) => <span className={styles.row}>{children}</span>;

/** Pickup A ··· B drop-off, the gold discs of the booking map's pins. */
function Route({ from = "Pickup", to = "Drop-off" }: { from?: string; to?: string }) {
  return (
    <span data-chip="" className={styles.route}>
      <span className={styles.disc}>A</span>
      <span className={styles.place}>{from}</span>
      <span className={styles.dots} />
      <span className={styles.disc}>B</span>
      <span className={styles.place}>{to}</span>
    </span>
  );
}

function Segmented({ options, selected }: { options: readonly string[]; selected: string }) {
  return (
    <span data-chip="" className={styles.segmented}>
      {options.map((o) => (
        <span key={o} className={cn(styles.segment, o === selected && styles.segmentOn)}>
          {o}
        </span>
      ))}
    </span>
  );
}

type PlanKind = Exclude<StepKind, "review">;

const PIECES: Record<PlanKind, () => ReactNode> = {
  route: () => (
    <>
      <Route />
      <Row>
        <Chip tone="ghost">+ Stop</Chip>
      </Row>
    </>
  ),
  schedule: () => (
    <Row>
      <Field label="Date" value="MM/DD" />
      <Field label="Time" value="HH:MM" />
    </Row>
  ),
  event: () => (
    <>
      <Row>
        <Field label="Date" value="MM/DD" />
        <Field label="Time" value="HH:MM" />
      </Row>
      <Row>
        <Chip>Meeting</Chip>
        <Chip>Dinner</Chip>
        <Chip tone="gold">Event</Chip>
      </Row>
    </>
  ),
  flight: () => (
    <>
      <Row>
        <Field label="Flight" value="No." />
        <Field label="Date" value="MM/DD" />
      </Row>
      <Route from="Arrival" />
    </>
  ),
  window: () => (
    <>
      <Row>
        <Field label="Start" value="HH:MM" />
        <Field label="Hours" value="3 min." />
      </Row>
      <Row>
        <Chip tone="ghost">+ Finish point</Chip>
      </Row>
    </>
  ),
  party: () => (
    <>
      <Row>
        <Chip>Passengers</Chip>
        <Chip>Bags</Chip>
      </Row>
      <Row>
        <Chip tone="gold">Executive SUV</Chip>
      </Row>
    </>
  ),
  fleet: () => (
    <>
      <Row>
        <Chip tone="gold">Sprinter</Chip>
        <Chip>Minibus</Chip>
        <Chip>Motorcoach</Chip>
      </Row>
      <Row>
        <Chip tone="ghost">+ Vehicle</Chip>
      </Row>
    </>
  ),
  service: () => <Segmented options={["Point-to-Point", "Hourly", "Group"]} selected="Point-to-Point" />,
  contact: () => (
    <Row>
      <Field label="Contact" value="Name" />
      <Field label="Mobile" value="Number" />
    </Row>
  ),
  account: () => (
    <Row>
      <Field label="Booker" value="Name" />
      <Field label="Billing" value="Invoice" />
    </Row>
  ),
  segments: () => (
    <>
      {["Segment 1", "Segment 2"].map((s) => (
        <span key={s} data-chip="" className={styles.segmentRow}>
          <span className={styles.segmentName}>{s}</span>
          <span className={cn(styles.chip, styles.chipOutline)}>Vetted provider</span>
        </span>
      ))}
    </>
  ),
};

/** How each earlier step reads as a line of the assembled plan. */
const SUMMARY: Record<PlanKind, readonly [string, string]> = {
  route: ["Route", "Pickup to drop-off"],
  schedule: ["Schedule", "Date and time"],
  event: ["Schedule", "Date, time, event"],
  flight: ["Flight", "Number and date"],
  window: ["Window", "Start and hours"],
  party: ["Party", "Passengers, vehicle"],
  fleet: ["Vehicles", "Sized to the group"],
  service: ["Service", "Type confirmed"],
  contact: ["Contacts", "Reachable on the day"],
  account: ["Account", "Booker, billing"],
  segments: ["Segments", "Vetted providers"],
};

const isPlanKind = (k: unknown): k is PlanKind => typeof k === "string" && Object.hasOwn(PIECES, k);

function Review({ before }: { before: readonly Item[] }) {
  const rows = before.map((s) => s.kind).filter(isPlanKind);
  return (
    <span className={styles.sheet}>
      <span className={styles.sheetHead} data-chip="">
        Trip plan
      </span>
      {rows.map((k, i) => (
        <span key={`${k}-${i}`} className={styles.tickRow} data-tick="">
          <span className={styles.tick} data-tick-mark="">
            <svg viewBox="0 0 12 12" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 6.2 5 8.5l4.5-5" />
            </svg>
          </span>
          <span className={styles.tickLabel}>{SUMMARY[k][0]}</span>
          <span className={styles.tickNote}>{SUMMARY[k][1]}</span>
        </span>
      ))}
      <span className={cn(styles.chip, styles.chipGold, styles.confirmed)} data-land="">
        Confirmed by the office
      </span>
    </span>
  );
}

/** The fragment for a step, or null (no kind, or one this component does not know). */
function fragment(kind: StepKind | undefined, before: readonly Item[]): ReactNode {
  if (kind === "review") return <Review before={before} />;
  return isPlanKind(kind) ? PIECES[kind]() : null;
}
