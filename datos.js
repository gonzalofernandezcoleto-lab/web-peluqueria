// ====== EDITA SOLO ESTE ARCHIVO PARA CADA PELUQUERÍA ======
const PELU = {
  nombre: "Peluquería Lúa",
  lema: "Cortes, color y cuidado del cabello en el centro de la ciudad",
  colores: { principal: "#1f3b36", acento: "#d9a66b", fondo: "#f7f3ee" },
  telefono: "600 000 000",
  whatsapp: "34600000000",            // con prefijo, sin + ni espacios
  email: "hola@peluquerialua.es",
  direccion: "Calle Mayor 12",
  ciudad: "Madrid",
  cp: "28013",
  instagram: "https://instagram.com/",
  resenasGoogle: "https://maps.google.com/?q=Peluqueria+Lua+Madrid", // enlace a su ficha de Google
  horario: [
    ["Lunes", "Cerrado"],
    ["Martes – Viernes", "10:00 – 20:00"],
    ["Sábado", "9:00 – 14:00"],
    ["Domingo", "Cerrado"]
  ],
  // horario para Google (formato schema.org)
  horarioGoogle: ["Tu-Fr 10:00-20:00", "Sa 09:00-14:00"],
  sobre: "Somos un salón pequeño y cercano. Escuchamos lo que quieres, te aconsejamos con sinceridad y usamos productos respetuosos con tu pelo.",
  servicios: [
    { cat: "Mujer", items: [["Corte y peinado", "25 €"], ["Lavar y peinar", "15 €"], ["Color raíz", "35 €"], ["Mechas / balayage", "desde 70 €"], ["Tratamiento hidratante", "20 €"]] },
    { cat: "Hombre", items: [["Corte", "14 €"], ["Corte + barba", "20 €"], ["Arreglo de barba", "8 €"]] },
    { cat: "Niños", items: [["Corte (hasta 12 años)", "10 €"]] },
    { cat: "Eventos", items: [["Recogido", "desde 35 €"], ["Peinado de novia (con prueba)", "desde 120 €"]] }
  ],
  equipo: [
    { nombre: "Lucía", rol: "Color y balayage" },
    { nombre: "Marcos", rol: "Corte de hombre y barba" },
    { nombre: "Ana", rol: "Recogidos y novias" }
  ]
};
