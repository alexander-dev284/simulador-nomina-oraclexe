import express from 'express';
import cors from 'cors';
import oracledb from 'oracledb';

// Configurar oracledb para que devuelva objetos con nombres de columna como claves
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Helper: Extraer configuración de conexión desde los headers de la petición (Basic Auth)
function getDbConfig(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    throw new Error("No autorizado: Faltan las credenciales de base de datos.");
  }
  const credentials = Buffer.from(authHeader.split(' ')[1], 'base64').toString('ascii');
  const [user, password] = credentials.split(':');
  
  return {
    user,
    password,
    connectString: "localhost:1521/xe"
  };
}

// ============================================================================
// ALGORITMO DE CONVERSIÓN DE NÚMEROS A LETRAS EN ESPAÑOL
// ============================================================================
function convert2Digits(val, recortaUno) {
  const d = Math.floor(val / 10);
  const u = val % 10;
  
  if (val < 10) {
    if (val === 1) return recortaUno ? 'UN' : 'UNO';
    return ['', 'UN', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'][val];
  } else if (val >= 10 && val < 20) {
    return ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISEIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'][val - 10];
  } else if (val === 20) {
    return 'VEINTE';
  } else if (val > 20 && val < 30) {
    if (val === 21) return recortaUno ? 'VEINTIUN' : 'VEINTIUNO';
    return 'VEINTI' + ['CERO', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'][u];
  } else {
    const tens = ['', '', '', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'][d];
    if (u > 0) {
      if (u === 1 && recortaUno) return tens + ' Y UN';
      return tens + ' Y ' + ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'][u];
    }
    return tens;
  }
}

function convert3Digits(val, recortaUno) {
  const c = Math.floor(val / 100);
  const remainder = val % 100;
  let result = '';
  
  if (c > 0) {
    if (c === 1) {
      result = remainder === 0 ? 'CIEN' : 'CIENTO';
    } else {
      result = ['', '', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'][c];
    }
  }
  
  if (remainder > 0) {
    result = (result ? result + ' ' : '') + convert2Digits(remainder, recortaUno);
  }
  
  return result;
}

function convertIntToWords(val) {
  if (val === 0) return 'CERO';
  const t = Math.floor(val / 1000);
  const temp = val % 1000;
  let result = '';
  
  if (t > 0) {
    if (t === 1) {
      result = 'MIL';
    } else {
      result = convert3Digits(t, true) + ' MIL';
    }
  }
  
  if (temp > 0) {
    result = (result ? result + ' ' : '') + convert3Digits(temp, true);
  }
  
  return result.trim();
}

function numeroALetras(numero) {
  const entero = Math.floor(numero);
  const centavos = Math.round((numero - entero) * 100);
  
  let letras = '';
  if (entero === 0) {
    letras = 'CERO DÓLARES';
  } else if (entero === 1) {
    letras = 'UN DÓLAR';
  } else {
    letras = convertIntToWords(entero) + ' DÓLARES';
  }
  
  let centavosLetras = '';
  if (centavos === 0) {
    centavosLetras = 'CERO CENTAVOS';
  } else if (centavos === 1) {
    centavosLetras = 'UN CENTAVO';
  } else {
    centavosLetras = convert2Digits(centavos, false) + ' CENTAVOS';
  }
  
  return (letras + ' CON ' + centavosLetras).toUpperCase();
}

// ============================================================================
// ALGORITMO DE CONVERSIÓN DE NÚMEROS A LETRAS EN INGLÉS (i18n)
// ============================================================================
function convert2DigitsEn(val) {
  const ones = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'];
  const teens = ['TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'];
  const tens = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];
  
  if (val < 10) return ones[val];
  if (val >= 10 && val < 20) return teens[val - 10];
  const u = val % 10;
  return tens[Math.floor(val / 10)] + (u > 0 ? '-' + ones[u] : '');
}

function convert3DigitsEn(val) {
  const ones = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'];
  const h = Math.floor(val / 100);
  const remainder = val % 100;
  let res = '';
  if (h > 0) {
    res = ones[h] + ' HUNDRED';
  }
  if (remainder > 0) {
    res = (res ? res + ' ' : '') + convert2DigitsEn(remainder);
  }
  return res;
}

function convertIntToWordsEn(val) {
  if (val === 0) return 'ZERO';
  const t = Math.floor(val / 1000);
  const temp = val % 1000;
  let res = '';
  if (t > 0) {
    res = convert3DigitsEn(t) + ' THOUSAND';
  }
  if (temp > 0) {
    res = (res ? res + ' ' : '') + convert3DigitsEn(temp);
  }
  return res.trim();
}

function numeroALetrasEn(numero) {
  const entero = Math.floor(numero);
  const centavos = Math.round((numero - entero) * 100);
  
  let letras = '';
  if (entero === 0) {
    letras = 'ZERO DOLLARS';
  } else if (entero === 1) {
    letras = 'ONE DOLLAR';
  } else {
    letras = convertIntToWordsEn(entero) + ' DOLLARS';
  }
  
  let centavosLetras = '';
  if (centavos === 0) {
    centavosLetras = 'ZERO CENTS';
  } else if (centavos === 1) {
    centavosLetras = 'ONE CENT';
  } else {
    centavosLetras = convert2DigitsEn(centavos) + ' CENTS';
  }
  
  return (letras + ' AND ' + centavosLetras).toUpperCase();
}

function calcularEdad(fechaNacimientoStr) {
  if (!fechaNacimientoStr) return 0;
  const birthDate = new Date(fechaNacimientoStr);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

// Endpoint: Autenticar credenciales contra la base de datos Oracle
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "El usuario y la contraseña son obligatorios." });
  }

  let connection;
  try {
    // Intentar conectar con las credenciales provistas
    connection = await oracledb.getConnection({
      user: username,
      password: password,
      connectString: "localhost:1521/xe"
    });
    
    // Si conecta con éxito, credenciales válidas
    const token = Buffer.from(`${username}:${password}`).toString('base64');
    res.json({ success: true, user: username, token });
  } catch (err) {
    console.error("Fallo de autenticación:", err.message);
    res.status(401).json({ error: "Credenciales de base de datos inválidas o problemas de conexión.", details: err.message });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

// Endpoint: Obtener todos los registros de la base de datos (con cálculos dinámicos e i18n)
app.get('/api/pagos', async (req, res) => {
  let connection;
  try {
    const lang = req.query.lang || 'es';
    const dbConfig = getDbConfig(req);
    connection = await oracledb.getConnection(dbConfig);
    
    const result = await connection.execute(
      `SELECT 
        cedula, 
        nombre, 
        TO_CHAR(fecha_nacimiento, 'YYYY-MM-DD') as fecha_nacimiento, 
        horas_laboradas, 
        valor_hora, 
        TO_CHAR(fecha_registro, 'DD/MM/YYYY HH24:MI:SS') as fecha_registro
       FROM SYSTEM.historial_pagos 
       ORDER BY fecha_registro DESC`
    );
    
    // Procesar cálculos al vuelo
    const processedRows = result.rows.map(row => {
      const horas = parseFloat(row.HORAS_LABORADAS);
      const valorHora = parseFloat(row.VALOR_HORA);
      
      const sueldoBruto = Math.round(horas * valorHora * 100) / 100;
      const descuentoIess = Math.round(sueldoBruto * 0.0935 * 100) / 100;
      const sueldoNeto = Math.round((sueldoBruto - descuentoIess) * 100) / 100;
      
      const sueldoLetras = lang === 'en' ? numeroALetrasEn(sueldoNeto) : numeroALetras(sueldoNeto);
      const edad = calcularEdad(row.FECHA_NACIMIENTO);

      return {
        CEDULA: row.CEDULA,
        NOMBRE: row.NOMBRE,
        FECHA_NACIMIENTO: row.FECHA_NACIMIENTO,
        EDAD: edad,
        HORAS_LABORADAS: horas,
        VALOR_HORA: valorHora,
        SUELDO_BRUTO: sueldoBruto,
        DESCUENTO_IESS: descuentoIess,
        SUELDO_NETO: sueldoNeto,
        SUELDO_LETRAS: sueldoLetras,
        FECHA_REGISTRO: row.FECHA_REGISTRO
      };
    });

    res.json(processedRows);
  } catch (err) {
    console.error("Error al obtener registros:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

// Endpoint: Registrar una nueva boleta de pago (solo guardando datos crudos/de entrada)
app.post('/api/pagos', async (req, res) => {
  const {
    cedula,
    nombre,
    fechaNacimiento,
    horas,
    valorHora
  } = req.body;

  let connection;
  try {
    const dbConfig = getDbConfig(req);
    connection = await oracledb.getConnection(dbConfig);
    
    // Ejecutar el cálculo y registro mediante un bloque anónimo PL/SQL
    const result = await connection.execute(
      `DECLARE
          v_cedula           VARCHAR2(10)  := :cedula;
          v_nombre           VARCHAR2(100) := :nombre;
          v_fecha_nacimiento DATE          := TO_DATE(:fechaNacimiento, 'YYYY-MM-DD');
          v_horas_laboradas  NUMBER        := :horas;
          v_valor_hora       NUMBER        := :valorHora;
          v_edad             NUMBER;
          v_sueldo_bruto     NUMBER(10,2);
          v_descuento_iess   NUMBER(10,2);
          v_sueldo_neto      NUMBER(10,2);
      BEGIN
          -- 1. Calcular edad
          v_edad := TRUNC(MONTHS_BETWEEN(SYSDATE, v_fecha_nacimiento) / 12);
          
          -- 2. Validar regla de negocio (Menores de edad)
          IF v_edad < 18 THEN
              :errorOut := 'ERROR: El trabajador es menor de edad (' || v_edad || ' años). No cumple con la edad mínima legal para laborar.';
              :sueldoBruto := 0;
              :descuentoIess := 0;
              :sueldoNeto := 0;
              :edadOut := v_edad;
              RETURN;
          END IF;

          -- 3. Calcular nómina
          v_sueldo_bruto   := ROUND(v_horas_laboradas * v_valor_hora, 2);
          v_descuento_iess := ROUND(v_sueldo_bruto * 0.0935, 2);
          v_sueldo_neto    := v_sueldo_bruto - v_descuento_iess;

          -- 4. Persistir datos crudos
          INSERT INTO SYSTEM.historial_pagos (
              cedula, nombre, fecha_nacimiento, horas_laboradas, valor_hora
          ) VALUES (
              v_cedula, v_nombre, v_fecha_nacimiento, v_horas_laboradas, v_valor_hora
          );

          :errorOut := NULL;
          :sueldoBruto := v_sueldo_bruto;
          :descuentoIess := v_descuento_iess;
          :sueldoNeto := v_sueldo_neto;
          :edadOut := v_edad;
      END;`,
      {
        cedula,
        nombre,
        fechaNacimiento,
        horas: parseFloat(horas),
        valorHora: parseFloat(valorHora),
        errorOut: { type: oracledb.STRING, dir: oracledb.BIND_OUT, maxSize: 250 },
        sueldoBruto: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        descuentoIess: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        sueldoNeto: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        edadOut: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      },
      { autoCommit: true }
    );

    if (result.outBinds.errorOut) {
      return res.status(400).json({ error: result.outBinds.errorOut });
    }

    res.status(201).json({ 
      success: true, 
      sueldoBruto: result.outBinds.sueldoBruto,
      descuentoIess: result.outBinds.descuentoIess,
      sueldoNeto: result.outBinds.sueldoNeto,
      edad: result.outBinds.edadOut
    });
  } catch (err) {
    console.error("Error al guardar registro:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

// Endpoint: Eliminar registro específico de un trabajador por su cédula y fecha de registro
app.delete('/api/pagos/:cedula/:fechaRegistro', async (req, res) => {
  const { cedula, fechaRegistro } = req.params;
  let connection;
  try {
    const dbConfig = getDbConfig(req);
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(
      `DELETE FROM SYSTEM.historial_pagos 
       WHERE cedula = :cedula 
         AND TO_CHAR(fecha_registro, 'DD/MM/YYYY HH24:MI:SS') = :fechaRegistro`,
      { cedula, fechaRegistro },
      { autoCommit: true }
    );
    res.json({ success: true, rowsAffected: result.rowsAffected });
  } catch (err) {
    console.error("Error al eliminar registro:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

// Endpoint: Vaciar el historial de la base de datos
app.post('/api/pagos/clear', async (req, res) => {
  let connection;
  try {
    const dbConfig = getDbConfig(req);
    connection = await oracledb.getConnection(dbConfig);
    await connection.execute(`TRUNCATE TABLE SYSTEM.historial_pagos`);
    res.json({ success: true });
  } catch (err) {
    console.error("Error al vaciar historial:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

app.listen(port, () => {
  console.log(`Backend API de nómina escuchando en http://localhost:${port}`);
});
