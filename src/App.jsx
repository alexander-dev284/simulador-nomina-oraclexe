import { useState, useEffect } from 'react';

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

// ============================================================================
// DICCIONARIOS DE TRADUCCIÓN (i18n)
// ============================================================================
const translations = {
  es: {
    title: "Simulador de Nómina",
    subtitle: "Cálculo de Sueldo y Aportación al Seguro Social",
    registerWorker: "Registro del Trabajador",
    loadExample: "Cargar Datos de Ejemplo",
    cedula: "Cédula de Identidad",
    fullName: "Nombre Completo",
    birthDate: "Fecha de Nacimiento",
    hoursWorked: "Horas Laboradas",
    hourlyValue: "Valor por Hora ($)",
    cleanBtn: "Limpiar",
    calcBtn: "Calcular Sueldo",
    tabReceipt: "Boleta de Pago",
    tabHistory: "Historial Log",
    placeholderSlip: "Complete los datos del trabajador en el formulario y presione Calcular Sueldo para ver los resultados.",
    errorMinAge: "ERROR: El trabajador es menor de edad. No puede registrarse el pago porque no cumple con la edad mínima para trabajar.",
    errorMinAgeDetail: "Edad detectada: {edad} años. La legislación laboral no permite registrar pagos a menores de 18 años.",
    receiptTitle: "REPORTE DE PAGO DEL TRABAJADOR",
    labelCedula: "Cédula:",
    labelName: "Nombre:",
    labelBirthDate: "Fecha de nacimiento:",
    labelAge: "Edad:",
    labelHours: "Horas laboradas:",
    labelHourlyValue: "Valor por hora:",
    labelGrossSalary: "Sueldo bruto:",
    labelIess: "Descuento seguro social (IESS 9.35%):",
    labelNetSalary: "Sueldo neto a recibir:",
    labelWords: "Sueldo en letras",
    printReceipt: "Imprimir Recibo",
    downloadTxt: "Descargar TXT",
    emptyHistory: "No hay registros calculados en el historial de esta sesión.",
    labelNet: "Neto",
    labelMinAgeShort: "MENOR DE EDAD",
    btnLoad: "Cargar datos",
    btnDelete: "Eliminar",
    btnClearHistory: "Limpiar Historial",
    toastFields: "Por favor complete todos los campos.",
    toastZero: "Las horas y el valor por hora deben ser mayores a cero.",
    toastSaved: "¡Calculado y guardado en base de datos Oracle!",
    toastDbError: "Calculado, pero falló el registro en base de datos.",
    toastApiError: "Calculado, pero la API de base de datos no está activa.",
    toastLoaded: "Registro cargado de la base de datos.",
    toastDeleted: "Registro eliminado de la base de datos.",
    toastCleared: "Base de datos vaciada.",
    toastCopied: "¡Código PL/SQL copiado al portapapeles!",
    toastDownloaded: "Recibo descargado.",
    confirmClear: "¿Seguro que desea vaciar todo el historial de la base de datos?",
    yearsOld: "años",
    showingRecords: "Mostrando {start} - {end} de {total}",
    langSelect: "Idioma",
    loginTitle: "Acceso Base de Datos Oracle",
    loginSubtitle: "Ingrese sus credenciales de base de datos para iniciar sesión",
    dbUser: "Usuario de Base de Datos",
    dbPassword: "Contraseña",
    loginBtn: "Iniciar Sesión",
    logoutBtn: "Cerrar Sesión",
    authFailed: "Credenciales inválidas o error de conexión con la base de datos."
  },
  en: {
    title: "Payroll Simulator",
    subtitle: "Salary Calculation & Social Security Contribution",
    registerWorker: "Worker Registration",
    loadExample: "Load Example Data",
    cedula: "Identity Card / ID",
    fullName: "Full Name",
    birthDate: "Date of Birth",
    hoursWorked: "Hours Worked",
    hourlyValue: "Hourly Value ($)",
    cleanBtn: "Clear",
    calcBtn: "Calculate Salary",
    tabReceipt: "Payment Slip",
    tabHistory: "History Log",
    placeholderSlip: "Complete the worker's data in the form and press Calculate Salary to view the results.",
    errorMinAge: "ERROR: The worker is a minor. The payment cannot be registered because they do not meet the minimum working age.",
    errorMinAgeDetail: "Detected age: {edad} years. Labor law does not allow registering payments for minors under 18.",
    receiptTitle: "WORKER PAYMENT REPORT",
    labelCedula: "ID Card:",
    labelName: "Name:",
    labelBirthDate: "Date of birth:",
    labelAge: "Age:",
    labelHours: "Hours worked:",
    labelHourlyValue: "Hourly value:",
    labelGrossSalary: "Gross salary:",
    labelIess: "Social security deduction (IESS 9.35%):",
    labelNetSalary: "Net salary to receive:",
    labelWords: "Salary in words",
    printReceipt: "Print Receipt",
    downloadTxt: "Download TXT",
    emptyHistory: "No records calculated in the history of this session.",
    labelNet: "Net",
    labelMinAgeShort: "UNDERAGE",
    btnLoad: "Load data",
    btnDelete: "Delete",
    btnClearHistory: "Clear History",
    toastFields: "Please fill in all fields.",
    toastZero: "Hours and hourly value must be greater than zero.",
    toastSaved: "Calculated and saved to Oracle database!",
    toastDbError: "Calculated, but failed to save in database.",
    toastApiError: "Calculated, but database API is not active.",
    toastLoaded: "Record loaded from database.",
    toastDeleted: "Record deleted from database.",
    toastCleared: "Database history cleared.",
    toastCopied: "PL/SQL code copied to clipboard!",
    toastDownloaded: "Receipt downloaded.",
    confirmClear: "Are you sure you want to clear all history from the database?",
    yearsOld: "years old",
    showingRecords: "Showing {start} - {end} of {total}",
    langSelect: "Language",
    loginTitle: "Oracle Database Access",
    loginSubtitle: "Enter your database credentials to log in",
    dbUser: "Database Username",
    dbPassword: "Password",
    loginBtn: "Log In",
    logoutBtn: "Log Out",
    authFailed: "Invalid credentials or error connecting to the database."
  }
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
function App() {
  // Estado de idioma y sesión
  const [locale, setLocale] = useState('es');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dbToken, setDbToken] = useState('');
  const [dbUser, setDbUser] = useState('');

  // Estados de login formulario
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Helper de traducción
  const t = (key, params = {}) => {
    let text = translations[locale][key] || key;
    Object.keys(params).forEach(p => {
      text = text.replace(`{${p}}`, params[p]);
    });
    return text;
  };

  // Cargar credenciales guardadas al iniciar
  useEffect(() => {
    const savedToken = localStorage.getItem('oracle_db_token');
    const savedUser = localStorage.getItem('oracle_db_user');
    if (savedToken && savedUser) {
      setDbToken(savedToken);
      setDbUser(savedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // Estados del formulario de cálculo
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [horas, setHoras] = useState('');
  const [valorHora, setValorHora] = useState('');
  
  // Estados del cálculo
  const [resultado, setResultado] = useState(null);
  const [activeTab, setActiveTab] = useState('recibo'); // 'recibo' | 'historial'
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrar historial por cédula o nombre
  const filteredHistory = history.filter(item => 
    item.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.cedula.includes(searchQuery)
  );

  // Clampar página si excede el tamaño según el historial filtrado
  useEffect(() => {
    const maxPage = Math.ceil(filteredHistory.length / 50) || 1;
    if (currentPage > maxPage) {
      setCurrentPage(maxPage);
    }
  }, [filteredHistory.length, currentPage]);

  // Cargar historial desde la base de datos de Oracle (pasando el idioma y token de seguridad)
  const fetchDatabaseHistory = async () => {
    if (!isLoggedIn || !dbToken) return;
    try {
      const res = await fetch(`http://localhost:3001/api/pagos?lang=${locale}`, {
        headers: {
          'Authorization': `Basic ${dbToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        const formatted = data.map(item => ({
          id: item.CEDULA + '_' + item.FECHA_REGISTRO,
          date: item.FECHA_REGISTRO,
          nombre: item.NOMBRE,
          cedula: item.CEDULA,
          fechaNacimiento: item.FECHA_NACIMIENTO,
          isValid: true,
          sueldoNeto: item.SUELDO_NETO,
          edad: item.EDAD,
          horas: item.HORAS_LABORADAS,
          valorHora: item.VALOR_HORA,
          sueldoBruto: item.SUELDO_BRUTO,
          descuentoIess: item.DESCUENTO_IESS,
          sueldoLetras: item.SUELDO_LETRAS
        }));
        setHistory(formatted);
      }
    } catch (err) {
      console.error("Error al obtener registros de base de datos:", err);
    }
  };

  // Recargar historial al cambiar de idioma o al iniciar sesión
  useEffect(() => {
    if (isLoggedIn) {
      fetchDatabaseHistory();
    }
  }, [locale, isLoggedIn, dbToken]);

  // Mostrar Toast
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Cargar plantilla de ejemplo
  const loadTemplate = () => {
    setCedula('1004567890');
    setNombre('Juan Carlos Pérez');
    setFechaNacimiento('1998-04-15');
    setHoras('160');
    setValorHora('4.50');
    setResultado(null);
  };

  // Calcular edad
  const calcularEdad = (dobString) => {
    if (!dobString) return 0;
    const birthDate = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Manejar el submit del login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass })
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('oracle_db_token', data.token);
        localStorage.setItem('oracle_db_user', data.user);
        setDbToken(data.token);
        setDbUser(data.user);
        setIsLoggedIn(true);
        showToast(locale === 'es' ? "¡Sesión iniciada con éxito!" : "Logged in successfully!");
      } else {
        setLoginError(data.details || t('authFailed'));
      }
    } catch (err) {
      console.error(err);
      setLoginError(locale === 'es' ? "Error al conectar con el servidor." : "Error connecting to server.");
    }
  };

  // Manejar el logout
  const handleLogout = () => {
    localStorage.removeItem('oracle_db_token');
    localStorage.removeItem('oracle_db_user');
    setDbToken('');
    setDbUser('');
    setIsLoggedIn(false);
    setLoginUser('');
    setLoginPass('');
    setResultado(null);
  };

  // Manejar el submit del formulario de cálculo
  const handleCalculate = async (e) => {
    e.preventDefault();
    
    if (!cedula || !nombre || !fechaNacimiento || !horas || !valorHora) {
      showToast(t('toastFields'));
      return;
    }

    const edad = calcularEdad(fechaNacimiento);
    
    if (edad < 18) {
      const errorMsg = t('errorMinAge');
      const res = {
        isValid: false,
        error: errorMsg,
        cedula,
        nombre,
        fechaNacimiento,
        edad
      };
      setResultado(res);
      setActiveTab('recibo');
      showToast(locale === 'es' ? "Validación fallida: Menor de edad." : "Validation failed: Underage.");
      return;
    }

    const numHoras = parseFloat(horas);
    const numValorHora = parseFloat(valorHora);

    if (numHoras <= 0 || numValorHora <= 0) {
      showToast(t('toastZero'));
      return;
    }

    const sueldoBruto = Math.round(numHoras * numValorHora * 100) / 100;
    const descuentoIess = Math.round(sueldoBruto * 0.0935 * 100) / 100;
    const sueldoNeto = Math.round((sueldoBruto - descuentoIess) * 100) / 100;
    
    const sueldoLetras = locale === 'en' ? numeroALetrasEn(sueldoNeto) : numeroALetras(sueldoNeto);

    const res = {
      isValid: true,
      cedula,
      nombre,
      fechaNacimiento,
      horas: numHoras,
      valorHora: numValorHora,
      edad,
      sueldoBruto,
      descuentoIess,
      sueldoNeto,
      sueldoLetras
    };
    setResultado(res);

    // Guardar en la base de datos de Oracle
    try {
      const dbRes = await fetch('http://localhost:3001/api/pagos', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Basic ${dbToken}`
        },
        body: JSON.stringify({
          cedula,
          nombre,
          fechaNacimiento,
          horas: numHoras,
          valorHora: numValorHora
        })
      });
      
      if (dbRes.ok) {
        showToast(t('toastSaved'));
        fetchDatabaseHistory();
      } else {
        showToast(t('toastDbError'));
      }
    } catch (err) {
      console.error("Error al conectar con la API:", err);
      showToast(t('toastApiError'));
    }
    
    setActiveTab('recibo');
  };

  // Limpiar formulario
  const handleReset = () => {
    setCedula('');
    setNombre('');
    setFechaNacimiento('');
    setHoras('');
    setValorHora('');
    setResultado(null);
  };

  // Cargar registro desde el historial de la base de datos
  const loadHistoryItem = (item) => {
    setCedula(item.cedula);
    setNombre(item.nombre);
    setFechaNacimiento(item.fechaNacimiento);
    setHoras(String(item.horas));
    setValorHora(String(item.valorHora));
    
    setResultado({
      isValid: true,
      cedula: item.cedula,
      nombre: item.nombre,
      fechaNacimiento: item.fechaNacimiento,
      horas: item.horas,
      valorHora: item.valorHora,
      edad: item.edad,
      sueldoBruto: item.sueldoBruto,
      descuentoIess: item.descuentoIess,
      sueldoNeto: item.sueldoNeto,
      sueldoLetras: item.sueldoLetras
    });
    
    setActiveTab('recibo');
    showToast(t('toastLoaded'));
  };

  // Eliminar registro específico de la base de datos
  const deleteHistoryItem = async (cedula, date, e) => {
    e.stopPropagation();
    try {
      const res = await fetch(`http://localhost:3001/api/pagos/${cedula}/${encodeURIComponent(date)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Basic ${dbToken}`
        }
      });
      if (res.ok) {
        showToast(t('toastDeleted'));
        fetchDatabaseHistory();
        if (resultado && resultado.cedula === cedula) {
          setResultado(null);
        }
      }
    } catch (err) {
      console.error("Error al eliminar registro:", err);
      showToast(locale === 'es' ? "Error al conectar con la base de datos." : "Error connecting to the database.");
    }
  };

  // Limpiar todo el historial de la base de datos
  const clearHistory = async () => {
    if (window.confirm(t('confirmClear'))) {
      try {
        const res = await fetch('http://localhost:3001/api/pagos/clear', {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${dbToken}`
          }
        });
        if (res.ok) {
          showToast(t('toastCleared'));
          setHistory([]);
          setResultado(null);
        }
      } catch (err) {
        console.error("Error al vaciar base de datos:", err);
        showToast(locale === 'es' ? "Error al conectar con la base de datos." : "Error connecting to the database.");
      }
    }
  };

  // Descargar recibo como archivo de texto
  const handleDownloadReceipt = () => {
    if (!resultado) return;
    
    let textContent = "";
    if (resultado.isValid) {
      textContent = `${t('receiptTitle')}
----------------------------------------
${t('labelCedula')} ${resultado.cedula}
${t('labelName')} ${resultado.nombre}
${t('labelBirthDate')} ${new Date(resultado.fechaNacimiento + 'T00:00:00').toLocaleDateString(locale === 'es' ? 'es-EC' : 'en-US')}
${t('labelAge')} ${resultado.edad} ${t('yearsOld')}
${t('labelHours')} ${resultado.horas}
${t('labelHourlyValue')} $${resultado.valorHora.toFixed(2)}
----------------------------------------
${t('labelGrossSalary')} $${resultado.sueldoBruto.toFixed(2)}
${t('labelIess')} $${resultado.descuentoIess.toFixed(2)}
${t('labelNetSalary')} $${resultado.sueldoNeto.toFixed(2)}
${t('labelWords')}: ${locale === 'en' ? numeroALetrasEn(resultado.sueldoNeto) : numeroALetras(resultado.sueldoNeto)}
----------------------------------------`;
    } else {
      textContent = `${t('errorMinAge')}`;
    }

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Recibo_Pago_${resultado.nombre.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(t('toastDownloaded'));
  };

  // RENDER: PÁGINA DE LOGIN (Si no ha iniciado sesión)
  if (!isLoggedIn) {
    return (
      <div className="login-wrapper">
        <header className="app-header" style={{ border: 'none', marginBottom: '0' }}>
          <div className="brand">
            <div className="brand-text">
              <h1>{t('title')}</h1>
              <p>{t('subtitle')}</p>
            </div>
          </div>
          <div className="lang-selector">
            <span className="lang-label">{t('langSelect')}:</span>
            <button 
              type="button" 
              className={`btn-lang ${locale === 'es' ? 'btn-lang-active' : ''}`}
              onClick={() => setLocale('es')}
            >
              ES
            </button>
            <button 
              type="button" 
              className={`btn-lang ${locale === 'en' ? 'btn-lang-active' : ''}`}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>
        </header>

        <div className="login-card-container">
          <div className="glass-card login-card">
            <div className="db-avatar">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
                <path d="M3 12A9 3 0 0 0 21 12"></path>
              </svg>
            </div>
            
            <h2 className="login-title">{t('loginTitle')}</h2>
            <p className="login-subtitle">{t('loginSubtitle')}</p>

            {loginError && (
              <div className="login-error-banner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="loginUser">{t('dbUser')}</label>
                <input 
                  type="text" 
                  id="loginUser" 
                  className="form-control"
                  placeholder="Ej. system" 
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="loginPass">{t('dbPassword')}</label>
                <input 
                  type="password" 
                  id="loginPass" 
                  className="form-control"
                  placeholder="••••••••" 
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-submit" style={{ marginTop: '24px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                  <polyline points="10 17 15 12 10 7"></polyline>
                  <line x1="15" y1="12" x2="3" y2="12"></line>
                </svg>
                {t('loginBtn')}
              </button>
            </form>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="toast">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            {toast}
          </div>
        )}
      </div>
    );
  }

  // RENDER: PÁGINA PRINCIPAL (DASHBOARD)
  return (
    <>
      <header className="app-header">
        <div className="brand">
          <div className="brand-text">
            <h1>{t('title')}</h1>
            <p>{t('subtitle')}</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Badge de Usuario conectado */}
          <div className="user-badge" title="Usuario de Oracle conectado">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>{dbUser.toUpperCase()}</span>
          </div>

          {/* Selector de Idioma */}
          <div className="lang-selector">
            <span className="lang-label">{t('langSelect')}:</span>
            <button 
              type="button" 
              className={`btn-lang ${locale === 'es' ? 'btn-lang-active' : ''}`}
              onClick={() => setLocale('es')}
            >
              ES
            </button>
            <button 
              type="button" 
              className={`btn-lang ${locale === 'en' ? 'btn-lang-active' : ''}`}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>

          {/* Botón de Logout */}
          <button 
            type="button" 
            className="btn-logout"
            onClick={handleLogout}
            title={t('logoutBtn')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </header>

      <main className="dashboard-grid">
        {/* Left Column - Form */}
        <section className="left-column">
          <div className="glass-card">
            <h2 className="card-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              {t('registerWorker')}
            </h2>
            
            <div className="template-row">
              <button 
                type="button" 
                className="btn-template"
                onClick={loadTemplate}
              >
                {t('loadExample')}
              </button>
            </div>

            <form onSubmit={handleCalculate}>
              <div className="form-group">
                <label className="form-label" htmlFor="cedula">{t('cedula')}</label>
                <input 
                  type="text" 
                  id="cedula" 
                  className="form-control"
                  placeholder="Ej. 1004567890" 
                  value={cedula}
                  onChange={(e) => setCedula(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="nombre">{t('fullName')}</label>
                <input 
                  type="text" 
                  id="nombre" 
                  className="form-control"
                  placeholder="Ej. Juan Carlos Pérez" 
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="fechaNacimiento">{t('birthDate')}</label>
                <input 
                  type="date" 
                  id="fechaNacimiento" 
                  className="form-control"
                  value={fechaNacimiento}
                  onChange={(e) => setFechaNacimiento(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="horas">{t('hoursWorked')}</label>
                <input 
                  type="number" 
                  id="horas" 
                  className="form-control"
                  placeholder="Ej. 160" 
                  min="1"
                  step="any"
                  value={horas}
                  onChange={(e) => setHoras(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="valorHora">{t('hourlyValue')}</label>
                <input 
                  type="number" 
                  id="valorHora" 
                  className="form-control"
                  placeholder="Ej. 4.50" 
                  min="0.01"
                  step="0.01"
                  value={valorHora}
                  onChange={(e) => setValorHora(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '16px', marginTop: '28px' }}>
                <button 
                  type="button" 
                  className="btn-action-outline"
                  onClick={handleReset}
                  style={{ flex: '0 0 100px' }}
                >
                  {t('cleanBtn')}
                </button>
                <button type="submit" className="btn-submit">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                  {t('calcBtn')}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Right Column - Results */}
        <section className="right-column">
          <div className="tabs-header">
            <button 
              type="button" 
              className={`tab-btn ${activeTab === 'recibo' ? 'tab-btn-active' : ''}`}
              onClick={() => setActiveTab('recibo')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              {t('tabReceipt')}
            </button>
            <button 
              type="button" 
              className={`tab-btn ${activeTab === 'historial' ? 'tab-btn-active' : ''}`}
              onClick={() => setActiveTab('historial')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {t('tabHistory')}
            </button>
          </div>

          <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* TAB: RECIBO */}
            {activeTab === 'recibo' && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {!resultado ? (
                  <div className="placeholder-card" style={{ flex: 1 }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                      <line x1="12" y1="4" x2="12" y2="20"></line>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                    </svg>
                    <h3>{t('title')}</h3>
                    <p>{t('placeholderSlip')}</p>
                  </div>
                ) : !resultado.isValid ? (
                  <div style={{ padding: '8px' }}>
                    <div className="error-banner">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                      </svg>
                      <div>
                        <h4>{locale === 'es' ? 'Ejecución Interrumpida' : 'Execution Interrupted'}</h4>
                        <p>{resultado.error}</p>
                        <p style={{ marginTop: '8px', fontSize: '13px', color: 'rgba(252,165,165,0.7)' }}>
                          {t('errorMinAgeDetail', { edad: resultado.edad })}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div className="receipt-slip" id="print-slip" style={{ flex: 1 }}>
                      <h3 className="receipt-title">{t('receiptTitle')}</h3>
                      <div className="receipt-divider"></div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelCedula')}</span>
                        <span className="val">{resultado.cedula}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelName')}</span>
                        <span className="val">{resultado.nombre}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelBirthDate')}</span>
                        <span className="val">{new Date(resultado.fechaNacimiento + 'T00:00:00').toLocaleDateString(locale === 'es' ? 'es-EC' : 'en-US')}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelAge')}</span>
                        <span className="val">{resultado.edad} {t('yearsOld')}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelHours')}</span>
                        <span className="val">{resultado.horas}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelHourlyValue')}</span>
                        <span className="val">${resultado.valorHora.toFixed(2)}</span>
                      </div>
                      
                      <div className="receipt-divider"></div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelGrossSalary')}</span>
                        <span className="val">${resultado.sueldoBruto.toFixed(2)}</span>
                      </div>
                      
                      <div className="receipt-row">
                        <span className="label">{t('labelIess')}</span>
                        <span className="val">${resultado.descuentoIess.toFixed(2)}</span>
                      </div>
                      
                      <div className="receipt-row receipt-row-total" style={{ marginTop: '8px' }}>
                        <span className="label" style={{ color: 'var(--text-bright)' }}>{t('labelNetSalary')}</span>
                        <span className="val">${resultado.sueldoNeto.toFixed(2)}</span>
                      </div>
                      
                      <div className="receipt-letters">
                        <div className="heading">{t('labelWords')}</div>
                        <div className="content">
                          {resultado.isValid 
                            ? (locale === 'en' ? numeroALetrasEn(resultado.sueldoNeto) : numeroALetras(resultado.sueldoNeto))
                            : ''
                          }
                        </div>
                      </div>
                    </div>

                    <div className="receipt-actions">
                      <button 
                        type="button" 
                        className="btn-action-outline"
                        onClick={() => window.print()}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 6 2 18 2 18 9"></polyline>
                          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                          <rect x="6" y="14" width="12" height="8"></rect>
                        </svg>
                        {t('printReceipt')}
                      </button>
                      <button 
                        type="button" 
                        className="btn-action-outline"
                        onClick={handleDownloadReceipt}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                          <polyline points="7 10 12 15 17 10"></polyline>
                          <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        {t('downloadTxt')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: HISTORIAL */}
            {activeTab === 'historial' && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {history.length === 0 ? (
                  <div className="history-empty" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p>{t('emptyHistory')}</p>
                  </div>
                ) : (
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    
                    {/* Barra de Búsqueda */}
                    <div className="search-container">
                      <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      </svg>
                      <input 
                        type="text" 
                        className="search-input" 
                        placeholder={locale === 'es' ? "Buscar por cédula o nombre..." : "Search by ID or name..."}
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(1);
                        }}
                      />
                      {searchQuery && (
                        <button 
                          type="button" 
                          className="btn-clear-search"
                          onClick={() => setSearchQuery('')}
                          title={locale === 'es' ? "Limpiar búsqueda" : "Clear search"}
                        >
                          ×
                        </button>
                      )}
                    </div>

                    <div className="history-list">
                      {filteredHistory.slice((currentPage - 1) * 50, currentPage * 50).map((item) => (
                        <div 
                          key={item.id} 
                          className="history-item"
                          onClick={() => loadHistoryItem(item)}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="history-info">
                            <h5>{item.nombre}</h5>
                            <p>
                              {t('cedula')}: {item.cedula} | {item.isValid ? `${t('labelNet')}: $${item.sueldoNeto.toFixed(2)}` : t('labelMinAgeShort')}
                            </p>
                            <p style={{ fontSize: '11px', opacity: 0.6 }}>{item.date}</p>
                          </div>
                          
                          <div className="history-actions">
                            <button 
                              type="button" 
                              className="btn-icon-only btn-select"
                              title={t('btnLoad')}
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                              </svg>
                            </button>
                            <button 
                              type="button" 
                              className="btn-icon-only btn-delete"
                              onClick={(e) => deleteHistoryItem(item.cedula, item.date, e)}
                              title={t('btnDelete')}
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pagination-container">
                      <div className="pagination-info">
                        {t('showingRecords', {
                          start: filteredHistory.length === 0 ? 0 : (currentPage - 1) * 50 + 1,
                          end: Math.min(currentPage * 50, filteredHistory.length),
                          total: filteredHistory.length
                        })}
                      </div>
                      <div className="pagination-buttons">
                        <button 
                          type="button" 
                          className="btn-pagination" 
                          onClick={() => setCurrentPage(1)} 
                          disabled={currentPage === 1}
                          title="Primera página"
                        >
                          «
                        </button>
                        <button 
                          type="button" 
                          className="btn-pagination" 
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                          disabled={currentPage === 1}
                          title="Página anterior"
                        >
                          ‹
                        </button>
                        <span className="pagination-current">{currentPage} / {Math.ceil(filteredHistory.length / 50) || 1}</span>
                        <button 
                          type="button" 
                          className="btn-pagination" 
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredHistory.length / 50)))} 
                          disabled={currentPage === Math.ceil(filteredHistory.length / 50) || filteredHistory.length === 0}
                          title="Página siguiente"
                        >
                          ›
                        </button>
                        <button 
                          type="button" 
                          className="btn-pagination" 
                          onClick={() => setCurrentPage(Math.ceil(filteredHistory.length / 50))} 
                          disabled={currentPage === Math.ceil(filteredHistory.length / 50) || filteredHistory.length === 0}
                          title="Última página"
                        >
                          »
                        </button>
                      </div>
                    </div>
                    
                    <div style={{ textAlign: 'right', marginTop: '16px' }}>
                      <button 
                        type="button" 
                        className="btn-clear-history"
                        onClick={clearHistory}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        {t('btnClearHistory')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div className="toast">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          {toast}
        </div>
      )}
    </>
  );
}

export default App;
