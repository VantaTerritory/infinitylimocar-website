import Link from "next/link";
import { MEET_POINTS } from "@/components/sections/home/MeetPoints";
import LineIcon from "@/components/ui/LineIcon";
import type { ServiceContent } from "@/lib/content/services/types";
import Head from "./Head";
import styles from "./MeetBlock.module.css";

/**
 * Arrival archetype: where the chauffeur waits.
 *  - single place (on the ivory sheet): an onyx card with the code set large
 *    and the meeting point, beside the dispatch facts as paper cards with a
 *    check disc (home Chauffeurs facts).
 *  - board (airport hub, on the oxblood band): the home's dispatch board
 *    (DCA, IAD, BWI, FBO, WAS), one linked row per place; the hover fill sits
 *    inside the row (user-approved).
 * "If the flight is late" (waiting policy) stays out until the client's
 * policy document arrives: no invented grace periods.
 */
export default function MeetBlock({ meetPoint, board }: Pick<ServiceContent, "meetPoint" | "meetBoard"> & { board?: boolean }) {
  if (board) {
    return (
      <div className={styles.boardLayout}>
        <Head
          id="meet-title"
          kicker="Airports & private aviation"
          icon="plane"
          title="Where your chauffeur waits"
          lead="Send the flight number, or the FBO and tail number. We track the arrival."
        />
        <ul className={styles.board} data-reveal-stagger="">
          {MEET_POINTS.map((m) => (
            <li key={m.code}>
              <Link href={m.href} className={styles.row}>
                <span className={styles.rowCode}>{m.code}</span>
                <span className={styles.rowName}>{m.name}</span>
                <span className={styles.rowPoint}>{m.point}</span>
                <span className={styles.go} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (!meetPoint) return null;
  return (
    <div className={styles.layout}>
      <div className={styles.place} data-tone="onyx" data-reveal="">
        <h2 id="meet-title" className={styles.kick}>
          <LineIcon name="plane" size={18} className={styles.kickIcon} />
          Where your chauffeur waits
        </h2>
        <p className={styles.code}>{meetPoint.code}</p>
        <p className={styles.where}>{meetPoint.where}</p>
      </div>
      <ul className={styles.facts} aria-labelledby="meet-title" data-reveal-stagger="">
        {meetPoint.facts.map((f) => (
          <li key={f.title} className={styles.fact}>
            <span className={styles.factIcon} aria-hidden="true">
              <LineIcon name="check" size={18} />
            </span>
            <span className={styles.factText}>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
