const nombre=document.querySelector("#nombre");
const boton =document.querySelector("#btnSaludar");
const botonlimpiar =document.querySelector("#btnlimpia")
const resultado =document.querySelector("#resultado");

const saludar = (persona) => {
    return`¡hola, ${persona}! Bienvenido al sistema.`;
};

const procesar =(callback) => {
    callback();
};

const esperar=(persona)=> {
    return new Promise((resolve, reject) =>{

        setTimeout(() => {
            if (persona.trim() !==""){
                resolve(saludar(persona));
            }else {
                reject("por favor, ingrese su nombre.");
            }
        },2000);

    });
};

boton.addEventListener("click", () =>{

    procesar(() => {
        resultado.textContent ="procesando solicitud...";

        esperar(nombre.value)
         .then((mensaje) => {
            resultado.textContent= mensaje;
         })
         .catch((error) => {
            resultado.textContent= error;
         })
         .finally(() => {
            console.log("Proceso Finalizado");
         });
    });
});
 

botonlimpiar.addEventListener("click", () => {
    nombre.value = "";
    resultado.textContent = "Aqui aparecerá el mensaje....";
});










