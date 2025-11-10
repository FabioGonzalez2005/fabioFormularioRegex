//const username=/^[a-z\d]{5,12}$/i;
//const dni=/^[x]*\d{8}[a-z]$/i

 //regex patterns
const patterns = {
    nombre: /^[a-z\d]{5,12}$/i,
    apellidos: /^[a-zA-Z]{2,20}\s[a-zA-Z]{2,20}$/i,
    dni: /^[x]*\d{8}[a-z]$/i,

    // fecha-nacimiento: ;
    // codigo-postal: ;
    // email: ;
    // telefono-fijo: ;
    // telefono-movil: ;
    // iban: ;
    // tarjeta-credito: ;
    // contrasena: ;
    // repetir-contrasena: ;
};

const inputs = document.querySelectorAll('input');

// attach keyup events to inputs
inputs.forEach((input) => {
    input.addEventListener('keyup', (e) => {
    
    validate(e.target, patterns[e.target.attributes.name.value]);
    
    });
});
// validation function
function validate(field, regex){

    if(regex.test(field.value)){
        field.className = 'valid';
    } else {
        field.className = 'invalid';
    }

}
//https://www.w3schools.com/jsref/jsref_regexp_test.asp