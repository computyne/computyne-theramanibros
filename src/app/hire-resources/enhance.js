// Progressive enhancement. With scripting disabled every role and FAQ remains readable.
export function enableTabs(root) {
  const cleanups = [];
  for (const group of root.querySelectorAll("[data-hr-tabs]")) {
    const nav = group.querySelector("[data-hr-rail]");
    const buttons = [...nav.querySelectorAll("button")];
    const panels = [...group.querySelectorAll("[data-hr-panel]")];
    const media = window.matchMedia("(max-width: 1000px)");
    const horizontal = () => group.dataset.hrTabs === "faq" || media.matches;
    const orient = () => nav.setAttribute("aria-orientation", horizontal() ? "horizontal" : "vertical");
    function show(index, focus) {
      buttons.forEach((button, i) => {
        button.setAttribute("aria-selected", String(i === index));
        button.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) {
        buttons[index].focus({preventScroll:true});
        if (horizontal()) {
          const navBox = nav.getBoundingClientRect(), box = buttons[index].getBoundingClientRect();
          if (box.left < navBox.left) nav.scrollLeft += box.left - navBox.left;
          if (box.right > navBox.right) nav.scrollLeft += box.right - navBox.right;
        }
      }
    }
    function handle(event) {
      const index = buttons.indexOf(event.target.closest("button"));
      if (index < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.type === "click") return show(index, true);
      const moves = {Home:0, End:buttons.length-1, [horizontal()?"ArrowRight":"ArrowDown"]:(index+1)%buttons.length, [horizontal()?"ArrowLeft":"ArrowUp"]:(index+buttons.length-1)%buttons.length};
      if (event.key in moves) {event.preventDefault();show(moves[event.key], true);}
    }
    nav.hidden = false;
    nav.setAttribute("role","tablist");
    buttons.forEach((b,i)=>{b.setAttribute("role","tab");panels[i].setAttribute("role","tabpanel");panels[i].setAttribute("aria-labelledby",b.id);});
    orient();show(0,false);
    media.addEventListener("change", orient);
    nav.addEventListener("click",handle);nav.addEventListener("keydown",handle);
    cleanups.push(()=>{media.removeEventListener("change",orient);nav.removeEventListener("click",handle);nav.removeEventListener("keydown",handle);nav.hidden=true;panels.forEach(p=>{p.hidden=false;});});
  }
  return () => cleanups.forEach(fn => fn());
}

export function enableExamples(root) {
  const select = root.querySelector("#hr-example-role");
  if (!select) return () => {};
  const panels = [...root.querySelectorAll("[data-hr-example]")];
  const change = () => panels.forEach((panel,i)=>{panel.hidden=i!==Number(select.value);});
  const control=select.closest("[data-hr-picker]");
  control.hidden=false;
  change();
  select.addEventListener("change", change);
  return () => select.removeEventListener("change", change);
}

// These events describe navigation only. Confirmed submissions are owned by the shared form.
export function trackBuyerActions(root) {
  const record = event => {
    if (!Array.isArray(window.dataLayer)) return;
    const roleTab=event.target.closest('.hr-explorer [role="tab"]');
    if (roleTab) {
      window.dataLayer.push({event:"hire_resources_role_view",role:roleTab.dataset.roleLabel});
      return;
    }
    const control=event.target.closest("[data-hr-intent]");
    if (control) window.dataLayer.push({event:"hire_resources_enquiry_intent",intent:control.dataset.hrIntent,role:control.dataset.hrSelected || "",placement:control.closest("section")?.id || "hero"});
  };
  root.addEventListener("click",record);
  return ()=>root.removeEventListener("click",record);
}
