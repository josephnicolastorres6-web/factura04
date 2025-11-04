const fs = require('fs');
const archivo datos="maradona82.txt";
fs.writeFile(archivo datos,"Diego Armando Maradona - 1982 Stats",(err) => 
    err ? console.error(err) : console.log("archivo guardado")
);