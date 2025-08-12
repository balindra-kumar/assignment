// src/components/Filters.jsx
const options = [
  { id: 0, label: "Paid" },
  { id: 1, label: "Free" },
  { id: 2, label: "View Only" }
];

export default function Filters({ selected, toggleOption, reset }) {
  return (
    <div className="filter-box">
     <div className="container">
        <div className="d-flex justify-content-between items-center">
            <div>
                 <h3>Pricing Options</h3>
        <div className="filter-list">
        {options.map((opt) => (
            <label key={opt.id}>
            <input
                type="checkbox"
                checked={selected.includes(opt.id)}
                onChange={() => toggleOption(opt.id)}
            />{" "}
            {opt.label}
            </label>
        ))}
        </div>
            </div>
        <button onClick={reset} className="reset-button">Reset</button>
        </div>  
    </div>
    </div>
    
  );
}
