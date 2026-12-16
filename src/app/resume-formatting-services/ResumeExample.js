"use client";
import { useState } from "react";
import s from "./design.module.css";

const reviewFile = [
  "CV ID,Field,Parser output,Action,Reviewed value,Note",
  "CV-014,Role,Site Manager,Correct,Assistant Site Manager,Source includes Assistant",
  "CV-014,Start,Jan 2021,Flag,2021,Month missing",
  "CV-014,End,Mar 2024,Confirm,Mar 2024,Matches CV",
].join("\r\n");
const cvFile = [
  "Fictional sample | Candidate 014",
  "Original CV excerpt",
  "Northbank Build / assistant site manager / 2021 - Mar 2024",
  "Riverside housing project - coordinated subcontractors",
  "",
  "NORTHLINE RECRUITMENT | Construction",
  "Assistant Site Manager",
  "Northbank Build | 2021 - Mar 2024",
  "Coordinated subcontractors on the Riverside housing project.",
  "",
  "Recruiter note | Please confirm the start month.",
].join("\r\n");

export default function ResumeExample() {
  const [review, setReview] = useState(false);
  return (
    <div className={s.example}>
      <div className={s.exampleIntro}>
        <div
          className={s.switcher}
          role="group"
          aria-label="Choose a sample output"
        >
          <button
            type="button"
            aria-pressed={!review}
            onClick={() => setReview(false)}
          >
            Agency CV
          </button>
          <button
            type="button"
            aria-pressed={review}
            onClick={() => setReview(true)}
          >
            AI field review
          </button>
        </div>
        <h3>
          {review
            ? "Check the fields your parser missed"
            : "Prepare a shortlist in your house style"}
        </h3>
        {review ? (
          <>
            <p>
              A parser has dropped part of a job title and supplied a month the
              candidate never gave. A human reviewer can correct the title and
              flag the missing month.
            </p>
            <p>
              For a human-in-the-loop (HITL) pilot, describe your export, field
              rules and exception volume. We’ll confirm the review scope and
              return format.
            </p>
          </>
        ) : (
          <>
            <p>
              When a client asks for a shortlist, your consultants can spend
              hours fixing layouts. We put each CV into the same template so
              hiring managers can compare roles, projects and qualifications.
            </p>
            <p>
              Here the candidate gave only a start year. The formatted CV
              preserves that detail, and the recruiter receives a separate
              question about the month.
            </p>
          </>
        )}
        <a
          className={s.downloadSample}
          download={review ? "CV-014-review.csv" : "CV-014-before-after.txt"}
          href={
            "data:text/" +
            (review ? "csv" : "plain") +
            ";charset=utf-8," +
            encodeURIComponent(review ? reviewFile : cvFile)
          }
        >
          {review
            ? "Download field review (CSV)"
            : "Download before and after (TXT)"}
        </a>
      </div>
      <figure className={s.demo} aria-live="polite">
        <figcaption>Fictional sample · Construction recruitment</figcaption>
        <div className={s.source}>
          <strong>Original CV excerpt</strong>
          <p>
            Northbank Build / assistant site manager / 2021 – Mar 2024
            <br />
            Riverside housing project · coordinated subcontractors
          </p>
        </div>
        {review ? (
          <div className={s.paper}>
            <strong>Field review · CV 014</strong>
            <table>
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Parser output</th>
                  <th>Reviewer action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Role</th>
                  <td>Site Manager</td>
                  <td>
                    <b>Correct</b>Assistant Site Manager
                  </td>
                </tr>
                <tr>
                  <th>Start</th>
                  <td>Jan 2021</td>
                  <td>
                    <b>Flag</b>Only 2021 is visible
                  </td>
                </tr>
                <tr>
                  <th>End</th>
                  <td>Mar 2024</td>
                  <td>
                    <b>Confirm</b>Matches CV
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <>
            <div className={s.paper}>
              <strong>Northline Recruitment</strong>
              <small>Candidate 014 · Construction</small>
              <h4>Assistant Site Manager</h4>
              <p>Northbank Build · 2021 – Mar 2024</p>
              <p>
                Coordinated subcontractors on the Riverside housing project.
              </p>
            </div>
            <p className={s.note}>
              Recruiter note · Please confirm the start month.
            </p>
          </>
        )}
      </figure>
    </div>
  );
}
