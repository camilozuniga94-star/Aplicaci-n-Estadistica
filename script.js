const datosInput = document.getElementById("datos");
const btnCalcular = document.getElementById("btnCalcular");
const btnEjemplo = document.getElementById("btnEjemplo");
const btnLimpiar = document.getElementById("btnLimpiar");
const mensaje = document.getElementById("mensaje");

const cantidad = document.getElementById("cantidad");
const media = document.getElementById("media");
const mediana = document.getElementById("mediana");
const moda = document.getElementById("moda");
const minimo = document.getElementById("minimo");
const maximo = document.getElementById("maximo");
const rango = document.getElementById("rango");
const varianza = document.getElementById("varianza");
const desviacion = document.getElementById("desviacion");

const interpretacion = document.getElementById("interpretacion");
const grafico = document.getElementById("grafico");
const tablaDatos = document.getElementById("tablaDatos");

btnCalcular.addEventListener("click", analizarDatos);
btnEjemplo.addEventListener("click", cargarEjemplo);
btnLimpiar.addEventListener("click", limpiarAplicacion);

function analizarDatos() {
  const texto = datosInput.value.trim();

  if (texto === "") {
    mostrarMensaje("Debes ingresar datos numéricos para realizar el análisis.", "error");
    return;
  }

  const datos = obtenerDatos(texto);

  if (datos === null) {
    mostrarMensaje("Hay valores no válidos. Usa solamente números separados por comas.", "error");
    return;
  }

  if (datos.length < 2) {
    mostrarMensaje("Debes ingresar por lo menos dos datos numéricos.", "error");
    return;
  }

  const datosOrdenados = ordenarDatos(datos);
  const resultadoMedia = calcularMedia(datos);
  const resultadoMediana = calcularMediana(datosOrdenados);
  const resultadoModa = calcularModa(datos);
  const resultadoMinimo = Math.min(...datos);
  const resultadoMaximo = Math.max(...datos);
  const resultadoRango = resultadoMaximo - resultadoMinimo;
  const resultadoVarianza = calcularVarianza(datos, resultadoMedia);
  const resultadoDesviacion = Math.sqrt(resultadoVarianza);

  cantidad.textContent = datos.length;
  media.textContent = redondear(resultadoMedia);
  mediana.textContent = redondear(resultadoMediana);
  moda.textContent = resultadoModa;
  minimo.textContent = redondear(resultadoMinimo);
  maximo.textContent = redondear(resultadoMaximo);
  rango.textContent = redondear(resultadoRango);
  varianza.textContent = redondear(resultadoVarianza);
  desviacion.textContent = redondear(resultadoDesviacion);

  mostrarInterpretacion(resultadoMedia, resultadoDesviacion);
  crearGrafico(datosOrdenados);
  crearTabla(datosOrdenados, resultadoMedia);

  mostrarMensaje("Análisis realizado correctamente.", "correcto");
}

function obtenerDatos(texto) {
  const partes = texto.split(",");

  let datos = [];

  for (let i = 0; i < partes.length; i++) {
    let valor = partes[i].trim();

    if (valor === "") {
      return null;
    }

    let numero = Number(valor);

    if (isNaN(numero)) {
      return null;
    }

    datos.push(numero);
  }

  return datos;
}

function ordenarDatos(datos) {
  return [...datos].sort(function(a, b) {
    return a - b;
  });
}

function calcularMedia(datos) {
  let suma = 0;

  for (let i = 0; i < datos.length; i++) {
    suma += datos[i];
  }

  return suma / datos.length;
}

function calcularMediana(datosOrdenados) {
  const n = datosOrdenados.length;
  const mitad = Math.floor(n / 2);

  if (n % 2 === 0) {
    return (datosOrdenados[mitad - 1] + datosOrdenados[mitad]) / 2;
  } else {
    return datosOrdenados[mitad];
  }
}

function calcularModa(datos) {
  let frecuencias = {};
  let mayorFrecuencia = 0;

  for (let i = 0; i < datos.length; i++) {
    let dato = datos[i];

    if (frecuencias[dato]) {
      frecuencias[dato]++;
    } else {
      frecuencias[dato] = 1;
    }

    if (frecuencias[dato] > mayorFrecuencia) {
      mayorFrecuencia = frecuencias[dato];
    }
  }

  if (mayorFrecuencia === 1) {
    return "No hay moda";
  }

  let modas = [];

  for (let dato in frecuencias) {
    if (frecuencias[dato] === mayorFrecuencia) {
      modas.push(dato);
    }
  }

  return modas.join(", ");
}

function calcularVarianza(datos, media) {
  let sumaDiferencias = 0;

  for (let i = 0; i < datos.length; i++) {
    sumaDiferencias += Math.pow(datos[i] - media, 2);
  }

  return sumaDiferencias / datos.length;
}

function mostrarInterpretacion(media, desviacion) {
  let texto = "";

  if (media !== 0) {
    let coeficienteVariacion = desviacion / Math.abs(media);

    if (coeficienteVariacion < 0.10) {
      texto = "Los datos presentan baja dispersión. Esto significa que la mayoría de los valores están cerca de la media.";
    } else if (coeficienteVariacion < 0.25) {
      texto = "Los datos presentan una dispersión moderada. Algunos valores se alejan de la media, pero no de forma extrema.";
    } else {
      texto = "Los datos presentan alta dispersión. Esto indica que los valores están bastante separados de la media.";
    }
  } else {
    texto = "La media es igual a cero. Se recomienda analizar la desviación estándar y el rango para estudiar la dispersión de los datos.";
  }

  interpretacion.textContent = texto;
}

function crearGrafico(datosOrdenados) {
  grafico.innerHTML = "";

  const valorMaximo = Math.max(...datosOrdenados);
  const valorMinimo = Math.min(...datosOrdenados);

  for (let i = 0; i < datosOrdenados.length; i++) {
    const valor = datosOrdenados[i];

    let altura;

    if (valorMaximo === valorMinimo) {
      altura = 50;
    } else {
      altura = ((valor - valorMinimo) / (valorMaximo - valorMinimo)) * 180 + 30;
    }

    const barra = document.createElement("div");
    barra.classList.add("barra");
    barra.style.height = altura + "px";
    barra.textContent = redondear(valor);
    barra.title = "Dato: " + valor;

    grafico.appendChild(barra);
  }
}

function crearTabla(datosOrdenados, media) {
  tablaDatos.innerHTML = "";

  for (let i = 0; i < datosOrdenados.length; i++) {
    const fila = document.createElement("tr");

    const columnaNumero = document.createElement("td");
    columnaNumero.textContent = i + 1;

    const columnaDato = document.createElement("td");
    columnaDato.textContent = redondear(datosOrdenados[i]);

    const columnaDesviacion = document.createElement("td");
    columnaDesviacion.textContent = redondear(datosOrdenados[i] - media);

    fila.appendChild(columnaNumero);
    fila.appendChild(columnaDato);
    fila.appendChild(columnaDesviacion);

    tablaDatos.appendChild(fila);
  }
}

function cargarEjemplo() {
  datosInput.value = "3.5, 4.0, 2.8, 5.0, 3.9, 4.2, 3.7, 4.5, 3.3, 4.1";
  mostrarMensaje("Datos de ejemplo cargados. Presiona el botón Analizar datos.", "correcto");
}

function limpiarAplicacion() {
  datosInput.value = "";

  cantidad.textContent = "-";
  media.textContent = "-";
  mediana.textContent = "-";
  moda.textContent = "-";
  minimo.textContent = "-";
  maximo.textContent = "-";
  rango.textContent = "-";
  varianza.textContent = "-";
  desviacion.textContent = "-";

  interpretacion.textContent = "Aquí aparecerá una interpretación general del comportamiento de los datos.";
  grafico.innerHTML = "";

  tablaDatos.innerHTML = `
    <tr>
      <td colspan="3">No hay datos analizados todavía.</td>
    </tr>
  `;

  mostrarMensaje("Aplicación limpiada correctamente.", "correcto");
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje";

  if (tipo === "error") {
    mensaje.classList.add("error");
  } else {
    mensaje.classList.add("correcto");
  }
}

function redondear(numero) {
  return Number(numero).toFixed(2);
}