# Betaalmodule Advies — Potman Jenever Website

## Situatieschets

Je verkoopt een limited edition fles jenever aan een relatief kleine, bekende doelgroep
(leden en oud-leden van het dispuut). De netto opbrengst gaat naar het organiseren van
een borrel. Dit betekent:

- Laag tot gemiddeld transactievolume (tientallen tot honderden bestellingen)
- Doelgroep is voornamelijk Nederlands
- iDEAL is veruit de belangrijkste betaalmethode
- Geen doorlopende webshop — eenmalige actie
- Eenvoud is belangrijker dan uitgebreide features

---

## Optie 1: Mollie (Aanbevolen)

**Website:** mollie.com

### Waarom Mollie?
- Nederlands bedrijf, uitstekende iDEAL-ondersteuning
- Geen maandelijkse kosten of abonnement — je betaalt alleen per transactie
- Zeer eenvoudige API en kant-en-klare integraties
- Perfect voor eenmalige of tijdelijke verkoopacties

### Kosten
- iDEAL: €0,29 per transactie
- Creditcard: 1,8% + €0,25 per transactie
- Geen setup-kosten, geen maandelijkse kosten

### Implementatie

1. **Account aanmaken** op mollie.com
2. **API-key ophalen** uit het Mollie Dashboard
3. **Backend opzetten** (minimale Node.js/Python server) die:
   - Bestelling ontvangt van het formulier
   - Mollie Payment aanmaakt via de API
   - Klant redirect naar Mollie checkout (iDEAL)
   - Webhook ontvangt bij succesvolle betaling

#### Voorbeeld (Node.js met Mollie):

```javascript
// server.js (Node.js + Express voorbeeld)
const express = require('express');
const { createMollieClient } = require('@mollie/api-client');

const app = express();
const mollie = createMollieClient({ apiKey: 'test_xxxxxxxxxxxxxxxx' });

app.use(express.json());

app.post('/api/bestelling', async (req, res) => {
    const { naam, email, aantal } = req.body;
    const totaal = (aantal * 39.95).toFixed(2);

    const payment = await mollie.payments.create({
        amount: { currency: 'EUR', value: totaal },
        description: `Potman Jenever - ${aantal}x fles`,
        redirectUrl: 'https://jouwdomein.nl/bedankt',
        webhookUrl: 'https://jouwdomein.nl/api/webhook',
        metadata: { naam, email, aantal }
    });

    res.json({ checkout_url: payment.getCheckoutUrl() });
});

app.post('/api/webhook', async (req, res) => {
    const payment = await mollie.payments.get(req.body.id);
    if (payment.isPaid()) {
        // Bestelling markeren als betaald
        // Bevestigingsmail sturen
        console.log('Betaling ontvangen:', payment.metadata);
    }
    res.status(200).end();
});

app.listen(3000);
```

---

## Optie 2: Tikkie Zakelijk (Laagdrempeligst)

**Website:** tikkie.me

### Waarom Tikkie?
- Iedereen in Nederland kent Tikkie
- Extreem laagdrempelig — geen technische integratie nodig
- Je kunt een betaallink genereren en die per mail sturen na bestelling

### Kosten
- Zakelijk: klein bedrag per transactie (ca. €0,25)
- Geen maandelijkse kosten

### Implementatie
1. Maak een Tikkie Zakelijk account aan
2. Na ontvangst van een bestelling (via het formulier → mail naar jou), maak een Tikkie aan
3. Stuur de Tikkie-link naar de besteller per e-mail
4. Geen backend-integratie nodig

### Nadelen
- Handmatig proces (niet geautomatiseerd)
- Geen directe koppeling met het bestelformulier
- Minder professioneel bij groter volume

### Wanneer kiezen?
Als je minder dan ~30 bestellingen verwacht en het simpel wilt houden.

---

## Optie 3: Stripe

**Website:** stripe.com

### Waarom Stripe?
- Robuust internationaal platform
- Ondersteunt iDEAL + vele andere betaalmethoden
- Uitstekende developer-ervaring

### Kosten
- iDEAL: €0,29 per transactie
- Creditcard: 1,5% + €0,25 per transactie

### Nadelen
- Meer configuratie nodig dan Mollie voor iDEAL
- Account verificatie kan langer duren
- Overkill voor een kleine, eenmalige actie

### Wanneer kiezen?
Als je al een Stripe account hebt of internationale kopers verwacht.

---

## Optie 4: Handmatige overboeking

### Hoe?
- Klant plaatst bestelling via het formulier
- Klant ontvangt een e-mail met betaalinstructies (rekeningnummer + bedrag + referentie)
- Jullie checken handmatig of de betaling is binnengekomen

### Voordelen
- Nul kosten
- Geen technische setup
- Geen betaalprovider nodig

### Nadelen
- Volledig handmatig
- Kans op fouten (verkeerde bedragen, ontbrekende referenties)
- Minder professioneel

### Wanneer kiezen?
Als de doelgroep klein is (< 20 bestellingen) en je de kosten
van een betaalprovider wilt vermijden.

---

## Aanbeveling

| Scenario | Aanbeveling |
|---|---|
| < 20 bestellingen, alles intern | **Tikkie** of **handmatige overboeking** |
| 20-100 bestellingen | **Mollie** |
| 100+ bestellingen of herhaalde acties | **Mollie** of **Stripe** |

**Voor jullie situatie raad ik Mollie aan.** Het biedt de beste balans tussen
gebruiksgemak, kosten en professionaliteit. Er zijn geen maandelijkse kosten,
dus het kost niets als de actie voorbij is. De iDEAL-integratie werkt feilloos
en de setup is binnen een uur geregeld.

Als je het nóg simpeler wilt: begin met Tikkie Zakelijk. Mocht het volume
meevallen, kun je altijd later nog Mollie integreren.

---

## Wettelijke Verplichtingen

Let op de volgende zaken bij online verkoop van alcohol:

1. **Leeftijdsverificatie (18+)** — verplicht bij verkoop van alcohol
2. **Alcoholwet** — informatieplicht over verantwoord drankgebruik
3. **Geen verkoop aan dronken personen** (bij afhaalmoment)
4. **BTW-afdracht** — ook bij "fun" verkoopacties ben je BTW-plichtig als de verkoop
   boven de drempel komt. Overleg met een boekhouder bij twijfel
5. **Retourrecht** — bij online aankoop geldt in principe 14 dagen bedenktijd,
   maar er zijn uitzonderingen voor levensmiddelen/drank

Raadpleeg bij twijfel altijd een juridisch adviseur.
