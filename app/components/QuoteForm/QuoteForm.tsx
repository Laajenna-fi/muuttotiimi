"use client";

import { useState, useRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { ChevronLeft, ChevronRight, CheckCircle2, Check } from "lucide-react";
import styles from "./QuoteForm.module.css";

type AddressBlock = {
  housingType: string;
  squareMeters: string;
  floor: string;
  elevator: string;
  street: string;
  city: string;
  postalCode: string;
};

const emptyAddress: AddressBlock = {
  housingType: "Kerrostalo",
  squareMeters: "",
  floor: "",
  elevator: "",
  street: "",
  city: "",
  postalCode: "",
};

const STEPS = [
  "Mistä olet muuttamassa?",
  "Mihin olet muuttamassa?",
  "Muuton tiedot",
  "Yhteystiedot",
];

const SERVICE_OPTIONS = ["Pakkauspalvelut", "Kierrätyspalvelut", "Varastointi"];

export function QuoteForm({
  compact = false,
}: Readonly<{ compact?: boolean }>) {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);

  const [from, setFrom] = useState<AddressBlock>(emptyAddress);
  const [to, setTo] = useState<AddressBlock>(emptyAddress);
  const [movingDate, setMovingDate] = useState("");
  const [moveType, setMoveType] = useState("");
  const [tavaroidenMaara, setTavaroidenMaara] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [referral, setReferral] = useState("");

  const isLast = step === STEPS.length - 1;
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  let submitLabel = "Seuraava";
  if (isLast) {
    submitLabel = "Lähetä tarjouspyyntö";
  }
  if (submitting) {
    submitLabel = "Lähetetään...";
  }

  const resetForm = () => {
    setStep(0);
    setFrom(emptyAddress);
    setTo(emptyAddress);
    setMovingDate("");
    setMoveType("");
    setTavaroidenMaara("");
    setServices([]);
    setNotes("");
    setName("");
    setEmail("");
    setPhone("");
    setReferral("");
  };

  const isStepComplete = (i: number) => {
    if (i === 0) {
      return Boolean(
        from.housingType &&
        from.squareMeters &&
        from.floor &&
        from.elevator &&
        from.street &&
        from.city &&
        /^\d{5}$/.test(from.postalCode),
      );
    }
    if (i === 1) {
      return Boolean(
        to.housingType &&
        to.squareMeters &&
        to.floor &&
        to.elevator &&
        to.street &&
        to.city &&
        /^\d{5}$/.test(to.postalCode),
      );
    }
    if (i === 2) {
      return Boolean(movingDate && moveType && tavaroidenMaara);
    }
    if (i === 3) {
      return Boolean(name && email && phone);
    }
    return false;
  };

  const validateCurrentStep = () => {
    if (!formRef.current) return false;
    const els = Array.from(
      formRef.current.querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >(`[data-step="${step}"]`),
    );
    for (const el of els) {
      if (!el.checkValidity()) {
        el.reportValidity();
        return false;
      }
    }
    return true;
  };

  const toggleService = (service: string, checked: boolean) => {
    setServices((current) =>
      checked
        ? [...current, service]
        : current.filter((item) => item !== service),
    );
  };

  const buildSubmission = () => ({
    "Mistä:": from,
    "Minne:": to,
    "Muuttopäivä:": movingDate,
    "Lisäpalvelut:": services.join(", "),
    "Tavaroiden määrä:": tavaroidenMaara,
    "Lisätiedot:": notes,
    "Nimi:": name,
    "Sähköposti:": email,
    "Puhelin:": phone,
    "Mistä kuulit:": referral,
  });

  return (
    <form
      id="lomake"
      ref={formRef}
      className={`${styles.form} ${compact ? styles.compact : ""}`}
      onSubmit={async (e) => {
        e.preventDefault();
        if (!isLast) {
          if (!validateCurrentStep()) return;
          next();
          return;
        }
        if (formRef.current && !formRef.current.reportValidity()) {
          return;
        }

        setSubmitting(true);
        setSubmitError("");

        try {
          const res = await fetch("https://formspree.io/f/xaqzevno", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(buildSubmission()),
          });

          if (res.ok) {
            setSent(true);
            resetForm();
          } else {
            const body = await res.json().catch(() => null);
            setSubmitError(
              body?.error || "Virhe lähettäessä viestiä. Yritä uudelleen.",
            );
          }
        } catch {
          setSubmitError(
            "Virhe lähettäessä viestiä. Tarkista internet-yhteys.",
          );
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {/* Step balls */}
      <div
        className={styles.steps}
        role="tablist"
        aria-label="Lomakkeen vaiheet"
      >
        {STEPS.map((label, i) => {
          const completed = isStepComplete(i);
          let state: "done" | "active" | "upcoming";
          if (completed) {
            state = "done";
          } else if (i === step) {
            state = "active";
          } else {
            state = "upcoming";
          }
          return (
            <span key={label} style={{ display: "contents" }}>
              <div
                role="tab"
                aria-selected={i === step}
                aria-label={`Vaihe ${i + 1}: ${label}`}
                className={`${styles.ball} ${styles[state]}`}
              >
                {completed ? (
                  <Check className={styles.ballIcon} />
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              {i < STEPS.length - 1 && (
                <div aria-hidden className={styles.connector} />
              )}
            </span>
          );
        })}
      </div>

      <div>
        <h3 className={styles.title}>{STEPS[step]}</h3>
        <p className={styles.subtitle}>
          Vaihe {step + 1} / {STEPS.length}
        </p>
      </div>

      {step === 0 && (
        <AddressFields
          stepIndex={0}
          legend="Nykyinen asunto"
          addressLegend="Nykyinen osoite"
          value={from}
          onChange={setFrom}
        />
      )}

      {step === 1 && (
        <AddressFields
          stepIndex={1}
          legend="Uusi asunto"
          addressLegend="Uusi osoite"
          value={to}
          onChange={setTo}
        />
      )}

      {step === 2 && (
        <div className={styles.fields}>
          <p className={styles.section}>Muuton tiedot</p>
          <div className={styles.field}>
            <Label htmlFor="movingDate">Muuttopäivä*</Label>
            <Input
              id="movingDate"
              type="date"
              data-step={2}
              required
              value={movingDate}
              onChange={(e) => setMovingDate(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <Label htmlFor="moveType">Muuttotyyppi*</Label>
            <select
              id="moveType"
              className={styles.select}
              data-step={2}
              required
              value={moveType}
              onChange={(e) => setMoveType(e.target.value)}
            >
              <option value="">Valitse</option>
              <option>Kotimuutto</option>
              <option>Yritysmuutto</option>
            </select>
          </div>
          <div className={styles.field}>
            <Label htmlFor="tavaroidenMaara">Tavaroiden määrä*</Label>
            <select
              id="tavaroidenMaara"
              className={styles.select}
              data-step={2}
              required
              value={tavaroidenMaara}
              onChange={(e) => setTavaroidenMaara(e.target.value)}
            >
              <option value="">Valitse</option>
              <option>Vähän (yksiö)</option>
              <option>Keskiverto (2–3 h)</option>
              <option>Paljon (4+ h)</option>
            </select>
          </div>
          <div className={styles.field}>
            <Label>Lisäpalvelut</Label>
            <div className={styles.serviceGrid}>
              {SERVICE_OPTIONS.map((service) => (
                <label key={service} className={styles.serviceOption}>
                  <input
                    type="checkbox"
                    checked={services.includes(service)}
                    onChange={(e) => toggleService(service, e.target.checked)}
                  />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>
          <div className={styles.field}>
            <Label htmlFor="notes">Lisätietoja</Label>
            <Textarea
              id="notes"
              data-step={2}
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Esim. kassakaappeja, hauraita esineitä…"
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.fields}>
          <p className={styles.section}>Yhteystiedot</p>
          <div className={styles.field}>
            <Label htmlFor="name">Nimi*</Label>
            <Input
              id="name"
              required
              data-step={3}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Etu- ja sukunimi"
            />
          </div>
          <div className={styles.field}>
            <Label htmlFor="email">Sähköposti*</Label>
            <Input
              id="email"
              type="email"
              required
              data-step={3}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nimi@osoite.fi"
            />
          </div>
          <div className={styles.field}>
            <Label htmlFor="phone">Puhelin*</Label>
            <Input
              id="phone"
              type="tel"
              required
              data-step={3}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="040 123 4567"
            />
          </div>

          <p className={styles.section}>Vapaaehtoinen kysymys</p>

          <div className={styles.field}>
            <Label htmlFor="referral">Mistä kuulit meistä</Label>
            <select
              id="referral"
              className={styles.select}
              data-step={3}
              value={referral}
              onChange={(e) => setReferral(e.target.value)}
            >
              <option value="">Valitse</option>
              <option>Googlen hakutuloksesta</option>
              <option>Facebook / Instagram</option>
              <option>Suosittelu</option>
              <option>Esitteen / mainos</option>
              <option>Muu</option>
            </select>
          </div>

          <div className={styles.spacer} />
          <div className={styles.spacer} />
          <div className={styles.spacer} />
          <div className={styles.spacer} />
        </div>
      )}

      <div className={styles.actions}>
        {step > 0 ? (
          <Button
            type="button"
            onClick={prev}
            style={{
              background: "var(--background)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          >
            <ChevronLeft className={styles.btnIcon} /> Edellinen
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" className={styles.nextBtn}>
          {submitLabel}
          {!isLast && <ChevronRight className={styles.btnIcon} />}
        </Button>
      </div>

      {submitError && <p className={styles.confirm}>{submitError}</p>}

      {sent && (
        <p className={styles.confirm}>
          <CheckCircle2 className={styles.confirmIcon} /> Kiitos! Olemme pian
          yhteydessä.
        </p>
      )}
    </form>
  );
}

function AddressFields({
  stepIndex,
  legend,
  addressLegend,
  value,
  onChange,
}: Readonly<{
  stepIndex: number;
  legend: string;
  addressLegend: string;
  value: AddressBlock;
  onChange: (v: AddressBlock) => void;
}>) {
  const set = <K extends keyof AddressBlock>(k: K, v: AddressBlock[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <div className={styles.fields}>
      <p className={styles.section}>{legend}</p>

      <div className={styles.field}>
        <Label htmlFor="housingType">Asuntotyyppi*</Label>
        <select
          id="housingType"
          data-step={stepIndex}
          required
          className={styles.select}
          value={value.housingType}
          onChange={(e) => set("housingType", e.target.value)}
        >
          <option>Kerrostalo</option>
          <option>Rivitalo</option>
          <option>Omakotitalo</option>
          <option>Paritalo</option>
          <option>Toimistotila</option>
          <option>Varasto</option>
        </select>
      </div>

      <div className={styles.field}>
        <Label htmlFor="sqm">Neliöt (m²)*</Label>
        <Input
          id="sqm"
          data-step={stepIndex}
          required
          type="number"
          value={value.squareMeters}
          onChange={(e) => set("squareMeters", e.target.value)}
        />
      </div>

      <div className={styles.gridTwo}>
        <div className={styles.field}>
          <Label htmlFor="floor">Kerros*</Label>
          <Input
            id="floor"
            data-step={stepIndex}
            required
            type="number"
            className={styles.select}
            value={value.floor}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "").slice(0, 2);
              set("floor", v);
            }}
            placeholder="Kerros"
            min={0}
            max={99}
          />
        </div>
        <div className={styles.field}>
          <Label htmlFor="elevator">Hissi*</Label>
          <select
            id="elevator"
            data-step={stepIndex}
            required
            className={styles.select}
            value={value.elevator}
            onChange={(e) => set("elevator", e.target.value)}
          >
            <option value="">Valitse</option>
            <option>Kyllä</option>
            <option>Ei</option>
          </select>
        </div>
      </div>

      <p className={styles.section}>{addressLegend}</p>

      <div className={styles.field}>
        <Input
          placeholder="Katuosoite*"
          data-step={stepIndex}
          required
          value={value.street}
          onChange={(e) => set("street", e.target.value)}
        />
      </div>
      <div className={styles.gridTwo}>
        <div className={styles.field}>
          <Input
            placeholder="Kaupunki*"
            data-step={stepIndex}
            required
            value={value.city}
            onChange={(e) => set("city", e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <Input
            placeholder="Postinumero*"
            data-step={stepIndex}
            required
            value={value.postalCode}
            onChange={(e) => set("postalCode", e.target.value)}
            pattern="\d{5}"
            maxLength={5}
            inputMode="numeric"
            title="Postinumero must be 5 digits"
          />
        </div>
        <div className={styles.spacer} />
        <div className={styles.spacer} />
      </div>
    </div>
  );
}
