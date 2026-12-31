"use client";

import { useState } from "react";

export default function CourseFinder({ goals, entries }) {
  const [goal, setGoal] = useState("");
  const visible = goal ? entries.filter((entry) => entry.goal === goal) : entries;

  return (
    <>
      <div className="directory-toolbar">
        <fieldset>
          <legend className="mb-3 font-semibold text-mushaf-900">What would you like to learn?</legend>
          <div className="flex flex-wrap gap-2">
            {[{ id: "", label: "All courses" }, ...goals].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={goal === id}
                onClick={() => setGoal(id)}
                className="directory-choice"
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="directory-status" role="status">
          {visible.length} {visible.length === 1 ? "course" : "courses"}
        </p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ slug, card }) => <li key={slug}>{card}</li>)}
      </ul>
    </>
  );
}
