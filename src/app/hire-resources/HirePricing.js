'use client';

import React from 'react';
import Link from 'next/link';
import Icon from './HireIcon';
import EnquiryButton from './EnquiryButton';
import s from './hire.module.css';

// All rates are rendered in the source markup. Role tabs only control visibility.
// Monthly packages and flexible hourly rates are independent billing models.
export default class HirePricing extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: 0, selected: props.roles.map(role => role.defaultPlan) };
    this.tabs = [];
  }
  selectRole(index, focus = false) {
    this.setState({ active: index }, () => {
      if (focus) this.tabs[index]?.focus({ preventScroll: true });
    });
  }
  move(event, index) {
    const count = this.props.roles.length;
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    else if (event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowLeft') next = (index + count - 1) % count;
    else return;
    event.preventDefault();
    this.selectRole(next, true);
  }
  selectPlan(roleIndex, planIndex) {
    this.setState(prev => ({ selected: prev.selected.map((n, i) => i === roleIndex ? planIndex : n) }));
  }
  render() {
    const { roles, items } = this.props;
    const { active, selected } = this.state;
    return <div className={s.pricingPicker} data-hire-pricing>
      <div className={s.pricingStep}><span>01</span><h3>Choose your specialist</h3></div>
      <div className={s.pricingRoleTabs} role="tablist" aria-label="Specialist pricing" aria-orientation="horizontal">
        {roles.map((role, i) => <button type="button" role="tab" key={role.role} id={`hire-price-tab-${i}`} aria-controls={`hire-price-panel-${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} ref={el => { this.tabs[i] = el; }} onClick={() => this.selectRole(i)} onKeyDown={e => this.move(e, i)}><Icon name={role.icon} size={19}/><span>{role.short}</span><span className={s.pricingTabCheck}><Icon name="check" size={14}/></span></button>)}
      </div>
      {roles.map((role, i) => {
        const picked = role.plans[selected[i]];
        return <div key={role.role} role="tabpanel" id={`hire-price-panel-${i}`} aria-labelledby={`hire-price-tab-${i}`} hidden={active !== i} tabIndex={active === i ? 0 : -1} className={s.pricingRolePanel} data-pricing-role={role.role}>
          <div className={s.pricingPanelHead}><div><div className={s.pricingStep}><span>02</span><h3>Compare engagement options</h3></div><p className={s.pricingRoleName}>Pricing for {role.role}</p></div><Link className={s.pricingRoleLink} href={items[role.index].href}>Explore this specialist <Icon name="arrow" size={16}/></Link></div>
          <fieldset className={s.pricingPlanOptions}>
            <legend className={s.pricingSrOnly}>Select an engagement for {role.role}</legend>
            {role.plans.map((plan, j) => <label className={s.pricingOption} key={plan.name}>
              <span className={s.pricingOptionTop}><span className={s.pricingOptionIcon}><Icon name={['clock','user','layers'][j]} size={20}/></span><input type="radio" name={`hire-pricing-plan-${i}`} value={plan.name} checked={selected[i] === j} onChange={() => this.selectPlan(i,j)} data-plan-index={j}/></span>
              <span className={s.pricingOptionTitle}>{plan.name}</span>
              <span className={s.pricingOptionAmount}>{plan.price}</span><span className={s.pricingOptionUnit}>{plan.unit}</span>
              <span className={s.pricingOptionDesc}>{plan.description}</span>
              <span className={s.pricingOptionDetail}><Icon name="check" size={15}/><span>{plan.detail}</span></span>
            </label>)}
          </fieldset>
          <div className={s.pricingSelectionBar}>
            <div className={s.pricingSelectionCopy}><span className={s.pricingSelectionIcon}><Icon name="verify" size={23}/></span><div><span className={s.pricingSelectionLabel}>03 · REQUEST YOUR QUOTE</span><strong data-selected-plan aria-live="polite">{role.role} · {picked.name}</strong><p>Confirm hours, scope and included services in your written quote.</p></div></div>
            <EnquiryButton context={{role:role.role,plan:picked.name}}>Request a Quote</EnquiryButton>
          </div>
        </div>;
      })}
      <noscript><style>{`.${s.pricingRolePanel}[hidden]{display:block!important}.${s.pricingRoleTabs}{display:none!important}.${s.pricingOption} input{display:none!important}.${s.pricingSelectionBar} button{display:none!important}`}</style></noscript>
    </div>;
  }
}
