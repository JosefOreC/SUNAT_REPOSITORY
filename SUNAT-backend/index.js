// =================== IMPORTACIONES ===================
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";

// =================== CONFIGURACIÓN APP ===================
dotenv.config();
const app = express();

app.use(
  cors({
    origin: [
      "https://gestionsunat.com", // frontend producción
      "http://localhost:3000" // desarrollo local
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);
app.use(express.json());

// =================== CONEXIÓN A MYSQL ===================
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error("❌ Error al conectar a MySQL:", err);
    return;
  }
  console.log("✅ Conectado a MySQL correctamente");
});

// =================== ENDPOINT RAÍZ ===================
app.get("/", (req, res) => {
  res.json({ mensaje: "🚀 API GESTIÓN SUNAT funcionando correctamente" });
});

// ======================================================
// =============== CRUD USUARIOS =========================
// ======================================================

// Listar usuarios
app.get("/api/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Obtener usuario por ID
app.get("/api/usuarios/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM usuarios WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(results[0]);
  });
});

// Crear usuario
app.post("/api/usuarios", (req, res) => {
  const { nombre, correo } = req.body;
  if (!nombre || !correo) {
    return res
      .status(400)
      .json({ error: "Nombre y correo son requeridos" });
  }
  db.query(
    "INSERT INTO usuarios (nombre, correo) VALUES (?, ?)",
    [nombre, correo],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, nombre, correo });
    }
  );
});

// Actualizar usuario
app.put("/api/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, correo } = req.body;
  db.query(
    "UPDATE usuarios SET nombre = ?, correo = ? WHERE id = ?",
    [nombre, correo, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Usuario no encontrado" });
      res.json({ message: "Usuario actualizado correctamente" });
    }
  );
});

// Eliminar usuario
app.delete("/api/usuarios/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM usuarios WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado correctamente" });
  });
});

// ======================================================
// =============== CRUD EXPEDIENTES ======================
// ======================================================

// Listar expedientes con usuario
app.get("/api/expedientes", (req, res) => {
  const sql = `
    SELECT e.id, e.numero, e.descripcion, e.fecha_registro, 
           u.nombre AS usuario 
    FROM expedientes e
    JOIN usuarios u ON e.usuario_id = u.id
    ORDER BY e.fecha_registro DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Obtener expediente por ID
app.get("/api/expedientes/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM expedientes WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ error: "Expediente no encontrado" });
    res.json(results[0]);
  });
});

// Crear expediente
app.post("/api/expedientes", (req, res) => {
  const { numero, descripcion, usuario_id } = req.body;
  if (!numero || !descripcion || !usuario_id) {
    return res.status(400).json({
      error: "Número, descripción y usuario_id son requeridos"
    });
  }
  db.query(
    "INSERT INTO expedientes (numero, descripcion, fecha_registro, usuario_id) VALUES (?, ?, CURDATE(), ?)",
    [numero, descripcion, usuario_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, numero, descripcion, usuario_id });
    }
  );
});

// Actualizar expediente
app.put("/api/expedientes/:id", (req, res) => {
  const { id } = req.params;
  const { numero, descripcion } = req.body;
  db.query(
    "UPDATE expedientes SET numero = ?, descripcion = ? WHERE id = ?",
    [numero, descripcion, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Expediente no encontrado" });
      res.json({ message: "Expediente actualizado correctamente" });
    }
  );
});

// Eliminar expediente
app.delete("/api/expedientes/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM expedientes WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Expediente no encontrado" });
    res.json({ message: "Expediente eliminado correctamente" });
  });
});

// ======================================================
// =============== CRUD NOTIFICACIONES ==================
// ======================================================

app.get("/api/notificaciones", (req, res) => {
  const sql = `
    SELECT n.id, n.mensaje, n.fecha, e.numero AS expediente
    FROM notificaciones n
    JOIN expedientes e ON n.expediente_id = e.id
    ORDER BY n.fecha DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get("/api/notificaciones/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM notificaciones WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ error: "Notificación no encontrada" });
    res.json(results[0]);
  });
});

app.post("/api/notificaciones", (req, res) => {
  const { expediente_id, mensaje } = req.body;
  if (!expediente_id || !mensaje) {
    return res.status(400).json({ error: "Expediente y mensaje son requeridos" });
  }
  db.query(
    "INSERT INTO notificaciones (expediente_id, mensaje, fecha) VALUES (?, ?, NOW())",
    [expediente_id, mensaje],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, expediente_id, mensaje });
    }
  );
});

app.put("/api/notificaciones/:id", (req, res) => {
  const { id } = req.params;
  const { mensaje } = req.body;
  db.query(
    "UPDATE notificaciones SET mensaje = ? WHERE id = ?",
    [mensaje, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Notificación no encontrada" });
      res.json({ message: "Notificación actualizada correctamente" });
    }
  );
});

app.delete("/api/notificaciones/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM notificaciones WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Notificación no encontrada" });
    res.json({ message: "Notificación eliminada correctamente" });
  });
});

// ======================================================
// =============== CRUD CONTRIBUYENTES ==================
// ======================================================
app.get("/api/contribuyentes", (req, res) => {
  db.query("SELECT * FROM contribuyentes", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/api/contribuyentes", (req, res) => {
  const { nombre, ruc, direccion, correo, telefono } = req.body;
  db.query(
    "INSERT INTO contribuyentes (nombre, ruc, direccion, correo, telefono) VALUES (?, ?, ?, ?, ?)",
    [nombre, ruc, direccion, correo, telefono],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, nombre, ruc });
    }
  );
});

// ======================================================
// =============== CRUD DECLARACIONES ===================
// ======================================================
app.get("/api/declaraciones", (req, res) => {
  db.query(
    "SELECT d.*, c.nombre AS contribuyente FROM declaraciones d INNER JOIN contribuyentes c ON d.contribuyente_id = c.id",
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// ======================================================
// =============== CRUD COBRANZA ========================
// ======================================================
app.get("/api/cobranza", (req, res) => {
  db.query(
    "SELECT co.*, c.nombre AS contribuyente FROM cobranza co INNER JOIN contribuyentes c ON co.contribuyente_id = c.id",
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// ======================================================
// =============== CRUD REPORTES ========================
// ======================================================
app.get("/api/reportes", (req, res) => {
  db.query("SELECT * FROM reportes", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// =================== INICIAR SERVIDOR ===================
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en puerto ${PORT}`);
});
