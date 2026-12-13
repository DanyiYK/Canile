# Canile

Un'app per chi vuole adottare un cane: sfoglia i cani dei rifugi, ne aggiunge di nuovi e segna i suoi preferiti.

Le regole comuni (consegna, revisione del compagno, uso dell'AI) sono nel testo del compito su Classroom.

## I dati

Scaricate `canile.json`, rinominatelo `db.json` e mettetelo nel progetto. Ha due collezioni.

**`dogs`**, i cani (12):

| Campo | Cosa vuol dire |
| ----- | -------------- |
| `name` | il nome |
| `breed` | la razza |
| `ageYears` | quanti anni ha |
| `size` | la taglia: `piccola`, `media` o `grande` |
| `vaccinated` | se è vaccinato |
| `shelterId` | l'id del rifugio dove sta |

**`shelters`**, i rifugi (3): ognuno ha un `name` e la `city` dove si trova.

## La scelta: i preferiti

Dalla lista si segna un cane come preferito e lo si toglie. Nella lista si vede quali cani sono già tra i preferiti.
Nell'intestazione, su tutte le pagine, quanti sono. Passando da una pagina all'altra i preferiti restano com'erano.

## Base: per presentarlo

- i cani si creano, si vedono, si modificano e si eliminano, sempre sul server
- almeno tre pagine: la lista, l'aggiunta, il dettaglio con la modifica; un'intestazione su tutte; una pagina per un
  indirizzo che non esiste e per un cane che non esiste
- un solo form per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato: almeno nome o razza vuoti,
  un'età negativa
- mentre i dati arrivano o partono si vede, e un bottone non si può premere due volte
- i preferiti, come descritti sopra
- niente `any`, e `npm run build` senza errori

## Medio

- una ricerca per nome che finisce nell'indirizzo: copiando il link si riapre la stessa lista
- caricamento, errore e lista in un solo stato; con json-server spento, un messaggio e «Riprova»
- se un salvataggio o un'eliminazione non va a buon fine, un messaggio lo dice e la lista resta com'era
- il rifugio si sceglie nel form da una tendina, e si vede nella lista e nel dettaglio, con la sua città
- i preferiti restano giusti: se modificate un cane che c'è dentro, si vede com'è adesso; se lo eliminate, esce dai
  preferiti e dal conto

## Pro

- ordinamento per nome e per età, e pagine da 10 cani, chieste al server
- un filtro per rifugio, anche questo nell'indirizzo
- i preferiti restano anche ricaricando la pagina
- eliminare è immediato, e se il server risponde con un errore il cane torna al suo posto
- tema chiaro e scuro
- un'idea vostra che non abbiamo visto in classe: ditemela prima di iniziarla. Per esempio, confrontare due preferiti
  affiancati

## La presentazione

Lunedì 14 dicembre, 8 minuti:

1. il tema, in una frase
2. l'app dal vivo: create, modificate ed eliminate un cane; segnate tre preferiti e cambiate pagina; modificate il
   nome di uno di questi, poi eliminatene uno; alla fine spegnete json-server
3. un bug che vi ha trovato il compagno, e come l'avete corretto
4. un pezzo di codice di cui siete contenti e uno che rifareste diverso
5. le mie domande sul codice
