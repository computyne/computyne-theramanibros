"use client";

import {useId, useRef, useState} from "react";
import {budgetResults, freightResults, readNumber} from "@/libs/reviewCalculations.mjs";
import Icon from "@/app/_data-services-shared/HireIcon";
import s from "./ReviewCalculator.module.css";

const currencies = ["USD", "GBP", "EUR", "INR", "CAD", "AUD", "AED"];
const types = ["Billing error", "Contract term"];
const decimal = new Intl.NumberFormat("en-US", {maximumFractionDigits: 2});
const percentage = new Intl.NumberFormat("en-US", {style: "percent", maximumFractionDigits: 2});
const clean = text => text.replace(/[$,]/g, "");

function NumberField({label, value, onChange, count = false, invalid = false}) {
  const error = invalid || readNumber(value, count) === null;
  return <input className={s.number} type="text" inputMode={count ? "numeric" : "decimal"}
    aria-label={label} aria-invalid={error} aria-describedby={error ? "calculator-error" : undefined}
    autoComplete="off" value={value} onFocus={e => e.currentTarget.select()}
    onChange={e => onChange(e.target.value)}/>;
}

function LiveTotal({label, value}) {
  return <div className={s.preview}>
    {value === null ? <span>Check highlighted values</span> : <span>{label} <b>{value}</b></span>}
    <a href={value === null ? "#calculator-error" : "#calculator-results"}>
      {value === null ? "View issue" : "View results"} ↓
    </a>
  </div>;
}

function ErrorMessage({children}) {
  return <div id="calculator-error" className={s.error} role="alert">{children}</div>;
}

function Metric({label, value, negative}) {
  return <div className={s.metric}>
    <span>{label}</span>
    <b data-negative={negative || undefined}>{value}</b>
  </div>;
}

function paybackLabel(months) {
  if (months === null) return "No payback";
  if (months > 0 && months < .01) return "<0.01 months";
  const text = decimal.format(months);
  return text + (text === "1" ? " month" : " months");
}

function Budget({rows, transition, money, clear}) {
  // The final two rows in the worked example are totals, not input costs.
  const categories = [...rows.slice(0, -2), ["Rework and other costs", "0", "0"]];
  const [costs, setCosts] = useState(() => categories.map(row =>
    row.slice(1).map(value => value === "-" ? null : clear ? "0" : clean(value))));
  const [retained, setRetained] = useState("0");
  const [setup, setSetup] = useState(clear ? "0" : transition);
  const totals = [0, 1].map(col => {
    const values = costs.map(pair => pair[col] === null ? 0 : readNumber(pair[col]));
    return values.includes(null) ? null : values.reduce((sum, value) => sum + value, 0);
  });
  const retainedCost = readNumber(retained);
  const tooHigh = totals[0] !== null && retainedCost > totals[0];
  const results = budgetResults(totals[0], totals[1], retainedCost, readNumber(setup));

  function update(row, col, value) {
    setCosts(previous => previous.map((pair, i) =>
      row === i ? pair.map((v, j) => col === j ? value : v) : pair));
  }

  return <>
    <div className={s.body}>
      <LiveTotal label="Year-one net savings" value={results ? money(results.net) : null}/>
      <div className={s.hint}>Enter annual costs for the same volume of work. Put each expense on one line only.</div>
      <div className={s.costs}>
        <div className={s.costRow}><span>Annual expense</span><span>In-house</span><span>Outsourced</span></div>
        {categories.map(([label], row) => <div className={s.costRow} key={label}>
          <span>{label}</span>
          {costs[row].map((value, col) => value === null ?
            <span className={s.na} aria-label="Not applicable" key={col}>—</span> :
            <NumberField key={col} label={(col ? "Outsourced " : "In-house ") + label}
              value={value} onChange={v => update(row, col, v)}/>)}
        </div>)}
        <div className={s.costRow}>
          <span>Total annual cost</span>
          {totals.map((value, col) => <b key={col}>{value === null ? "—" : money(value)}</b>)}
        </div>
      </div>
      <div className={s.adjustments}>
        <label>Retained annual costs
          <NumberField label="Retained annual costs" value={retained} invalid={tooHigh} onChange={setRetained}/>
          <small>Already in the in-house total and still payable after outsourcing. Exclude these from the outsourced column.</small>
        </label>
        <label>One-time transition cost
          <NumberField label="One-time transition cost" value={setup} onChange={setSetup}/>
          <small>Only include one-time expenses outside the annual costs above.</small>
        </label>
      </div>
    </div>
    {results ? <div id="calculator-results" className={s.results} role="status" aria-atomic="true">
      <div className={s.summary}>
        <Metric label="Year-one net savings" value={money(results.net)} negative={results.net < 0}/>
        <Metric label="Cost reduction" negative={results.net < 0}
          value={results.reduction === null ? "N/A" : percentage.format(results.reduction)}/>
      </div>
      <div className={s.stats}>
        <Metric label="Recurring annual savings" value={money(results.recurring)} negative={results.recurring < 0}/>
        <Metric label="Monthly savings" value={money(results.monthly)} negative={results.monthly < 0}/>
        <Metric label="Payback period" value={paybackLabel(results.payback)}/>
      </div>
      <div className={s.note}>Avoidable in-house costs of {money(results.avoidable)} less {money(totals[1])} in outsourced costs and {money(readNumber(setup))} in transition costs.
        {results.recurring <= 0 && " Payback requires positive recurring savings."}
        {results.reduction === null && " A percentage requires a positive in-house total."}
      </div>
    </div> : <ErrorMessage>{tooHigh ? "Retained costs cannot exceed the in-house annual total." :
      "Enter each cost from 0 to 999,999,999 with up to two decimal places."}</ErrorMessage>}
  </>;
}

function newFinding(id) {
  return {id, name: "", type: types[0], count: "0", average: "0"};
}

function Freight({rows, money, clear}) {
  const [findings, setFindings] = useState(() => clear ? [newFinding(0)] :
    rows.slice(0, -1).map(([name, type, count, average], id) =>
      ({id, name, type, count: clean(count), average: clean(average)})));
  const nextId = useRef(findings.length);
  const addButton = useRef(null);
  const {amounts, totals} = freightResults(findings);
  function update(id, patch) {
    setFindings(previous => previous.map(item => item.id === id ? {...item, ...patch} : item));
  }
  function remove(id) {
    setFindings(previous => previous.filter(item => item.id !== id));
    addButton.current.focus();
  }
  function add() {
    const row = newFinding(nextId.current++);
    setFindings(previous => [...previous, row]);
  }

  return <>
    <div className={s.body}>
      <LiveTotal label="Annual impact" value={totals ? money(totals.total) : null}/>
      <div className={s.hint}>Use 12 months of invoices. Each annual impact equals the number of occurrences multiplied by the average charge.</div>
      <div className={s.findings}>
        <div className={s.columns} aria-hidden="true">
          <span>Finding and type</span><span>Occurrences</span><span>Average value</span><span>Annual impact</span>
        </div>
        {findings.map(({name, type, count, average, id}, i) => {
          const label = "Finding " + (i + 1);
          const tooLarge = amounts[i] === null && readNumber(count, true) !== null && readNumber(average) !== null;
          return <div className={s.finding} role="group" aria-label={label} key={id}>
            <div className={s.identity}>
              <input type="text" value={name} placeholder="Finding name" aria-label={label + " name"}
                autoFocus={id >= (clear ? 1 : rows.length - 1)} onChange={e => update(id, {name:e.target.value})}/>
              <select value={type} aria-label={label + " type"} onChange={e => update(id, {type:e.target.value})}>
                {types.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <label><span>Occurrences</span>
              <NumberField count label={label + " occurrences"} value={count} invalid={tooLarge} onChange={v => update(id, {count:v})}/>
            </label>
            <label><span>Average value</span>
              <NumberField label={label + " average value"} value={average} invalid={tooLarge} onChange={v => update(id, {average:v})}/>
            </label>
            <div className={s.impact}><span>Annual impact</span><b>{amounts[i] === null ? "—" : money(amounts[i])}</b></div>
            <button className={s.remove} type="button" aria-label={"Remove finding " + (i+1)} disabled={findings.length === 1}
              onClick={() => remove(id)}>×</button>
          </div>;
        })}
      </div>
      <button type="button" className={s.add} onClick={add} ref={addButton}><span aria-hidden="true">+</span>Add finding</button>
    </div>
    {totals ? <div id="calculator-results" className={s.results} role="status" aria-atomic="true">
      <div className={s.summary}>
        <Metric label="Total annual impact" value={money(totals.total)}/>
        <span>12 months</span>
      </div>
      <div className={s.split} aria-hidden="true">
        {totals.total > 0 && <i style={{width: (100 * totals.errors / totals.total) + "%"}}/>}
      </div>
      <div className={s.breakdown}>
        <Metric label="Billing errors" value={money(totals.errors)}/>
        <Metric label="Contract terms" value={money(totals.terms)}/>
      </div>
      <div className={s.note}>Request corrections for billing errors. Use recurring contract charges to negotiate terms at renewal.</div>
    </div> : <ErrorMessage>
      {findings.some(row => readNumber(row.count, true) === null || readNumber(row.average) === null)
        ? "Enter a whole number of occurrences and a non-negative average value with up to two decimals. The maximum per field is 999,999,999."
        : "The total is too large to calculate accurately. Check the counts and average values."}
    </ErrorMessage>}
  </>;
}

export default function ReviewCalculator({id, kind, title, rows, example, transition}) {
  const heading = useId();
  const isBudget = kind === "budget";
  const initialCurrency = isBudget ? "USD" : "";
  const [currency, setCurrency] = useState(initialCurrency);
  const [version, setVersion] = useState({number:0, clear:false});
  const options = currency ? {style:"currency", currency, currencyDisplay:"narrowSymbol"} : {};
  const whole = new Intl.NumberFormat("en-US", {...options, maximumFractionDigits:0});
  const fractional = new Intl.NumberFormat("en-US", {...options, minimumFractionDigits:2, maximumFractionDigits:2});
  const money = cents => (cents % 100 === 0 ? whole : fractional).format(cents / 100);
  function reset(clear) {
    if (!clear) setCurrency(initialCurrency);
    setVersion(previous => ({number: previous.number + 1, clear}));
  }
  const Calculator = isBudget ? Budget : Freight;
  return <section className={s.calculator} aria-labelledby={heading} id={id}>
    <div className={s.header}>
      <div className={s.heading}>
        <div className={s.icon}><Icon name={isBudget ? "science" : "truck"} size={26}/></div>
        <h2 id={heading}>{title}</h2>
      </div>
      <div className={s.controls}>
        <select aria-label="Currency label" value={currency} onChange={e => setCurrency(e.target.value)}>
          <option value="">Units</option>
          {currencies.map(code => <option key={code}>{code}</option>)}
        </select>
        <button type="button" onClick={() => reset(true)}>Clear</button>
        <button type="button" onClick={() => reset(false)}>Reset example</button>
      </div>
    </div>
    <Calculator key={version.number} rows={rows} money={money} transition={transition} clear={version.clear}/>
    <div className={s.footer}>
      <span>Results update as you type. Currency changes the label only.</span>
      <a href={"#" + example.id}>{example.label} ↑</a>
    </div>
  </section>;
}
