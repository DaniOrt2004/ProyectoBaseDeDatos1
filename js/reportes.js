import { supabase } from "./supabaseClient.js";

const tituloReporte = document.getElementById("tituloReporte");
const cabeceraReporte = document.getElementById("cabeceraReporte");
const cuerpoReporte = document.getElementById("cuerpoReporte");

document.getElementById("btnReporteClientes").addEventListener("click", cargarReporteClientes);
document.getElementById("btnReporteHabitaciones").addEventListener("click", cargarReporteHabitaciones);
document.getElementById("btnReporteServicios").addEventListener("click", cargarReporteServicios);

async function cargarReporteClientes() {
  const { data, error } = await supabase
    .from("reporte_reservas_por_cliente")
    .select("*");

  if (error) {
    alert("Error en reporte: " + error.message);
    return;
  }

  tituloReporte.textContent = "Reporte 1: Reservas por Cliente";

  cabeceraReporte.innerHTML = `
    <tr>
      <th>Cliente</th>
      <th>Documento</th>
      <th>Total Reservas</th>
      <th>Total Pagado</th>
    </tr>
  `;

  cuerpoReporte.innerHTML = "";

  data.forEach(item => {
    cuerpoReporte.innerHTML += `
      <tr>
        <td>${item.cliente}</td>
        <td>${item.documento}</td>
        <td>${item.total_reservas}</td>
        <td>${item.total_pagado}</td>
      </tr>
    `;
  });
}

async function cargarReporteHabitaciones() {
  const { data, error } = await supabase
    .from("reporte_ingresos_por_habitacion")
    .select("*");

  if (error) {
    alert("Error en reporte: " + error.message);
    return;
  }

  tituloReporte.textContent = "Reporte 2: Ingresos por Habitación";

  cabeceraReporte.innerHTML = `
    <tr>
      <th>Habitación</th>
      <th>Tipo</th>
      <th>Total Reservas</th>
      <th>Ingresos Totales</th>
    </tr>
  `;

  cuerpoReporte.innerHTML = "";

  data.forEach(item => {
    cuerpoReporte.innerHTML += `
      <tr>
        <td>${item.habitacion}</td>
        <td>${item.tipo_habitacion}</td>
        <td>${item.total_reservas}</td>
        <td>${item.ingresos_totales}</td>
      </tr>
    `;
  });
}

async function cargarReporteServicios() {
  const { data, error } = await supabase
    .from("reporte_servicios_mas_solicitados")
    .select("*");

  if (error) {
    alert("Error en reporte: " + error.message);
    return;
  }

  tituloReporte.textContent = "Reporte 3: Servicios más Solicitados";

  cabeceraReporte.innerHTML = `
    <tr>
      <th>Servicio</th>
      <th>Veces Solicitado</th>
      <th>Cantidad Total</th>
      <th>Ingreso Servicio</th>
    </tr>
  `;

  cuerpoReporte.innerHTML = "";

  data.forEach(item => {
    cuerpoReporte.innerHTML += `
      <tr>
        <td>${item.servicio}</td>
        <td>${item.veces_solicitado}</td>
        <td>${item.cantidad_total}</td>
        <td>${item.ingreso_servicio}</td>
      </tr>
    `;
  });
}