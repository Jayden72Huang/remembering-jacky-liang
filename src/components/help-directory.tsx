"use client";

import { useDraftNavigation } from "./draft-link";
import { useEffect, useState } from "react";
import { urls, type Locale } from "../content";
import { getResources, helpCopy, incidents, locations } from "../help-content";
import { ExternalLink } from "./shell";

export function HelpDirectory({ locale }: { locale: Locale }) {
  const text = helpCopy[locale];
  const [location, setLocation] = useState<(typeof locations)[number]>("nyc");
  const [incident, setIncident] = useState<(typeof incidents)[number]>("bias");
  const transfer = useDraftNavigation();
  useEffect(() => {
    transfer.current.currentFilters = { location, incident };
    return () => { delete transfer.current.currentFilters; };
  }, [location, incident, transfer]);

  const abroad = location === "abroad";
  const resources = getResources(locale, location, incident);

  return <>
    <section className="shell emergency" aria-labelledby="urgent-title">
      <div className="emergency-mark" aria-hidden="true">!</div>
      <div aria-live="polite">
        <h2 id="urgent-title">{text.urgent}</h2>
        <p>{abroad ? text.abroadEmergency : <>{text.usEmergency} <a href="tel:911">911</a>.</>}</p>
      </div>
    </section>
    <div className="shell help-body">
      <div className="help-filters">
        <fieldset>
          <legend>{text.locationLabel}</legend>
          <div className="choices">
            {locations.map((item) => <label key={item} className="choice">
              <input type="radio" name="location" value={item} checked={location === item} onChange={() => setLocation(item)} />
              <span>{text.locations[item]}</span>
            </label>)}
          </div>
        </fieldset>
        <fieldset>
          <legend>{text.incidentLabel}</legend>
          <div className="choices">
            {incidents.map((item) => <label key={item} className="choice">
              <input type="radio" name="incident" value={item} checked={incident === item} onChange={() => setIncident(item)} />
              <span>{text.incidents[item]}</span>
            </label>)}
          </div>
        </fieldset>
        <p className="filter-note">{text.filters}</p>
      </div>
      <p className="visually-hidden" role="status">{text.locations[location]} · {text.incidents[incident]}</p>
      <div className="help-results">
        <section className="next-step" aria-labelledby="next-title">
          <h2 id="next-title">{text.next}</h2>
          <p>{abroad ? text.abroadNotes[incident] : text.steps[incident]}</p>
          <p>{text.preserve}</p>
        </section>
        <section aria-labelledby="resources-title">
          <h2 id="resources-title">{abroad ? text.abroadTitle : text.results}</h2>
          {abroad ? <p className="local-only">
            {locale === "zh"
              ? "可从所在地政府的公共服务目录查找适用机构，并核对申请条件及可用语言。"
              : "Use your local government’s services directory to find the relevant agency and check eligibility and language options."}
          </p> : <ul className="resource-list">
            {resources.map((resource) => <li className="resource" key={resource.key}>
              <p className="purpose">{text.purposes[resource.purpose]}</p>
              <h3><ExternalLink href={resource.href}>{resource.name}</ExternalLink></h3>
              <p>{resource.description}</p>
              {resource.key === "heart" && <ExternalLink href={urls.heartGuide} className="text-link resource-guide">{text.heartGuide}</ExternalLink>}
            </li>)}
          </ul>}
        </section>
      </div>
    </div>
  </>;
}
