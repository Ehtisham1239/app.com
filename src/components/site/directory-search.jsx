"use client";

import { useId, useRef, useState } from "react";

function searchText(value) {
  return value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function DirectorySearch({ entries, facets, searchLabel, itemName, listClassName }) {
  const id = useId();
  const search = useRef(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState({});
  const tokens = searchText(query).split(" ").filter(Boolean);
  const filters = facets.filter(({ options }) => options.length > 1);
  const active = Boolean(query || Object.values(selected).some(Boolean));
  const visible = new Set(entries.filter(({ text, values }) => {
    const haystack = tokens.length ? searchText(text) : "";
    return tokens.every(token => haystack.includes(token)) &&
      filters.every(({ key }) => !selected[key] || values[key].includes(selected[key]));
  }).map(entry => entry.id));

  return (
    <>
      <div className="directory-toolbar">
        <div className="directory-fields">
          <label className="directory-field directory-query" htmlFor={`${id}-query`}>
            <span>{searchLabel}</span>
            <input ref={search} id={`${id}-query`} type="search" maxLength={100} value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          {filters.map(({ key, label, options, allLabel }) => (
            <label key={key} className="directory-field" htmlFor={`${id}-${key}`}>
              <span>{label}</span>
              <select id={`${id}-${key}`} value={selected[key] ?? ""} onChange={event => setSelected({ ...selected, [key]: event.target.value })}>
                <option value="">{allLabel}</option>
                {options.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="directory-status">
          <p role="status" aria-atomic="true">{visible.size} {itemName}{visible.size === 1 ? "" : "s"}</p>
          {active && <button type="button" className="directory-reset" onClick={() => {
            setQuery("");
            setSelected({});
            search.current?.focus();
          }}>Clear filters</button>}
        </div>
      </div>
      {visible.size === 0 && <p className="directory-empty">No {itemName}s match these filters.</p>}
      <ul className={listClassName}>
        {entries.map(({ id, content }) => <li key={id} hidden={!visible.has(id)}>{content}</li>)}
      </ul>
    </>
  );
}
