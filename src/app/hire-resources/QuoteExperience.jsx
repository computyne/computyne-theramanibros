"use client";
import React,{createContext,useContext,useState} from "react";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./HireIcon";
import s from "./design.module.css";
import c from "./content.json";

const SelectedRole = createContext(null);

export function QuoteProvider({children}){
  const selection=useState("");
  return <SelectedRole.Provider value={selection}>{children}</SelectedRole.Provider>;
}
export function Action({intent,secondary=false,label,role=""}){
  const [,selectRole]=useContext(SelectedRole);
  return <span className="hr-quote-action" data-hr-intent={intent} data-hr-selected={role} onClickCapture={()=>selectRole(role)}>
    <QuoteButton intent={intent} className={`${s.cta} ${secondary ? s.secondary : s.primary}`}>
      {label || c.hero.actions[intent==='pilot'?1:0]} <Icon name="arrow" size={16}/>
    </QuoteButton>
  </span>;
}
export function FooterQuote({config}){
  const [role]=useContext(SelectedRole);
  const formConfig=role ? {...config,service:config.service+" — "+role,
    title:"Request a quote for "+role.toLowerCase(),
    intro:"Tell us the weekly workload, the tools you use and the handover you expect from your "+role.toLowerCase()+" specialist.",
    messagePlaceholder:"Describe your "+role.toLowerCase()+" task, volume and working schedule."} : config;
  return <div className={s.enquiryBackdrop}><ServiceQuoteForm config={formConfig}/></div>;
}
