// Definizione dell'interfaccia per i dati del form
interface FormDatiUtente {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  nazione: string;
  password: string;
  password2: string;
  indirizzo: string;
  citta: string;
  provincia: string;
  cap: string;
  terminiAccettati: boolean;
  marketingConsent: boolean;
}

// Classe per la validazione del form
class FormValidator {
  // Metodo per logging degli errori
  private logError(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`${timestamp} FormValidator: ${message}`);
    alert(message);
  }

  // Visualizza Password
  togglePasswordVisibility() {
    const showPasswordToggles = document.querySelectorAll(".show-password-toggle");

    showPasswordToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const passwordInput = toggle.previousElementSibling as HTMLInputElement;
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
      });
    });
  }

  // Validazione del Nome
  isValidName(name: string, fieldName: string = "nome"): boolean {
    if (name.trim() === "") {
      this.logError(`Inserisci il tuo ${fieldName}, per favore`);
      return false;
    }
    // Controllo 2 caratteri
    if (name.trim().length < 2) {
      this.logError(`Il ${fieldName} deve contenere almeno 2 caratteri`);
      return false;
    }
    return true;
  }

  // Validazione della Mail
  isValidEmail(email: string): boolean {
    if (email.trim() === "") {
      this.logError("Inserisci una mail, per favore");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.logError("Inserisci una mail valida, per favore");
      return false;
    }

    return true;
  }

  // Validazione Telefono
  isValidTelefono(telefono: string): boolean {
    // Se il telefono è vuoto, è opzionale
    if (telefono.trim() === "") {
      return true;
    }
    
    const telefonoRegex = /^[0-9+\s\-]{8,20}$/;
    if (!telefonoRegex.test(telefono)) {
      this.logError("Inserisci un numero di telefono valido, per favore");
      return false;
    }
    return true;
  }

  // Validazione Nazione
  isValidNazione(nazione: string): boolean {
    if (nazione.trim() === "") {
      this.logError("Seleziona o inserisci una nazione, per favore");
      return false;
    }
    return true;
  }

  // Password
  isValidPassword(password: string): boolean {
    // Deve contenere almeno otto caratteri
    if (password.length < 8) {
      this.logError("La password deve contenere almeno 8 caratteri");
      return false;
    }
    // Deve contenere almeno una lettera minuscola
    if (!/[a-z]/.test(password)) {
      this.logError("La password deve contenere almeno una lettera minuscola");
      return false;
    }
    // Deve contenere almeno una lettera maiuscola
    if (!/[A-Z]/.test(password)) {
      this.logError("La password deve contenere almeno una lettera maiuscola");
      return false;
    }
    // Deve contenere almeno un numero
    if (!/\d/.test(password)) {
      this.logError("La password deve contenere almeno un numero");
      return false;
    }
    // Deve contenere almeno un carattere speciale
    if (!/[!@#$%^&*]/.test(password)) {
      this.logError("La password deve contenere almeno un carattere speciale");
      return false;
    }
    return true;
  }

  // Conferma Password
  isValidPasswordConfirmation(password: string, confirmPassword: string): boolean {
    if (password !== confirmPassword) {
      this.logError("Le password non coincidono, per favore");
      return false;
    }
    return true;
  }

  // Termini e condizioni
  validateCheckbox(checkbox: HTMLInputElement): boolean {
    if (!checkbox.checked) {
      this.logError("Devi accettare i termini e le condizioni, per favore");
      return false;
    }
    return true;
  }

  // Validazione CAP
  isValidCap(cap: string): boolean {
    // Se vuoto, è valido (opzionale)
    if (cap.trim() === "") {
      return true;
    }
    
    // Verifica che il CAP contenga solo numeri
    const capRegex = /^\d+$/;
    if (!capRegex.test(cap)) {
      this.logError("Il CAP deve contenere solo numeri, per favore");
      return false;
    }
    return true;
  }

  // Validazione Provincia
  isValidProvincia(provincia: string): boolean {
    // Se vuoto, è valido (campo opzionale)
    if (provincia.trim() === "") {
      return true;
    }
    
    // Verifica che la provincia sia di 2 caratteri
    if (provincia.trim().length !== 2) {
      this.logError("La provincia deve essere di 2 caratteri (es. RM, MI, TO)");
      return false;
    }
    return true;
  }

  // Validazione Indirizzo e Città (opzionali)
  isValidOptionalField(field: string): boolean {
    return true;
  }

  // VALIDAZIONE COMPLETA
  validate(formDatiUtente: FormDatiUtente): boolean {
    console.log(`${new Date().toLocaleTimeString()} FormValidator: Inizio validazione form`);
    
    // Validazione Nome
    if (!this.isValidName(formDatiUtente.nome, "nome")) {
      return false;
    }
    
    // Validazione Cognome
    if (!this.isValidName(formDatiUtente.cognome, "cognome")) {
      return false;
    }
    
    // Validazione Email
    if (!this.isValidEmail(formDatiUtente.email)) {
      return false;
    }
    
    // Validazione Telefono
    if (!this.isValidTelefono(formDatiUtente.telefono)) {
      return false;
    }
    
    // Validazione Nazione
    if (!this.isValidNazione(formDatiUtente.nazione)) {
      return false;
    }
    
    // Validazione Indirizzo (opzionale)
    if (!this.isValidOptionalField(formDatiUtente.indirizzo)) {
      return false;
    }
    
    // Validazione Citta (opzionale)
    if (!this.isValidOptionalField(formDatiUtente.citta)) {
      return false;
    }
    
    // Validazione Provincia (opzionale)
    if (!this.isValidProvincia(formDatiUtente.provincia)) {
      return false;
    }
    
    // Validazione CAP (opzionale)
    if (!this.isValidCap(formDatiUtente.cap)) {
      return false;
    }
    
    // Validazione Password
    if (!this.isValidPassword(formDatiUtente.password)) {
      return false;
    }
    
    // Validazione Conferma Password
    if (!this.isValidPasswordConfirmation(formDatiUtente.password, formDatiUtente.password2)) {
      return false;
    }
    
    console.log(`${new Date().toLocaleTimeString()} FormValidator: Tutte le validazioni superate`);
    return true;
  }

  // Se tutto è ok, procede con la registrazione
  logFormData(formDatiUtente: FormDatiUtente) {
    console.log(`${new Date().toLocaleTimeString()} FormValidator: Dati del form inviati:`);
    console.log(formDatiUtente);
    alert("Registrazione avvenuta con successo!");
  }
}

// Recupero dei dati dal form
function handleSubmit(event: Event) {
  event.preventDefault();
  
  console.log(`${new Date().toLocaleTimeString()} Form: Submit avviato`);

  const nome = (<HTMLInputElement>document.getElementById("nome")).value;
  const cognome = (<HTMLInputElement>document.getElementById("cognome")).value;
  const email = (<HTMLInputElement>document.getElementById("email")).value;
  const telefono = (<HTMLInputElement>document.getElementById("telefono")).value;
  const nazione = (<HTMLInputElement>document.getElementById("nazione")).value;
  const password = (<HTMLInputElement>document.getElementById("password")).value;
  const password2 = (<HTMLInputElement>document.getElementById("confermapsw")).value;
  const indirizzo = (<HTMLInputElement>document.getElementById("indirizzo")).value;
  const citta = (<HTMLInputElement>document.getElementById("citta")).value;
  const provincia = (<HTMLInputElement>document.getElementById("provincia")).value;
  const cap = (<HTMLInputElement>document.getElementById("cap")).value;
  const checkboxTermini = document.getElementById("invalidCheck") as HTMLInputElement;
  const checkboxMarketing = document.getElementById("invalidCheck2") as HTMLInputElement;

  // Creazione di un oggetto con i dati del form
  const formDatiUtente: FormDatiUtente = {
    nome,
    cognome,
    email,
    telefono,
    nazione,
    password,
    password2,
    indirizzo,
    citta,
    provincia,
    cap,
    terminiAccettati: checkboxTermini.checked,
    marketingConsent: checkboxMarketing.checked
  };

  const validator = new FormValidator();

  // PRIMA valida tutti i campi del form
  if (!validator.validate(formDatiUtente)) {
    console.log(`${new Date().toLocaleTimeString()} Form: Validazione fallita`);
    return; // Se ci sono errori nei campi esce subito
  }

  // Poi controlla il checkbox termini
  if (!validator.validateCheckbox(checkboxTermini)) {
    console.log(`${new Date().toLocaleTimeString()} Form: Checkbox termini non accettati`);
    return;
  }

  // Se tutte le validazioni sono passate allora procede
  console.log(`${new Date().toLocaleTimeString()} Form: Validazione completata con successo`);
  validator.logFormData(formDatiUtente);
}

document.addEventListener("DOMContentLoaded", () => {
  console.log(`${new Date().toLocaleTimeString()} Form: Pagina caricata`);
  
  const validator = new FormValidator();
  validator.togglePasswordVisibility();

  const form = document.getElementById("registrazioneForm");
  if (form) {
    form.addEventListener("submit", handleSubmit);
    console.log(`${new Date().toLocaleTimeString()} Form: Listener submit aggiunto`);
  } else {
    console.error("Form non trovato!");
  }
});