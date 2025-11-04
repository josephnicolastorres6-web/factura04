const fs = require('fs');
const ARCHIVO_DATOS = 'messi2015.txt';
fs.writeFile(ARCHIVO_DATOS, "Lionel Andrés Messi Cuccittini - 2015 Stats", (err) => 
    err ? console.error(err) : console.log("archivo guardado")
);