const fs =requiere ('fs');
const ARCHIVO_DATOS ='ronaldo2002.txt';
fs.readfile (ARCHIVO_DATOS,'utf8',(err,data) => {
    if (err) {
        console.error (err);
        return;
    }
    const nuevocontenido =data + new date ().toISOString();