const http = require("http");

const PORT = process.env.PORT || 3000;

const html = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Procesal Civil IA</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: white;
      padding: 40px;
    }
    .card {
      max-width: 900px;
      margin: auto;
      background: rgba(255,255,255,.08);
      padding: 30px;
      border-radius: 24px;
      border: 1px solid rgba(255,255,255,.15);
    }
    h1 { font-size: 44px; margin-bottom: 10px; }
    button {
      padding: 12px 16px;
      border-radius: 12px;
      border: 0;
      cursor: pointer;
      font-weight: bold;
      margin: 6px;
    }
    .box {
      margin-top: 20px;
      background: rgba(0,0,0,.25);
      padding: 20px;
      border-radius: 16px;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚖️ Procesal Civil IA</h1>
    <p>Entrenador básico de examen de grado: juicio sumario, ejecutivo y recursos.</p>

    <button onclick="mostrar('sumario')">Juicio Sumario</button>
    <button onclick="mostrar('ejecutivo')">Juicio Ejecutivo</button>
    <button onclick="mostrar('recursos')">Recursos</button>

    <div id="contenido" class="box">
      Selecciona un módulo.
    </div>
  </div>

  <script>
    const data = {
      sumario: "<h2>Juicio Sumario</h2><p>Procedimiento declarativo, breve y concentrado, regulado en los arts. 680 a 692 CPC.</p><p><b>Flujo:</b> demanda → comparendo → conciliación → prueba → sentencia.</p>",
      ejecutivo: "<h2>Juicio Ejecutivo</h2><p>Procedimiento de apremio destinado al cumplimiento forzado de una obligación contenida en un título ejecutivo.</p><p><b>Claves:</b> título ejecutivo, mandamiento, requerimiento, embargo, excepciones y apremio.</p>",
      recursos: "<h2>Recursos</h2><p>Medios de impugnación para revisar resoluciones judiciales. Incluye reposición, apelación, casación y recurso de hecho.</p>"
    };

    function mostrar(tipo) {
      document.getElementById("contenido").innerHTML = data[tipo];
    }
  </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("App funcionando en puerto " + PORT);
});