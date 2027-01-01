"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { ChevronLeft, ChevronRight, CheckCircle2, Check } from "lucide-react";
import styles from "./QuoteForm.module.css";
import { useForm, ValidationError } from "@formspree/react";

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

const SERVICE_OPTIONS = ["Kierrätyspalvelut", "Varastointi"];

export function QuoteForm({
  compact = false,
}: Readonly<{ compact?: boolean }>) {
  const [step, setStep] = useState(0);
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

  const [state, handleSubmit] = useForm("xaqzevno");
  const formError = state.errors?.getFormErrors()[0]?.message;

  // The confirmation is much shorter than the form it replaces, so on phones it
  // would end up above the visible area. Bring it into view.
  const confirmRef = useRef<HTMLParagraphElement | null>(null);
  useEffect(() => {
    if (state.succeeded) {
      confirmRef.current?.scrollIntoView({ block: "center" });
    }
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <p
        id="lomake"
        ref={confirmRef}
        role="status"
        className={styles.confirm}
      >
        <CheckCircle2 className={styles.confirmIcon} /> Kiitos! Olemme pian
        yhteydessä.
      </p>
    );
  }

  const isLast = step === STEPS.length - 1;
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  let submitLabel = "Seuraava";
  if (isLast) {
    submitLabel = "Lähetä tarjouspyyntö";
  }
  if (state.submitting) {
    submitLabel = "Lähetetään...";
  }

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

  const buildSubmissionData = () => {
    const submission = new FormData();

    submission.append("fromHousingType", from.housingType);
    submission.append("fromSquareMeters", from.squareMeters);
    submission.append("fromFloor", from.floor);
    submission.append("fromElevator", from.elevator);
    submission.append("fromStreet", from.street);
    submission.append("fromCity", from.city);
    submission.append("fromPostalCode", from.postalCode);

    submission.append("toHousingType", to.housingType);
    submission.append("toSquareMeters", to.squareMeters);
    submission.append("toFloor", to.floor);
    submission.append("toElevator", to.elevator);
    submission.append("toStreet", to.street);
    submission.append("toCity", to.city);
    submission.append("toPostalCode", to.postalCode);

    submission.append("movingDate", movingDate);
    submission.append("moveType", moveType);
    submission.append("tavaroidenMaara", tavaroidenMaara);
    submission.append("services", services.join(", "));
    submission.append("notes", notes);
    submission.append("name", name);
    submission.append("email", email);
    submission.append("phone", phone);
    submission.append("referral", referral);

    return submission;
  };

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

        await handleSubmit(buildSubmissionData());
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
          namePrefix="from"
          value={from}
          onChange={setFrom}
        />
      )}

      {step === 1 && (
        <AddressFields
          stepIndex={1}
          legend="Uusi asunto"
          addressLegend="Uusi osoite"
          namePrefix="to"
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
              name="movingDate"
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
              name="moveType"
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
              name="tavaroidenMaara"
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
                    name="services"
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
              name="notes"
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
              name="name"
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
              name="email"
              type="email"
              required
              data-step={3}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nimi@osoite.fi"
            />
            <ValidationError
              prefix="Sähköposti"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className={styles.field}>
            <Label htmlFor="phone">Puhelin*</Label>
            <Input
              id="phone"
              name="phone"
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
              name="referral"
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
        <Button
          type="submit"
          className={styles.nextBtn}
          disabled={state.submitting}
        >
          {submitLabel}
          {!isLast && <ChevronRight className={styles.btnIcon} />}
        </Button>
      </div>

      {formError && <p className={styles.confirm}>{formError}</p>}
    </form>
  );
}

function AddressFields({
  stepIndex,
  legend,
  addressLegend,
  namePrefix,
  value,
  onChange,
}: Readonly<{
  stepIndex: number;
  legend: string;
  addressLegend: string;
  namePrefix: string;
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
          name={`${namePrefix}HousingType`}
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
          name={`${namePrefix}SquareMeters`}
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
            name={`${namePrefix}Floor`}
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
            name={`${namePrefix}Elevator`}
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
          name={`${namePrefix}Street`}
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
            name={`${namePrefix}City`}
            data-step={stepIndex}
            required
            value={value.city}
            onChange={(e) => set("city", e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <Input
            placeholder="Postinumero*"
            name={`${namePrefix}PostalCode`}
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
