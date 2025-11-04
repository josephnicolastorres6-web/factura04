
const IVA = 0.21; 
const precioInicial = 10;
const incremento = 5;     
const cantidadProductos = 10;
console.log("==============================================");
console.log("                FACTURA DE VENTA");
console.log("==============================================\n");
console.log(" Producto        Precio sin IVA     Precio + IVA");
console.log("----------------------------------------------");
let total = 0;
for (let i = 1; i <= cantidadProductos; i++) {
  const precio = precioInicial + incremento * (i - 1);
  const precioConIVA = precio * (1 + IVA);
  total += precioConIVA;

  console.log(
    ` Producto_${i.toString().padEnd(2)}      $${precio.toFixed(2).padEnd(10)}     $${precioConIVA.toFixed(2)}`
  );
}
console.log("----------------------------------------------");
console.log(` IVA aplicado: ${(IVA * 100).toFixed(0)}%`);
console.log(` TOTAL A PAGAR (con IVA): $${total.toFixed(2)}`);
console.log("==============================================");
