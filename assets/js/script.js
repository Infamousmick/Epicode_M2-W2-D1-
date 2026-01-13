//ESERCIZI SUGLI IF:

/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function calcolaGreather() {
  let num1 = parseInt(document.getElementById("number1").value);
  let num2 = parseInt(document.getElementById("number2").value);
  let greatherNumber = document.getElementById("greatherNumber");
  greatherNumber.textContent = "Risultato: ";

  if (num1 === num2) {
    newText = document.createTextNode(
      "I 2 numeri sono uguali.\nInserisci 2 numeri differenti."
    );
  } else if (num1 > num2) {
    newText = document.createTextNode("Il numero più grande è num1");
  } else {
    newText = document.createTextNode("Il numero più grande è num2");
  }
  greatherNumber.appendChild(newText);
}

let button = document.getElementById("greatherButton");
button.addEventListener("click", calcolaGreather);

/*
ESERCIZIO 2
  Crea un blocco condizionale if/else per mostrare in console il messaggio corretto in ogni condizione.

  num < 5 - mostra in console "Tiny"
  num < 10 - mostra in console "Small"
  num < 15 - mostra in console "Medium"
  num < 20 - mostra in console "Large"
  num >= 20 - mostra in console "Huge"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function calcolaSize() {
  let num3 = parseInt(document.getElementById("number3").value);
  let sizeResult = document.getElementById("sizeResult");
  sizeResult.textContent = "Risultato: ";

  if (num3 < 5) {
    newText = document.createTextNode(`Il numero è "Tiny"`);
  } else if (num3 < 10 && num3 > 4) {
    newText = document.createTextNode(`Il numero è "Small"`);
  } else if (num3 < 15 && num3 > 9) {
    newText = document.createTextNode(`Il numero è "Medium"`);
  } else if (num3 < 20 && num3 > 14) {
    newText = document.createTextNode(`Il numero è "Large"`);
  } else {
    newText = document.createTextNode(`Il numero è "Huge"`);
  }
  sizeResult.appendChild(newText);
}

let sizeButton = document.getElementById("sizeButton");
sizeButton.addEventListener("click", calcolaSize);

//ESERCIZI SUI CICLI:

/* ESERCIZIO 3
  Mostra i numeri da 0 a 10 (incluso) in ordine ascendente, ma evitando di mostrare i numeri 3 e 8 (suggerimento: ripassa l'uso di "continue").
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function cicleNumbers() {
  const maxCicle = 10;
  let cicleResult = document.getElementById("cicleResult");
  cicleResult.textContent = "Risultato:\n";
  cicleResult.style.whiteSpace = "pre-wrap";
  for (i = 0; i <= maxCicle; i++) {
    if (i === 3 || i === 8) {
      console.log(`Saltato il n°${i}`);
      continue;
    } else {
      newText = document.createTextNode(`Ciclo n°${i}\n`);
      cicleResult.appendChild(newText);
    }
  }
}

let cicleButton = document.getElementById("cicleButton");
cicleButton.addEventListener("click", cicleNumbers);

/* ESERCIZIO 11
  Scrivi un ciclo in JavaScript per iterare da 0 a 15. Per ciascun elemento, il ciclo deve controllare the il valore corrente sia pari o dispari, e mostrare il risultato in console.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function pariControl() {
  let maxCicle = 15;
  let pariResult;
  let paragraphContainer = document.getElementById("paragraphContainer");

  for (i = 0; i <= maxCicle; i++) {
    if (i % 2 == 0) {
      pariResult = document.createElement("p");
      pariResult.style.whiteSpace = "pre-wrap";
      newText = document.createTextNode(`Il n°${i} è pari\n`);
      pariResult.classList.add("paragraphGreen");
    } else {
      pariResult = document.createElement("p");

      pariResult.style.whiteSpace = "pre-wrap";
      newText = document.createTextNode(`Il n°${i} è dispari\n`);
      pariResult.classList.add("paragraphRed");
    }
    paragraphContainer.appendChild(pariResult);
    pariResult.appendChild(newText);
  }
}

let pariButton = document.getElementById("pariButton");
pariButton.addEventListener("click", pariControl);

//ESERCIZI EXTRA NON OBBLIGATORI

/* ESERCIZIO EXTRA 1
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function compareNumber() {
  const COMPARENUMBER = 8;
  let number4 = parseInt(document.getElementById("number4").value);
  let number5 = parseInt(document.getElementById("number5").value);
  let numberAddiction = number4 + number5;
  let compareResult = document.getElementById("compareResult");
  compareResult.textContent = "Risultato: ";

  if (!number4 || !number5) {
    newText = document.createTextNode(`Inserisci entrambi i numeri`);
  } else {
    if (number4 === 8) {
      newText = document.createTextNode(`Il primo numero è uguale a 8`);
    } else if (number5 === 8) {
      newText = document.createTextNode(`Il secondo numero è uguale a 8`);
    } else if (numberAddiction === 8) {
      newText = document.createTextNode(
        `La somma dei numeri ${number4} + ${number5} è uguale a 8`
      );
    } else {
      newText = document.createTextNode(
        `Nessuno dei 2 numeri né la somma di essi è uguale a 8`
      );
    }
  }
  compareResult.appendChild(newText);
}

let compareButton = document.getElementById("compareButton");
compareButton.addEventListener("click", compareNumber);

/* ESERCIZIO EXTRA 2
Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let totalShoppingCart = parseInt(
  document.getElementById("saldoCorrente").textContent
);
let totalShoppingCartElement = document.getElementById("saldoCorrente");
totalShoppingCartElement.style.whiteSpace = "pre-wrap";

function aggiornaCarrello(price) {
  let priceInput = parseInt(document.getElementById(price).textContent);
  totalShoppingCart += priceInput;
  console.log(priceInput);

  totalShoppingCartElement.textContent = totalShoppingCart + "€";
}

function acquista() {
  totalShoppingCartElement.textContent = "";
  if (totalShoppingCart === 0) {
    newText = document.createTextNode(
      `Carrello vuoto! Aggiungi qualche prodotto`
    );
  } else if (totalShoppingCart <= 50) {
    newText = document.createTextNode(
      `Costo spedizione di 10€. Raggiungi 50€ per avere spedizione gratuita.\nIl tuo carrello è a  ${totalShoppingCart}€`
    );
  } else {
    newText = document.createTextNode(
      `Hai raggiunto ${totalShoppingCart}€.\nHai diritto alla spedizione gratuita`
    );
  }
  totalShoppingCartElement.appendChild(newText);
}

function cancella() {
  totalShoppingCart = 0;
  totalShoppingCartElement.textContent = "0€";
}

/* ESERCIZIO EXTRA 3
  Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando, usando l'algoritmo del codice precedente, se le spedizioni siano gratuite oppure no e e calcolando il totale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const SCONTO = 1 - 0.2;
let totalShoppingCartSconto = parseInt(
  document.getElementById("saldoCorrenteSconto").textContent
);
let totalShoppingCartScontoElement = document.getElementById(
  "saldoCorrenteSconto"
);
totalShoppingCartScontoElement.style.whiteSpace = "pre-wrap";

function aggiornaCarrelloSconto(price) {
  let priceInput = parseInt(document.getElementById(price).textContent);
  totalShoppingCartSconto += priceInput;
  prezzoFinaleScontato = (totalShoppingCartSconto * SCONTO).toFixed(1);
  console.log(priceInput);

  totalShoppingCartScontoElement.textContent =
    totalShoppingCartSconto + `€ scontato a ${prezzoFinaleScontato}€`;
}

function acquistaSconto() {
  totalShoppingCartScontoElement.textContent = "";
  if (prezzoFinaleScontato === 0) {
    newText = document.createTextNode(
      `Carrello vuoto! Aggiungi qualche prodotto`
    );
  } else if (prezzoFinaleScontato <= 50) {
    newText = document.createTextNode(
      `Costo spedizione di 10€. Raggiungi 50€ (a prezzo scontato) per avere spedizione gratuita.\nIl tuo carrello è a  ${prezzoFinaleScontato}€ scontato `
    );
  } else {
    newText = document.createTextNode(
      `Hai raggiunto ${prezzoFinaleScontato}€ scontato.\nHai diritto alla spedizione gratuita`
    );
  }
  totalShoppingCartScontoElement.appendChild(newText);
}

function cancellaSconto() {
  totalShoppingCartSconto = 0;
  totalShoppingCartScontoElement.textContent = "0€";
}
/*  ESERCIZIO EXTRA 4
  Usa un operatore ternaio per assegnare ad una variabile chiamata "gender" i valori "male" o "female".
  La scelta deve essere basata sul valore di un'altra variabile booleana chiamata isMale.
  Es. se isMale e' vero, il valore di gender deve essere "male"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function checkGender() {
  let radioElement = document.querySelector(
    'input[name="genere"]:checked'
  ).value;
  let isMale;
  let textOutput;
  let gender;
  let resultGender = document.getElementById("resultGenderContainer");
  resultGender.textContent = "";
  Object.assign(resultGender.style, {
    backgroundColor: "rgba(255, 255, 255, 0.434)",
    padding: "10px",
    borderRadius: "12px",
  });

  if (radioElement === "M") {
    isMale = true;
    textOutput = "Sei maschio. ";
    resultGender.classList.remove("paragraphPink");
    resultGender.classList.add("paragraphSky");
  } else {
    isMale = false;
    textOutput = "Sei femmina. ";
    resultGender.classList.remove("paragraphSky");
    resultGender.classList.add("paragraphPink");
  }

  if (isMale === true) {
    gender = "male";
  } else {
    gender = "female";
  }
  textOutput += `Il tuo sesso è "${gender}"`;
  newText = document.createTextNode(textOutput);
  resultGender.appendChild(newText);
}

/* ESERCIZIO EXTRA 5
  Scrivi un algoritmo che iteri i numeri da 1 a 100, stampandoli in console. Se un valore tuttavia è multiplo di 3 (operatore modulo!), stampa al suo posto la parola "Fizz" e se il numero è multiplo di 5, stampa "Buzz". Se le condizioni si verificano entrambe, stampa "FizzBuzz".
*/
function frizzBuzz() {
  let frizzBuzzResult = document.getElementById("frizzBuzzResult");
  Object.assign(frizzBuzzResult.style, {
    backgroundColor: "rgba(255, 255, 255, 0.434)",
    padding: "10px",
    borderRadius: "12px",
  });
  let newText;
  let textOutput;
  let frizzBuzzParagraph;
  const MAXNUMBER = 100;
  for (i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      frizzBuzzParagraph = document.createElement("p");
      frizzBuzzParagraph.style.whiteSpace = "pre-wrap";
      textOutput = `FrizzBuzz per il n°${i}\n`;
      frizzBuzzParagraph.classList.add("paragraphPink");
    } else if (i % 5 === 0) {
      frizzBuzzParagraph = document.createElement("p");
      frizzBuzzParagraph.style.whiteSpace = "pre-wrap";
      textOutput = `Buzz per il n°${i}\n`;
      frizzBuzzParagraph.classList.add("paragraphSky");
    } else if (i % 3 === 0) {
      frizzBuzzParagraph = document.createElement("p");
      frizzBuzzParagraph.style.whiteSpace = "pre-wrap";
      textOutput = `Frizz per il n°${i}\n`;
      frizzBuzzParagraph.classList.add("paragraphGreen");
    } else {
      frizzBuzzParagraph = document.createElement("p");
      frizzBuzzParagraph.style.whiteSpace = "pre-wrap";
      textOutput = `N°${i}\n`;
    }
    newText = document.createTextNode(textOutput);
    frizzBuzzResult.appendChild(frizzBuzzParagraph);
    frizzBuzzParagraph.appendChild(newText);
  }
}
