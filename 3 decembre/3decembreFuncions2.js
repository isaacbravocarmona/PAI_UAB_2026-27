//19.1.-
const quadrat = (nombre) => nombre ** 2;

console.log(quadrat(4)); 

//19.2.-
const cub = (nombre) => nombre ** 3;

console.log(cub(3));

//19.3.-
const potencia = (base, exponent) => base ** exponent;

console.log(potencia(2, 5)); 

//19.4.-
const millesAMetres = (milles) => milles * 1852;

console.log(millesAMetres(2)); 

// 19.5
const nomNombre = (num) => {
  const noms = [
    "zero",
    "u",
    "dos",
    "tres",
    "quatre",
    "cinc",
    "sis",
    "set",
    "vuit",
    "nou",
    "deu",
  ];
  return noms[num] ?? "Nombre fora de rang";
};

// 19.6
const formatarSegons = (totalSegons) => {
  const hores = Math.floor(totalSegons / 3600);
  const minuts = Math.floor((totalSegons % 3600) / 60);
  const segons = totalSegons % 60;
  return `${hores} hores, ${minuts} minuts i ${segons} segons`;
};

// 19.7
const calcularSalari = (hores, preuHora) => {
  if (hores <= 40) {
    return hores * preuHora;
  }
  const horesExtra = hores - 40;
  return 40 * preuHora + horesExtra * preuHora * 1.5;
};

// 19.8
const esDeTraspas = (any) => {
  return (any % 4 === 0 && any % 100 !== 0) || any % 400 === 0;
};

// 19.9
const aleatoriEntre = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};