"use client";
import {useEffect} from "react";
export default function HireAnalytics(){
 useEffect(()=>{const root=document.querySelector("[data-hire-page]");if(!root)return;function track(event){if(!Array.isArray(window.dataLayer))return;const tab=event.target.closest('[data-hire-service-tabs] [role="tab"]');if(tab){window.dataLayer.push({event:"hire_virtual_assistant_workflow_view",role:tab.dataset.roleLabel});return;}const control=event.target.closest('[data-hr-intent]');if(control)window.dataLayer.push({event:"hire_virtual_assistant_enquiry_intent",intent:control.dataset.hrIntent,role:control.dataset.hrSelected||"",placement:control.closest("section")?.id||"hero"});}root.addEventListener("click",track);return()=>root.removeEventListener("click",track);},[]);
 return null;
}
