// The date an article was published, written out: "July 12, 2026". Read as UTC, so no time zone shifts
// the day.
import styles from "@/app/_styling/articles.module.css";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function ArticleDate({ published }) {
  return (
    <p className={styles.date}>
      <time dateTime={published}>
        {DATE_FORMAT.format(new Date(published))}
      </time>
    </p>
  );
}
