import { supabase } from "./supabaseClient.js";

const formClientes = document.getElementById("formClientes");
const tablaClientes = document.getElementById("tablaClientes");

async function cargarClientes() {
  const { data, error } = await supabase
    .from("clientes")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    alert("Error al cargar clientes: " + error.message);
    return;
  }

  tablaClientes.innerHTML = "";

  data.forEach(cliente => {
    tablaClientes.innerHTML += `
      <tr>
        <td>${cliente.id}</td>
        <td>${cliente.nombre}</td>
        <td>${cliente.documento}</td>
        <td>${cliente.telefono ?? ""}</td>
        <td>${cliente.correo ?? ""}</td>
      </tr>
    `;
  });
}

formClientes.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoCliente = {
    nombre: document.getElementById("nombreCliente").value,
    documento: document.getElementById("documentoCliente").value,
    telefono: document.getElementById("telefonoCliente").value,
    correo: document.getElementById("correoCliente").value
  };

  const { error } = await supabase
    .from("clientes")
    .insert([nuevoCliente]);

  if (error) {
    alert("Error al guardar cliente: " + error.message);
    return;
  }

  alert("Cliente registrado correctamente");
  formClientes.reset();
  cargarClientes();
});

cargarClientes();