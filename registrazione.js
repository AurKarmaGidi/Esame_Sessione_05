// Classe per la validazione del form
var FormValidator = /** @class */ (function () {
    function FormValidator() {
    }
    // Metodo per logging degli errori
    FormValidator.prototype.logError = function (message) {
        var timestamp = new Date().toLocaleTimeString();
        console.log("".concat(timestamp, " FormValidator: ").concat(message));
        alert(message);
    };
    // Visualizza Password
    FormValidator.prototype.togglePasswordVisibility = function () {
        var showPasswordToggles = document.querySelectorAll(".show-password-toggle");
        showPasswordToggles.forEach(function (toggle) {
            toggle.addEventListener("click", function () {
                var passwordInput = toggle.previousElementSibling;
                var type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
                passwordInput.setAttribute("type", type);
            });
        });
    };
    // Validazione del Nome
    FormValidator.prototype.isValidName = function (name, fieldName) {
        if (fieldName === void 0) { fieldName = "nome"; }
        if (name.trim() === "") {
            this.logError("Inserisci il tuo ".concat(fieldName, ", per favore"));
            return false;
        }
        // Controllo 2 caratteri
        if (name.trim().length < 2) {
            this.logError("Il ".concat(fieldName, " deve contenere almeno 2 caratteri"));
            return false;
        }
        return true;
    };
    // Validazione della Mail
    FormValidator.prototype.isValidEmail = function (email) {
        if (email.trim() === "") {
            this.logError("Inserisci una mail, per favore");
            return false;
        }
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.logError("Inserisci una mail valida, per favore");
            return false;
        }
        return true;
    };
    // Validazione Telefono
    FormValidator.prototype.isValidTelefono = function (telefono) {
        // Se il telefono è vuoto, è opzionale
        if (telefono.trim() === "") {
            return true;
        }
        var telefonoRegex = /^[0-9+\s\-]{8,20}$/;
        if (!telefonoRegex.test(telefono)) {
            this.logError("Inserisci un numero di telefono valido, per favore");
            return false;
        }
        return true;
    };
    // Validazione Nazione
    FormValidator.prototype.isValidNazione = function (nazione) {
        if (nazione.trim() === "") {
            this.logError("Seleziona o inserisci una nazione, per favore");
            return false;
        }
        return true;
    };
    // Password
    FormValidator.prototype.isValidPassword = function (password) {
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
    };
    // Conferma Password
    FormValidator.prototype.isValidPasswordConfirmation = function (password, confirmPassword) {
        if (password !== confirmPassword) {
            this.logError("Le password non coincidono, per favore");
            return false;
        }
        return true;
    };
    // Termini e condizioni
    FormValidator.prototype.validateCheckbox = function (checkbox) {
        if (!checkbox.checked) {
            this.logError("Devi accettare i termini e le condizioni, per favore");
            return false;
        }
        return true;
    };
    // Validazione CAP
    FormValidator.prototype.isValidCap = function (cap) {
        // Se vuoto, è valido (opzionale)
        if (cap.trim() === "") {
            return true;
        }
        // Verifica che il CAP contenga solo numeri
        var capRegex = /^\d+$/;
        if (!capRegex.test(cap)) {
            this.logError("Il CAP deve contenere solo numeri, per favore");
            return false;
        }
        return true;
    };
    // Validazione Provincia
    FormValidator.prototype.isValidProvincia = function (provincia) {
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
    };
    // Validazione Indirizzo e Città (opzionali)
    FormValidator.prototype.isValidOptionalField = function (field) {
        return true;
    };
    // VALIDAZIONE COMPLETA
    FormValidator.prototype.validate = function (formDatiUtente) {
        console.log("".concat(new Date().toLocaleTimeString(), " FormValidator: Inizio validazione form"));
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
        console.log("".concat(new Date().toLocaleTimeString(), " FormValidator: Tutte le validazioni superate"));
        return true;
    };
    // Se tutto è ok, procede con la registrazione
    FormValidator.prototype.logFormData = function (formDatiUtente) {
        console.log("".concat(new Date().toLocaleTimeString(), " FormValidator: Dati del form inviati:"));
        console.log(formDatiUtente);
        alert("Registrazione avvenuta con successo!");
    };
    return FormValidator;
}());
// Recupero dei dati dal form
function handleSubmit(event) {
    event.preventDefault();
    console.log("".concat(new Date().toLocaleTimeString(), " Form: Submit avviato"));
    var nome = document.getElementById("nome").value;
    var cognome = document.getElementById("cognome").value;
    var email = document.getElementById("email").value;
    var telefono = document.getElementById("telefono").value;
    var nazione = document.getElementById("nazione").value;
    var password = document.getElementById("password").value;
    var password2 = document.getElementById("confermapsw").value;
    var indirizzo = document.getElementById("indirizzo").value;
    var citta = document.getElementById("citta").value;
    var provincia = document.getElementById("provincia").value;
    var cap = document.getElementById("cap").value;
    var checkboxTermini = document.getElementById("invalidCheck");
    var checkboxMarketing = document.getElementById("invalidCheck2");
    // Creazione di un oggetto con i dati del form
    var formDatiUtente = {
        nome: nome,
        cognome: cognome,
        email: email,
        telefono: telefono,
        nazione: nazione,
        password: password,
        password2: password2,
        indirizzo: indirizzo,
        citta: citta,
        provincia: provincia,
        cap: cap,
        terminiAccettati: checkboxTermini.checked,
        marketingConsent: checkboxMarketing.checked
    };
    var validator = new FormValidator();
    // PRIMA valida tutti i campi del form
    if (!validator.validate(formDatiUtente)) {
        console.log("".concat(new Date().toLocaleTimeString(), " Form: Validazione fallita"));
        return; // Se ci sono errori nei campi esce subito
    }
    // Poi controlla il checkbox termini
    if (!validator.validateCheckbox(checkboxTermini)) {
        console.log("".concat(new Date().toLocaleTimeString(), " Form: Checkbox termini non accettati"));
        return;
    }
    // Se tutte le validazioni sono passate allora procede
    console.log("".concat(new Date().toLocaleTimeString(), " Form: Validazione completata con successo"));
    validator.logFormData(formDatiUtente);
}
document.addEventListener("DOMContentLoaded", function () {
    console.log("".concat(new Date().toLocaleTimeString(), " Form: Pagina caricata"));
    var validator = new FormValidator();
    validator.togglePasswordVisibility();
    var form = document.getElementById("registrazioneForm");
    if (form) {
        form.addEventListener("submit", handleSubmit);
        console.log("".concat(new Date().toLocaleTimeString(), " Form: Listener submit aggiunto"));
    }
    else {
        console.error("Form non trovato!");
    }
});
