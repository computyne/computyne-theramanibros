"use client";
import {useEffect} from "react";
export default function HireAnalytics({workflowEvent,enquiryEvent}){
 useEffect(()=>{const root=document.querySelector("[data-hire-page]");if(!root)return;function track(event){if(!Array.isArray(window.dataLayer))return;const tab=event.target.closest('[data-hire-service-tabs] [role="tab"]');if(tab){window.dataLayer.push({event:workflowEvent,role:tab.dataset.roleLabel});return;}const control=event.target.closest('[data-hr-intent]');if(control)window.dataLayer.push({event:enquiryEvent,intent:control.dataset.hrIntent,role:control.dataset.hrSelected||"",placement:control.closest("section")?.id||"hero"});}root.addEventListener("click",track);return()=>root.removeEventListener("click",track);},[workflowEvent,enquiryEvent]);
 return null;
}
