"use client";
import { useEffect } from "react";
import { enableTabs, enableExamples, trackBuyerActions } from "./enhance";
export default function Interactions(){
  useEffect(()=>{
    const root=document.getElementById("hr-main");
    const cleanTabs=enableTabs(root), cleanExamples=enableExamples(root), cleanTracking=trackBuyerActions(root);
    return ()=>{cleanTabs();cleanExamples();cleanTracking();};
  }, []);
  return null;
}
