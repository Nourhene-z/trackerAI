import React from "react";

export default function Filters({
  fromDate,
  toDate,
  interactionType,
  onFromDateChange,
  onToDateChange,
  onInteractionTypeChange,
  onFilter,
}) {
  return (
    <div className="filters">
      <div>
        <label>From</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
        />
      </div>
      <div>
        <label>To</label>
        <input
          type="date"
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
        />
      </div>
      <div>
        <label>Interaction Type</label>
        <select
          value={interactionType}
          onChange={(e) => onInteractionTypeChange(e.target.value)}
        >
          <option value="All">All</option>
          <option value="click_left">Left Click</option>
          <option value="click_right">Right Click</option>
          <option value="double_click">Double Click</option>
          <option value="keystroke">Keystroke</option>
        </select>
      </div>
      <button className="filters-btn" onClick={onFilter}>
        <span>Filter</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          width="20"
          height="20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.382a1 1 0 01-.293.707l-6.414 6.414A2 2 0 0013 15.586V19a1 1 0 01-1.447.894l-2-1A1 1 0 019 18v-2.414a2 2 0 00-.586-1.414L2 7.09A1 1 0 012 6.382V4z"
          />
        </svg>
      </button>
    </div>
  );
}
