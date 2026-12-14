import styles from "./projects.module.css";
import popcornButter from "../assets/popcorn-butter-2.png";
import devPulse from "../assets/devPluse-image-2.png";
import rainsStore from "../assets/e-commerce.jpg";
import whiteWalls from "../assets/whiteWalls-portfolio-2.png";
import jobMatcher from "../assets/AI-app.jpg";

export default function Projects({ className }) {
  return (
    <section className={`${styles.projects_container} ${className || ""}`}>
      <div className={styles.projects_div}>
        <hr className={styles.projects_divider} />
        <h2 className={styles.project_title}>My Projects</h2>
      </div>
      <div className={styles.project_items}>
        <a
          className={styles.link_to_site}
          href="https://white-walls-transportation-z8qe.vercel.app/">
          <figure className={styles.project_card}>
            <img
              className={styles.project_img}
              src={whiteWalls}
              alt="WhiteWalls site image"
            />
            <figcaption className={styles.project_des}>
              <p className={styles.des_title}>REACT . VITE . CSS MODULES</p>
              <p className={styles.project_name}>WhiteWalls Transportation</p>
              <p className={styles.des_para}>
                Luxury ground transport site with a Brutalist Bold dark
                aesthetic and crimson accents
              </p>
              <span className={styles.project_btn}>VISIT SITE</span>
            </figcaption>
          </figure>
        </a>

        <a
          className={styles.link_to_site}
          href="https://rains-store.vercel.app">
          <figure className={styles.project_card}>
            <img
              className={styles.project_img}
              src={rainsStore}
              alt="ecommerce site"
            />
            <figcaption className={styles.project_des}>
              <p className={styles.des_title}>E-Commerce Site</p>
              <p className={styles.project_name}>
                INSPIRES-Custom E-commerce Store
              </p>
              <p className={styles.des_para}>
                A full-stack online store for a Detroit-based brand selling
                hand-jeweled hats, jackets, socks and ties. Built with React and
                Supabase, with a secure admin dashboard so the owner can manage
                products, prices, sales and stock without touching code, and
                Stripe Checkout for payments.
              </p>
              <span className={styles.project_btn}>VISIT SITE</span>
            </figcaption>
          </figure>
        </a>

        <a
          className={styles.link_to_site}
          href="http://dev-pulse-mu.vercel.app">
          <figure className={styles.project_card}>
            <img
              className={styles.project_img}
              src={devPulse}
              alt="DevPulse Dashboard"
            />
            <figcaption className={styles.project_des}>
              <p className={styles.des_title}>
                REACT . GITHUB . API . RECHARTS
              </p>
              <p className={styles.project_name}>DevPulse Dashboard</p>
              <p className={styles.des_para}>
                GitHub activity tracker with live data visualizations and
                contribution analytics
              </p>
              <span className={styles.project_btn}>VISIT SITE</span>
            </figcaption>
          </figure>
        </a>
        <a
          className={styles.link_to_site}
          href="http://popcorn-butter.vercel.app">
          <figure className={styles.project_card}>
            <img
              className={styles.project_img}
              src={popcornButter}
              alt="Popcorn Butter site image"
            />
            <figcaption className={styles.project_des}>
              <p className={styles.des_title}>REACT . MEDIA . MOVIE PRE-VIEW</p>
              <p className={styles.project_name}>Popcorn Butter</p>
              <p className={styles.des_para}>
                Movie trailer app for the newest and upcoming releases in
                theaters and on streaming.
              </p>
              <span className={styles.project_btn}>VISIT SITE</span>
            </figcaption>
          </figure>
        </a>

        <a
          className={styles.link_to_site}
          href="https://job-description-matcher-gold.vercel.app">
          <figure className={styles.project_card}>
            <img
              className={styles.project_img}
              src={jobMatcher}
              alt="Job matcher AI app"
            />
            <figcaption className={styles.project_des}>
              <p className={styles.des_title}>
                REACT . CLAUDE API . AI RESPONSE
              </p>
              <p className={styles.project_name}>Job Matcher AI</p>
              <p className={styles.des_para}>
                Job Matcher AI Paste a job description and your resume, and Job
                Matcher AI compares them using Claude. It returns a color-coded
                match score, the skills you have and the ones you're missing,
                and your own resume bullets rewritten in the job's language. It
                never invents experience. Built with React, Vite, and a Node.js
                serverless backend on Vercel that keeps the API key off the
                client.
              </p>
              <span className={styles.project_btn}>VISIT SITE</span>
            </figcaption>
          </figure>
        </a>
      </div>
    </section>
  );
}
