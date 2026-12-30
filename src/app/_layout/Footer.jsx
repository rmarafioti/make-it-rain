// The site footer, on every page: the site's name, Mark's name, title and LinkedIn, the menu's links
// in two columns, then the copyright line, its year kept current by CurrentYear, and the 3D Web Dev
// credit. The credit's link has rel="noopener" (ExternalLink), which still tells 3D Web Dev's
// analytics the visit came from this site.
import { FaLinkedin } from "react-icons/fa6";

import CurrentYear from "@/app/_components/CurrentYear";
import ExternalLink from "@/app/_components/ExternalLink";
import { BOOKING_URL, LINKEDIN_URL, NAV_LINKS } from "@/app/_data/links";
import { SITE_NAME } from "@/app/_data/site";
import NavLink from "./NavLink";

import styles from "@/app/_styling/footer.module.css";

const STUDIO_NAME = "3D Web Dev";
const STUDIO_URL = "https://3dwebdev.com/";

// "Schedule a Call" is the last link, so the columns are the same length.
const COLUMN_LENGTH = Math.ceil((NAV_LINKS.length + 1) / 2);

function FooterLink({ href, label }) {
  return (
    <li>
      <NavLink href={href}>{label}</NavLink>
    </li>
  );
}

export default function Footer() {
  // The Footer is a Server Component on a static page, so this is the year the site was built.
  const buildYear = new Date().getFullYear();

  return (
    <footer>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.about}>
            <p>
              <strong>{SITE_NAME}</strong>
            </p>
            <p>Mark Phinick • B2B Sales Coach</p>
            <ExternalLink
              href={LINKEDIN_URL}
              className={styles.linkedin}
              aria-label="Mark Phinick on LinkedIn"
            >
              <FaLinkedin aria-hidden="true" />
            </ExternalLink>
          </div>
          <div className={styles.links}>
            <ul className={styles.column}>
              {NAV_LINKS.slice(0, COLUMN_LENGTH).map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
            <ul className={styles.column}>
              {NAV_LINKS.slice(COLUMN_LENGTH).map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
              <li>
                <ExternalLink href={BOOKING_URL}>Schedule a Call</ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.credit}>
          <p>
            &copy; <CurrentYear buildYear={buildYear} /> {SITE_NAME}. All rights
            reserved.
          </p>
          <p>
            Site by <ExternalLink href={STUDIO_URL}>{STUDIO_NAME}</ExternalLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
