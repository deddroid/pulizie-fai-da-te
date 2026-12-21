# Pulizie fai da te, con le prove

**Pagina online:** https://deddroid.github.io/pulizie-fai-da-te/ · **English:** https://deddroid.github.io/pulizie-fai-da-te/en/

> **Nota.** Questo progetto è stato scritto con l'aiuto dell'intelligenza artificiale (vibe coding). Ricette e fonti
> sono state raccolte con un assistente AI e poi controllate una per una da revisori indipendenti, sempre AI, che
> hanno aperto ogni fonte; possono comunque restare errori. Non dare nulla per scontato: prima di usare una ricetta
> su qualcosa di delicato o di valore, apri la fonte citata e verifica.

Ricette di prodotti per la pulizia della casa da preparare in casa, tenute solo se ci sono prove reali che funzionano:
enti sanitari (ISS, CDC, OMS, EPA, USDA, FDA), studi pubblicati, schede di sicurezza, manuali dei produttori e test
indipendenti (Altroconsumo, Which?). Dove la prova manca, la pagina lo dice.

## Cosa contiene

| Parte | Contenuto |
|---|---|
| Ricette | 33 schede in 8 gruppi: dose, posa, conservazione, costo, preparazione, uso, superfici sì e no, sicurezza, livello di prova, fonti. Gli anticalcari sono una scheda sola: una soluzione madre al 20% e gli usi a spunte con la diluizione giusta per ciascuno |
| Livelli di prova | prove solide, parziali o deboli, spiegati in ogni scheda e in una legenda |
| Scelta rapida | 12 tessere per problema (calcare, grasso, vetri, disinfettare, pavimenti, forno, gioielli, …) |
| Calcolatore | diluizioni di liquidi (candeggina, alcol) e soluzioni di polveri (acido citrico) |
| Superfici | per 16 materiali: cosa usare, con cautela o mai |
| Manutenzione | 15 lavori periodici con frequenza legata alla durezza dell'acqua e data dell'ultima volta |
| Sicurezza | miscele da non fare mai, protezioni, primo soccorso, centri antiveleni italiani |
| Altro | miti smontati, ricette scartate, lista della spesa, costi con prezzi modificabili, etichette per i flaconi |

## Come si usa

Un file per lingua, `index.html` (italiano) e `en/index.html` (inglese), senza dipendenze esterne: funzionano anche
offline. Si aprono dal link sopra, oppure si scarica il file e lo si apre nel browser del telefono o del computer.
Spunte, date della manutenzione, prezzi e tema scelto restano salvati nel browser del dispositivo.
Tema automatico, chiaro o scuro con il selettore in alto. Sul telefono filtri e ricerca stanno in una barra in alto; sul computer in una colonna fissa a sinistra, con l'indice delle sezioni.

## Come si modifica

Le due pagine si generano da `src/`: `style.css` e `app.js` sono comuni, `shell.<lingua>.html` e `data.<lingua>.js` hanno i testi. Dopo una modifica:

```
python3 build.py
```

Non modificare a mano `index.html` ed `en/index.html`: vengono riscritti dalla build.

## Avvertenze

Le indicazioni non sostituiscono l'etichetta dei prodotti né il manuale degli elettrodomestici: dove differiscono,
vale il produttore. I prezzi sono indicativi (dicembre 2026). Fonti controllate a dicembre 2026.

---

## English

**Live page:** https://deddroid.github.io/pulizie-fai-da-te/en/ · **Italiano:** https://deddroid.github.io/pulizie-fai-da-te/

> **Note.** This project was written with the help of artificial intelligence (vibe coding). Recipes and sources were
> gathered with an AI assistant and then checked one by one by independent reviewers, also AI, who opened every
> source; mistakes may still remain. Do not take anything for granted: before using a recipe on something delicate
> or valuable, open the cited source and check.

A phone-first reference of homemade household cleaners, kept only when there is real evidence that they work
(health agencies, published studies, safety data sheets, manufacturer manuals, independent tests). Each recipe has
doses, use, suitable surfaces, safety notes, an evidence level and clickable sources. It also includes a dilution
calculator, a surface guide, a maintenance planner, a safety section, debunked myths, rejected recipes, a shopping
list, editable cost comparisons and printable bottle labels.

Self-contained files, work offline, automatic, light or dark theme. Shops, prices and poison centres refer to Italy.
The advice does not replace product labels or appliance manuals.
