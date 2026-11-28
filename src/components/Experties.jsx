import styles from "./experties.module.css";
import { FaCode } from "react-icons/fa";
import { FaPaintbrush } from "react-icons/fa6";
import { FaReact } from "react-icons/fa";

export default function Experties({ className }) {
  return (
    <section className={`${styles.expertise_container} ${className || ""}`}>
      <div className={styles.projects_expertise_div}>
        <hr className={styles.projects_divider} />
        <h2 className={styles.expertise_title}>My Expertise</h2>
        <div className={styles.projects_expertise}>
          <div className={styles.project_expertise_item}>
            <FaCode className={styles.expertise_icon} />
            <p className={styles.item_title}>Frontend Development</p>
            <p className={styles.item_des}>
              React apps with Vite, clean architecture, strong performance
            </p>
          </div>
          <div className={styles.project_expertise_item}>
            <FaPaintbrush className={styles.expertise_icon} />
            <p className={styles.item_title}>UI/UX Design</p>
            <p className={styles.item_des}>
              Figma prototypes and design systems that go straight to production
            </p>
          </div>
          <div className={styles.project_expertise_item}>
            <FaReact className={styles.expertise_icon} />
            <p className={styles.item_title}>React Development</p>
            <p className={styles.item_des}>
              Create quality React projects using State, React Router, and
              Context
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
