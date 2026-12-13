/**
 * Países iniciales. SOLO datos estructurales (nombre, moneda, sistema de unidades,
 * regiones). Los datos económicos y climáticos se cargan desde el panel
 * (Admin → Datos por país) con su fuente; mientras falten, la calculadora pide
 * al usuario que los introduzca.
 */
export const SEED_COUNTRIES: { code: string; nameEs: string; nameEn: string; currency: string; units: "metric" | "imperial"; regions?: string[] }[] = [
  {
    code: "ES", nameEs: "España", nameEn: "Spain", currency: "EUR", units: "metric",
    regions: ["Andalucía", "Aragón", "Asturias", "Illes Balears", "Canarias", "Cantabria", "Castilla y León", "Castilla-La Mancha", "Cataluña", "Comunitat Valenciana", "Extremadura", "Galicia", "Comunidad de Madrid", "Región de Murcia", "Navarra", "País Vasco", "La Rioja", "Ceuta", "Melilla"],
  },
  {
    code: "MX", nameEs: "México", nameEn: "Mexico", currency: "MXN", units: "metric",
    regions: ["Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas"],
  },
  { code: "AR", nameEs: "Argentina", nameEn: "Argentina", currency: "ARS", units: "metric" },
  { code: "CO", nameEs: "Colombia", nameEn: "Colombia", currency: "COP", units: "metric" },
  { code: "CL", nameEs: "Chile", nameEn: "Chile", currency: "CLP", units: "metric" },
  { code: "PE", nameEs: "Perú", nameEn: "Peru", currency: "PEN", units: "metric" },
  { code: "UY", nameEs: "Uruguay", nameEn: "Uruguay", currency: "UYU", units: "metric" },
  { code: "EC", nameEs: "Ecuador", nameEn: "Ecuador", currency: "USD", units: "metric" },
  { code: "CR", nameEs: "Costa Rica", nameEn: "Costa Rica", currency: "CRC", units: "metric" },
  { code: "PT", nameEs: "Portugal", nameEn: "Portugal", currency: "EUR", units: "metric" },
  { code: "FR", nameEs: "Francia", nameEn: "France", currency: "EUR", units: "metric" },
  { code: "IT", nameEs: "Italia", nameEn: "Italy", currency: "EUR", units: "metric" },
  { code: "DE", nameEs: "Alemania", nameEn: "Germany", currency: "EUR", units: "metric" },
  {
    code: "US", nameEs: "Estados Unidos", nameEn: "United States", currency: "USD", units: "imperial",
    regions: ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"],
  },
  { code: "CA", nameEs: "Canadá", nameEn: "Canada", currency: "CAD", units: "metric" },
  { code: "GB", nameEs: "Reino Unido", nameEn: "United Kingdom", currency: "GBP", units: "metric", regions: ["England", "Scotland", "Wales", "Northern Ireland"] },
  { code: "IE", nameEs: "Irlanda", nameEn: "Ireland", currency: "EUR", units: "metric" },
  { code: "AU", nameEs: "Australia", nameEn: "Australia", currency: "AUD", units: "metric", regions: ["New South Wales", "Victoria", "Queensland", "Western Australia", "South Australia", "Tasmania", "Australian Capital Territory", "Northern Territory"] },
  { code: "NZ", nameEs: "Nueva Zelanda", nameEn: "New Zealand", currency: "NZD", units: "metric" },
];
