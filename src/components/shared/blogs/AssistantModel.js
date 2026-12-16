import {useId} from "react";

const steps = [
  {
    title: "AI tools", lines: ["Draft the recap and", "extract action items."],
    colour: "#0a6061", fill: "#dcf3ed",
    icon: <path d="M5 4h14v16H5zM9 8h6m-6 4h6m-6 4h3"/>,
  },
  {
    title: "Virtual assistant", lines: ["Check each owner", "and deadline."],
    colour: "#11364d", fill: "#dfeef8",
    icon: <path d="M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5"/>,
  },
  {
    title: "Leadership", lines: ["Approve spending", "and resolve exceptions."],
    colour: "#88380e", fill: "#ffe4d1",
    icon: <path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/>,
  },
];

function Flow({stacked = false}) {
  const id = useId();
  const size = stacked ? "0 0 316 392" : "0 0 828 188";
  return <svg viewBox={size} role="img" aria-labelledby={`${id}-title ${id}-desc`}
    className={stacked ? "model-vertical" : "model-horizontal"} focusable="false">
    <title id={id+"-title"}>The three-layer model for meeting follow-up</title>
    <desc id={id+"-desc"}>AI tools draft a recap and extract actions. The virtual assistant checks owners and deadlines. Leadership approves spending and resolves exceptions.</desc>
    {steps.map(({title, lines, colour, fill, icon}, i) =>
      <g key={title} transform={stacked ? `translate(0 ${i*145})` : `translate(${i*293} 0)`}>
        <rect x="1" y="1" width={stacked ? 314 : 240} height={stacked ? 100 : 186} fill={fill} rx="14"/>
        <g transform={stacked ? "translate(34 51)" : "translate(121 38)"}>
          <circle r="22" fill={colour}/>
          <g transform="translate(-12 -12)" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</g>
        </g>
        <g transform={stacked ? "translate(73 30)" : "translate(121 93)"} textAnchor={stacked ? "start" : "middle"}>
          <text fill={colour} fontWeight="700" fontSize={stacked ? 18 : 21}>{title}</text>
          <text fill="#213e50" fontSize={stacked ? 15 : 17}>
            <tspan x="0" y={stacked ? 25 : 32}>{lines[0]}</tspan>
            <tspan x="0" y={stacked ? 47 : 56}>{lines[1]}</tspan>
          </text>
        </g>
        {i < 2 && <path d="M-14 0H14M6-8l8 8-8 8" stroke="#066e71" strokeWidth="3" fill="none" strokeLinecap="round"
          transform={stacked ? "translate(158 124) rotate(90)" : "translate(267 94)"}/>}
      </g>
    )}
  </svg>;
}

export default function AssistantModel() {
  return <figure className="assistant-model">
    <figcaption>How a meeting turns into assigned work</figcaption>
    <Flow/>
    <Flow stacked/>
  </figure>;
}
