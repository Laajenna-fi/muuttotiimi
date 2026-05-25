"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { CheckCircle2 } from "lucide-react";
import styles from "./QuoteForm.module.css";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className={styles.form}
    >
      <div>
        <h3 className={styles.title}>Pyydä ilmainen tarjous</h3>
        <p className={styles.subtitle}>
          Vastaamme yleensä saman päivän
          aikana.se7yrushjdwioueryghjdnwieurytghbjdnkwruihg
        </p>
      </div>
      <div className={styles.gridTwo}>
        <div className={styles.field}>
          <Label htmlFor="name">Nimi</Label>
          <Input id="name" required placeholder="Etu- ja sukunimi" />
        </div>
        <div className={styles.field}>
          <Label htmlFor="phone">Puhelin</Label>
          <Input id="phone" required type="tel" placeholder="040 123 4567" />
        </div>
      </div>
      <div className={styles.gridTwo}>
        <div className={styles.field}>
          <Label htmlFor="from">Mistä</Label>
          <Input id="from" required placeholder="Lähtöosoite" />
        </div>
        <div className={styles.field}>
          <Label htmlFor="to">Mihin</Label>
          <Input id="to" required placeholder="Kohdeosoite" />
        </div>
      </div>
      {!compact && (
        <div className={styles.field}>
          <Label htmlFor="msg">Lisätiedot</Label>
          <Textarea
            id="msg"
            rows={3}
            placeholder="Asunnon koko, hissi, päivämäärä…"
          />
        </div>
      )}
      <Button type="submit" style={{ width: "100%" }}>
        Lähetä tarjouspyyntö
      </Button>
      {sent && (
        <p className={styles.confirm}>
          <CheckCircle2 className={styles.confirmIcon} /> Kiitos! Olemme pian
          yhteydessä.
        </p>
      )}
    </form>
  );
}
