"use client";

import {useState} from "react";
import Icon from "@/app/_data-services-shared/HireIcon";
import s from "./TaskCostCalculator.module.css";

const currencies = ["GBP", "USD", "EUR", "INR", "AUD", "CAD"];
const icons = ["team", "review", "lock", "design", "list"];

function readValue(raw, count) {
  const value = Number(raw);
  const valid = count ? /^\d+$/.test(raw) && value > 0 : /^\d+(?:\.\d{0,2})?$/.test(raw);
  return valid && value <= 999999999 ? value : null;
}

function compare(unit, baseline) {
  if (unit === baseline) return "Same cost per task";
  const direction = unit < baseline ? "lower" : "higher";
  if (!baseline) return "Higher cost per task";
  const change = Math.abs(unit - baseline) / baseline * 100;
  return (change < 0.1 ? "Under 0.1" : change.toFixed(1)) + "% " + direction + " per task";
}

export default function TaskCostCalculator({headings, rows}) {
  const initial = rows.map(row => row.slice(1));
  const [values, setValues] = useState(initial);
  const [currency, setCurrency] = useState("GBP");
  const fields = values.map((pair, row) => pair.map(raw => readValue(raw, row === rows.length - 1)));
  const valid = fields.every(pair => !pair.includes(null));
  const money = new Intl.NumberFormat("en-GB", { style: "currency", currency });
  const count = new Intl.NumberFormat("en-GB");
  const models = headings.slice(1).map((name, col) => {
    const volume = fields.at(-1)[col];
    const total = fields.slice(0,-1).reduce((sum, pair) => sum + Math.round(pair[col] * 100), 0) / 100;
    return {name, volume, total, unit: valid ? total / volume : 0};
  });
  const max = Math.max(...models.map(model => model.unit));
  function update(row,col,value) {
    setValues(current => current.map((pair,i) => i === row ? pair.map((v,j) => j === col ? value : v) : pair));
  }
  function reset() {
    setValues(initial);
    setCurrency("GBP");
  }
  const changed = values.some((pair, row) => pair.some((v, i) => v !== initial[row][i]));
  return <section className={s.calc} aria-label="Cost per completed task calculator">
    <div className={s.toolbar}>
      <div>
        <span className={s.kicker}>{changed ? "Your figures" : "Illustrative figures"}</span>
        <strong>Monthly cost comparison</strong>
      </div>
      <div className={s.controls}>
        <select aria-label="Display currency, no exchange rate conversion" value={currency} onChange={event=>setCurrency(event.target.value)}>
          {currencies.map(code => <option key={code}>{code}</option>)}
        </select>
        <button type="button" onClick={reset}>Reset example</button>
      </div>
    </div>
    <div className={s.edit}>
      <table aria-label="Editable monthly costs and accepted task counts">
        <thead><tr>{headings.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{rows.map(([label], row)=>
          <tr key={label}>
            <th scope="row"><span><Icon name={icons[row]} size={18}/>{label}</span></th>
            {models.map(({name}, col)=>
              <td key={name}>
                <input type="text" inputMode={row === rows.length - 1 ? "numeric" : "decimal"}
                  value={values[row][col]} aria-label={`${name} ${label}${row === rows.length-1 ? "" : " in "+currency}`}
                  aria-invalid={fields[row][col] == null}
                  aria-describedby={fields[row][col] == null ? "task-cost-error" : undefined}
                  onChange={event=>update(row,col,event.target.value)}/>
              </td>
            )}
          </tr>
        )}</tbody>
      </table>
      <div className={s.hint}>Edit any figure to recalculate. Changing the currency changes the label only.</div>
    </div>
    <div className={s.results} aria-live="polite" aria-atomic="true">
      {valid ? <>
        {models.map(({name,total,volume,unit})=>
          <div key={name} className={s.model}>
            <div><b>{name}</b><strong>{money.format(unit)}</strong></div>
            <span className={s.track} aria-hidden="true"><i style={{width: max ? 100 * unit / max + "%" : "0%"}}/></span>
            <span>{money.format(total)} ÷ {count.format(volume)} tasks</span>
          </div>
        )}
        <div className={s.delta}>
          <span>Offshore pod compared with in-house</span>
          <strong>{compare(models[1].unit, models[0].unit)}</strong>
        </div>
      </> : <div id="task-cost-error">Enter costs of zero or more with up to two decimal places. Each task count must be a positive whole number. Use up to nine digits without commas.</div>}
    </div>
  </section>;
}
