export function ejecutar(texto) {
  if (texto.startsWith("suma ")) {
    const nums = texto.replace("suma ", "").split("+").map(Number);
    return nums.reduce((a,b)=>a+b,0).toString();
  }
}
