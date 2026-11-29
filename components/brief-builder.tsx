"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "@/components/icons";
import { budgets, projectTypes, stages, timelines } from "@/lib/brief";

type Brief = {
  type: string;
  stage: string;
  location: string;
  area: number;
  areaUnsure: boolean;
  budget: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  company: string;
};

type Status = { state: "idle" | "sending" | "sent" | "error"; message: string };

const stepNames = ["Project", "Site", "Scale", "You"];
const sqft = (value: number) => `${value.toLocaleString("en-IN")} sq ft`;

function areaLabel(brief: Brief) {
  return brief.areaUnsure ? "To be confirmed" : sqft(brief.area);
}

function summarise(brief: Brief) {
  return [
    "Modern Architects project brief",
    `Project: ${brief.type || "-"}`,
    `Starting point: ${brief.stage || "-"}`,
    `Site: ${brief.location || "-"}`,
    `Approximate area: ${areaLabel(brief)}`,
    `Budget: ${brief.budget || "Prefer to discuss"}`,
    `Timeline: ${brief.timeline || "-"}`,
    `Name: ${brief.name || "-"}`,
    `Phone: ${brief.phone || "-"}`,
    brief.email ? `Email: ${brief.email}` : "",
    brief.notes ? `Notes: ${brief.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function validate(step: number, brief: Brief) {
  const errors: Record<string, string> = {};
  if (step === 0 && !brief.type) errors.type = "Choose the closest match.";
  if (step === 1) {
    if (!brief.stage) errors.stage = "Choose where you are starting from.";
    if (!brief.location.trim()) errors.location = "Tell us where the site is.";
  }
  if (step === 2 && !brief.timeline) errors.timeline = "Choose a rough timeline.";
  if (step === 3) {
    if (!brief.name.trim()) errors.name = "Tell us your name.";
    if (brief.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a phone number we can call.";
    if (brief.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email.trim())) errors.email = "Check the email address.";
  }
  return errors;
}

export function BriefBuilder({ initialType = "" }: { initialType?: string }) {
  const [step, setStep] = useState(0);
  const [brief, setBrief] = useState<Brief>({
    type: initialType,
    stage: "",
    location: "",
    area: 2500,
    areaUnsure: false,
    budget: "",
    timeline: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
    company: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" });
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);

  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  const set = <K extends keyof Brief>(key: K, value: Brief[K]) => {
    setBrief((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const next = () => {
    const found = validate(step, brief);
    setErrors(found);
    if (Object.keys(found).length === 0) setStep((value) => value + 1);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 3) return next();
    const found = validate(3, brief);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ state: "sending", message: "" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: brief.name,
          phone: brief.phone,
          email: brief.email,
          projectType: brief.type,
          stage: brief.stage,
          location: brief.location,
          area: areaLabel(brief),
          budget: brief.budget === "Prefer to discuss" ? "" : brief.budget,
          timeline: brief.timeline,
          notes: brief.notes,
          company: brief.company,
        }),
      });
      const result: { message?: string } = await response.json();
      setStatus(
        response.ok
          ? { state: "sent", message: result.message ?? "Your brief has been sent." }
          : { state: "error", message: result.message ?? "Your brief could not be sent." },
      );
    } catch {
      setStatus({ state: "error", message: "Your brief could not be sent. Check your connection and try again." });
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summarise(brief));
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const rows: [string, string][] = [
    ["Project", brief.type],
    ["Starting point", brief.stage],
    ["Site", brief.location.trim()],
    ["Area", step >= 2 ? areaLabel(brief) : ""],
    ["Budget", brief.budget],
    ["Timeline", brief.timeline],
    ["Client", brief.name.trim()],
  ];

  if (status.state === "sent") {
    return (
      <div className="brief brief-done" role="status">
        <span className="done-mark"><Check /></span>
        <h3>Brief received.</h3>
        <p>{status.message} The studio will use what you shared to start the conversation.</p>
        <pre className="done-sheet">{summarise(brief)}</pre>
      </div>
    );
  }

  return (
    <div className="brief">
      <form className="brief-form" data-step={step} onSubmit={submit} noValidate aria-label="Project brief">
        <ol className="brief-steps" aria-label="Progress">
          {stepNames.map((name, index) => (
            <li key={name} aria-current={index === step ? "step" : undefined} data-done={index < step}>
              <span>{index < step ? <Check /> : index + 1}</span>
              {name}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <fieldset>
            <legend><h3 ref={heading} tabIndex={-1}>What are you planning?</h3></legend>
            <div className="choice-grid" role="radiogroup" aria-describedby={errors.type ? "err-type" : undefined}>
              {projectTypes.map((item) => (
                <label key={item.value} className="choice">
                  <input type="radio" name="type" value={item.value} checked={brief.type === item.value} onChange={() => set("type", item.value)} />
                  <span className="choice-title">{item.value}</span>
                  <span className="choice-hint">{item.hint}</span>
                </label>
              ))}
            </div>
            {errors.type && <p className="field-error" id="err-type" role="alert">{errors.type}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend><h3 ref={heading} tabIndex={-1}>Where are you starting from?</h3></legend>
            <div className="choice-grid choice-grid-2" role="radiogroup">
              {stages.map((item) => (
                <label key={item} className="choice">
                  <input type="radio" name="stage" value={item} checked={brief.stage === item} onChange={() => set("stage", item)} />
                  <span className="choice-title">{item}</span>
                </label>
              ))}
            </div>
            {errors.stage && <p className="field-error" role="alert">{errors.stage}</p>}
            <div className="field">
              <label htmlFor="brief-location">Where is the site?</label>
              <input id="brief-location" value={brief.location} onChange={(event) => set("location", event.target.value)} autoComplete="address-level2" maxLength={150} placeholder="Locality and city, for example Civil Lines, Bareilly" aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? "err-location" : undefined} />
              {errors.location && <p className="field-error" id="err-location" role="alert">{errors.location}</p>}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend><h3 ref={heading} tabIndex={-1}>How big, and how soon?</h3></legend>
            <div className="field">
              <label htmlFor="brief-area">Approximate built-up area</label>
              <div className="area-row">
                <output htmlFor="brief-area">{brief.areaUnsure ? "Not sure yet" : sqft(brief.area)}</output>
                <label className="check">
                  <input type="checkbox" checked={brief.areaUnsure} onChange={(event) => set("areaUnsure", event.target.checked)} />
                  Not sure yet
                </label>
              </div>
              <input id="brief-area" type="range" min={500} max={10000} step={250} value={brief.area} disabled={brief.areaUnsure} onChange={(event) => set("area", Number(event.target.value))} />
              <div className="range-scale" aria-hidden="true"><span>500</span><span>5,000</span><span>10,000+</span></div>
            </div>
            <div className="field">
              <span className="field-label" id="budget-label">Approximate budget <em>(optional)</em></span>
              <div className="pill-row" role="radiogroup" aria-labelledby="budget-label">
                {budgets.map((item) => (
                  <label key={item} className="pill">
                    <input type="radio" name="budget" value={item} checked={brief.budget === item} onChange={() => set("budget", item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="field-label" id="timeline-label">When would you like to start?</span>
              <div className="pill-row" role="radiogroup" aria-labelledby="timeline-label">
                {timelines.map((item) => (
                  <label key={item} className="pill">
                    <input type="radio" name="timeline" value={item} checked={brief.timeline === item} onChange={() => set("timeline", item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              {errors.timeline && <p className="field-error" role="alert">{errors.timeline}</p>}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend><h3 ref={heading} tabIndex={-1}>How can we reach you?</h3></legend>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="brief-name">Your name</label>
                <input id="brief-name" value={brief.name} onChange={(event) => set("name", event.target.value)} autoComplete="name" maxLength={100} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "err-name" : undefined} />
                {errors.name && <p className="field-error" id="err-name" role="alert">{errors.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="brief-phone">Phone number</label>
                <input id="brief-phone" type="tel" inputMode="tel" value={brief.phone} onChange={(event) => set("phone", event.target.value)} autoComplete="tel" maxLength={30} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "err-phone" : undefined} />
                {errors.phone && <p className="field-error" id="err-phone" role="alert">{errors.phone}</p>}
              </div>
              <div className="field field-wide">
                <label htmlFor="brief-email">Email <em>(optional)</em></label>
                <input id="brief-email" type="email" value={brief.email} onChange={(event) => set("email", event.target.value)} autoComplete="email" maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "err-email" : undefined} />
                {errors.email && <p className="field-error" id="err-email" role="alert">{errors.email}</p>}
              </div>
              <div className="field field-wide">
                <label htmlFor="brief-notes">Anything else we should know? <em>(optional)</em></label>
                <textarea id="brief-notes" rows={4} value={brief.notes} onChange={(event) => set("notes", event.target.value)} maxLength={3000} placeholder="Rooms you need, styles you like, deadlines, questions" />
              </div>
              <div className="trap" aria-hidden="true">
                <label>Company<input tabIndex={-1} autoComplete="off" value={brief.company} onChange={(event) => set("company", event.target.value)} /></label>
              </div>
            </div>
          </fieldset>
        )}

        <div className="brief-actions">
          {step > 0 && (
            <button type="button" className="btn btn-quiet" onClick={() => setStep((value) => value - 1)}>
              <ArrowLeft /> Back
            </button>
          )}
          <button type="submit" className="btn btn-signal" aria-busy={status.state === "sending"} disabled={status.state === "sending"}>
            {step < 3 ? "Continue" : status.state === "sending" ? "Sending" : "Send my brief"} <ArrowRight />
          </button>
        </div>

        <div className="brief-status" role="status" aria-live="polite">
          {status.state === "error" && (
            <>
              <p>{status.message}</p>
              <button type="button" className="text-link" onClick={copy}>{copied ? "Brief copied" : "Copy my brief"}</button>
            </>
          )}
        </div>
      </form>

      <aside className="sheet marks" aria-label="Your brief so far">
        <header>
          <strong>Modern Architects</strong>
          <span>Project brief</span>
        </header>
        <dl>
          {rows.map(([label, value]) => (
            <div key={label} data-filled={Boolean(value)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <footer>
          <span>Sheet 1 of 1</span>
          <span>Step {step + 1} of 4</span>
        </footer>
      </aside>
    </div>
  );
}
