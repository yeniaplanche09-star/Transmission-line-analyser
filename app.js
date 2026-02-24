// ===================================================================
// MÓDULO: Configuración de temas (claro / oscuro)
// ===================================================================

const themes = {
    dark: {
        '--bg-primary': '#0b0f2a',
        '--bg-secondary': '#141b3b',
        '--bg-tertiary': '#1f2949',
        '--bg-input': '#2a355a',
        '--text-primary': '#f0f4fa',
        '--text-secondary': '#a0b0d0',
        '--text-muted': '#6a7ca0',
        '--border-color': '#2d3a66',
        '--shadow-color': 'rgba(0, 224, 255, 0.2)',
        '--accent-cyan': '#00e0ff',
        '--accent-green': '#00ffaa'
    },
    light: {
        '--bg-primary': '#f0f4f8',
        '--bg-secondary': '#ffffff',
        '--bg-tertiary': '#e2e8f0',
        '--bg-input': '#f8fafc',
        '--text-primary': '#1e293b',
        '--text-secondary': '#475569',
        '--text-muted': '#94a3b8',
        '--border-color': '#cbd5e1',
        '--shadow-color': 'rgba(37, 99, 235, 0.15)',
        '--accent-cyan': '#2563eb',
        '--accent-green': '#059669'
    }
};

let currentTheme = localStorage.getItem('tl-theme') || 'dark';

function applyTheme(themeName) {
    const root = document.documentElement;
    const theme = themes[themeName];
    for (const [key, value] of Object.entries(theme)) {
        root.style.setProperty(key, value);
    }
    currentTheme = themeName;
    localStorage.setItem('tl-theme', themeName);
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = themeName === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
}
// ===================================================================
// MÓDULO: Internacionalización (ES / EN)
// ===================================================================

const translations = {
    es: {
        appTitle: "Calculadora Profesional de Líneas de Transmisión | RF & Microondas",
        headerTitle: "Transmission Line Analyzer",
        headerSubtitle: "Herramienta profesional para RF y microondas",
        language: "Español",
        theme: "Tema",
        themeLight: "Tema claro",
        themeDark: "Tema oscuro",
        help: "Ayuda",
        parametersTitle: "Parámetros de entrada",
        z0Label: "Z₀ (Impedancia característica)",
        z0Hint: "Valores típicos: 50 Ω (RF), 75 Ω (TV)",
        zlRealLabel: "ZL - Parte real (R)",
        zlRealHint: "Resistencia de carga",
        zlImagLabel: "ZL - Parte imaginaria (X)",
        zlImagHint: "+ inductiva, - capacitiva",
        freqLabel: "Frecuencia",
        freqHint: "Frecuencia de operación",
        lengthLabel: "Longitud de línea",
        lengthHint: "Longitud física o en longitudes de onda",
        vfLabel: "Factor de velocidad (v/c)",
        vfHint: "0.66 coaxial, 0.8 bifilar, 1.0 aire",
        admittanceMode: "Modo admitancia",
        showVswrCircle: "Mostrar círculo ROE",
        calcBtn: "Calcular",
        copyBtn: "Copiar resultados",
        resetBtn: "Restablecer",
        exampleShort: "Corto",
        exampleOpen: "Abierto",
        exampleMatched: "Adaptado",
        exampleQuarter: "λ/4",
        viTitle: "Distribución V/I",
        smithTitle: "Diagrama de Smith",
        swTitle: "Onda estacionaria",
        keyParamsTitle: "Parámetros clave",
        fullResultsTitle: "Resultados completos",
        viTooltip: "Magnitud de tensión (azul) y corriente (rojo) a lo largo de la línea",
        toggleSmithMode: "Alternar impedancia/admitancia",
        gammaLabel: "|Γ|",
        phaseLabel: "∠Γ (°)",
        vswrLabel: "ROE",
        rlLabel: "RL (dB)",
        zinLabel: "Zin",
        lambdaLabel: "λ",
        lambda: "λ",
        errorPositive: "Debe ser un número positivo",
        errorInvalid: "Valor inválido",
        errorFreq: "Frecuencia positiva requerida",
        errorNonNegative: "Longitud no negativa",
        errorVf: "Debe estar entre 0.01 y 1",
        statusSuccess: "Cálculo exitoso",
        statusError: "Error en parámetros",
        statusWarning: "Advertencia",
        statusCopied: "Resultados copiados al portapapeles",
        statusNoResults: "No hay resultados para copiar",
        statusFromCache: "Datos actualizados",
        statusThemeDark: "Tema oscuro aplicado",
        statusThemeLight: "Tema claro aplicado",
        university: "Universidad de Oriente",
        faculty: "Facultad de Ingenierías en Telecomunicaciones, Informática y Biomédica",
        footerText: "Optativa I: Aplicaciones Web · Semestre I-2026 · Versión profesional 2.0",
        helpMessage: "Ayuda: Ingrese los parámetros de la línea y presione Calcular. Los resultados se actualizan automáticamente. Puede exportar gráficas haciendo clic en los iconos de descarga. Use los ejemplos predefinidos para casos comunes."
    },
    en: {
        appTitle: "Professional Transmission Line Calculator | RF & Microwave",
        headerTitle: "Transmission Line Analyzer",
        headerSubtitle: "Professional tool for RF and microwave",
        language: "English",
        theme: "Theme",
        themeLight: "Light theme",
        themeDark: "Dark theme",
        help: "Help",
        parametersTitle: "Input Parameters",
        z0Label: "Z₀ (Characteristic Impedance)",
        z0Hint: "Typical values: 50 Ω (RF), 75 Ω (TV)",
        zlRealLabel: "ZL - Real Part (R)",
        zlRealHint: "Load resistance",
        zlImagLabel: "ZL - Imaginary Part (X)",
        zlImagHint: "+ inductive, - capacitive",
        freqLabel: "Frequency",
        freqHint: "Operating frequency",
        lengthLabel: "Line Length",
        lengthHint: "Physical length or in wavelengths",
        vfLabel: "Velocity Factor (v/c)",
        vfHint: "0.66 coaxial, 0.8 twin-lead, 1.0 air",
        admittanceMode: "Admittance mode",
        showVswrCircle: "Show VSWR circle",
        calcBtn: "Calculate",
        copyBtn: "Copy results",
        resetBtn: "Reset",
        exampleShort: "Short",
        exampleOpen: "Open",
        exampleMatched: "Matched",
        exampleQuarter: "λ/4",
        viTitle: "V/I Distribution",
        smithTitle: "Smith Chart",
        swTitle: "Standing Wave",
        keyParamsTitle: "Key Parameters",
        fullResultsTitle: "Full Results",
        viTooltip: "Voltage (blue) and current (red) magnitude along the line",
        toggleSmithMode: "Toggle impedance/admittance",
        gammaLabel: "|Γ|",
        phaseLabel: "∠Γ (°)",
        vswrLabel: "VSWR",
        rlLabel: "RL (dB)",
        zinLabel: "Zin",
        lambdaLabel: "λ",
        lambda: "λ",
        errorPositive: "Must be a positive number",
        errorInvalid: "Invalid value",
        errorFreq: "Positive frequency required",
        errorNonNegative: "Non-negative length",
        errorVf: "Must be between 0.01 and 1",
        statusSuccess: "Calculation successful",
        statusError: "Parameter error",
        statusWarning: "Warning",
        statusCopied: "Results copied to clipboard",
        statusNoResults: "No results to copy",
        statusFromCache: "Data updated",
        statusThemeDark: "Dark theme applied",
        statusThemeLight: "Light theme applied",
        university: "Universidad de Oriente",
        faculty: "Faculty of Telecommunications, Informatics and Biomedical Engineering",
        footerText: "Elective I: Web Applications · Semester I-2026 · Professional version 2.0",
        helpMessage: "Help: Enter line parameters and press Calculate. Results update automatically. You can export graphs by clicking the download icons. Use predefined examples for common cases."
    }
};

let currentLang = localStorage.getItem('tl-lang') || 'es';

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('tl-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[lang][key]) el.setAttribute('title', translations[lang][key]);
    });
    document.querySelectorAll('option[data-i18n-option]').forEach(el => {
        const key = el.getAttribute('data-i18n-option');
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-error]').forEach(el => {
        const key = el.getAttribute('data-i18n-error');
        if (translations[lang][key]) {
            const icon = el.querySelector('i');
            const span = el.querySelector('span') || document.createElement('span');
            if (icon) {
                el.innerHTML = '';
                el.appendChild(icon);
                el.appendChild(span);
            }
            span.textContent = ' ' + translations[lang][key];
        }
    });
    const langBtnSpan = document.querySelector('#langBtn span');
    if (langBtnSpan) langBtnSpan.textContent = translations[lang].language;
    if (window.app && window.app.model) window.app.updateUI();
}
// ===================================================================
// MÓDULO: Aritmética de números complejos
// Todas las operaciones retornan objetos { r, i }
// ===================================================================

const Complex = {
    create: (r, i = 0) => ({ r, i }),

    add: (a, b) => ({ r: a.r + b.r, i: a.i + b.i }),

    sub: (a, b) => ({ r: a.r - b.r, i: a.i - b.i }),

    mul: (a, b) => ({
        r: a.r * b.r - a.i * b.i,
        i: a.r * b.i + a.i * b.r
    }),

    div: (a, b) => {
        const den = b.r * b.r + b.i * b.i;
        if (Math.abs(den) < 1e-15) throw new Error('División por cero complejo');
        return {
            r: (a.r * b.r + a.i * b.i) / den,
            i: (a.i * b.r - a.r * b.i) / den
        };
    },

    abs: (z) => Math.hypot(z.r, z.i),

    arg: (z) => Math.atan2(z.i, z.r),

    // sinh(a+jb) = sinh(a)·cos(b) + j·cosh(a)·sin(b)
    sinh: (z) => ({
        r: Math.sinh(z.r) * Math.cos(z.i),
        i: Math.cosh(z.r) * Math.sin(z.i)
    }),

    // cosh(a+jb) = cosh(a)·cos(b) + j·sinh(a)·sin(b)
    cosh: (z) => ({
        r: Math.cosh(z.r) * Math.cos(z.i),
        i: Math.sinh(z.r) * Math.sin(z.i)
    }),

    // tanh(γl) = sinh(γl) / cosh(γl)  — usado para Zin con pérdidas
    tanh: (z) => {
        const s = {
            r: Math.sinh(z.r) * Math.cos(z.i),
            i: Math.cosh(z.r) * Math.sin(z.i)
        };
        const c = {
            r: Math.cosh(z.r) * Math.cos(z.i),
            i: Math.sinh(z.r) * Math.sin(z.i)
        };
        const den = c.r * c.r + c.i * c.i;
        if (Math.abs(den) < 1e-15) throw new Error('tanh: denominador cero');
        return {
            r: (s.r * c.r + s.i * c.i) / den,
            i: (s.i * c.r - s.r * c.i) / den
        };
    },

    toString: (z, prec = 3) => {
        const r = z.r.toFixed(prec);
        const i = Math.abs(z.i).toFixed(prec);
        return z.i >= 0 ? `${r} + j${i}` : `${r} - j${i}`;
    }
};
// ===================================================================
// MÓDULO: Modelo de Línea de Transmisión
// Implementa la teoría de líneas con γ = α + jβ (caso general con pérdidas)
// ===================================================================

class TransmissionLineModel {
    constructor(params) {
        this.params = { ...params };
        this.c = 299792458; // velocidad de la luz (m/s)
        this.validate();
        this.compute();
    }

    // ------------------------------------------------------------------
    // Validación de parámetros de entrada
    // ------------------------------------------------------------------
    validate() {
        const { Z0, ZLr, ZLi, freq, length, vf, alpha, isOpen } = this.params;

        if (!isFinite(Z0) || Z0 <= 0 || Z0 > 10000)
            throw new Error('Z0 debe ser positivo y menor a 10 kΩ');

        // En circuito abierto, ZLr/ZLi no se usan
        if (!isOpen) {
            if (!isFinite(ZLr) || Math.abs(ZLr) > 10000)
                throw new Error('ZL real inválida');
            if (!isFinite(ZLi) || Math.abs(ZLi) > 10000)
                throw new Error('ZL imaginaria inválida');
        }

        if (!isFinite(freq) || freq <= 0 || freq > 1e12)
            throw new Error('Frecuencia entre 0 Hz y 1 THz');
        if (!isFinite(length) || length < 0 || length > 1000)
            throw new Error('Longitud entre 0 y 1000 m');
        if (!isFinite(vf) || vf < 0.01 || vf > 1)
            throw new Error('Factor de velocidad entre 0.01 y 1');
        if (!isFinite(alpha) || alpha < 0)
            throw new Error('α debe ser un valor no-negativo');
    }

    // ------------------------------------------------------------------
    // Cálculo principal
    // ------------------------------------------------------------------
    compute() {
        const { Z0, ZLr, ZLi, freq, length, vf, alpha, isOpen } = this.params;

        // Parámetros de propagación
        this.vp     = vf * this.c;
        this.lambda = this.vp / freq;
        this.beta   = (2 * Math.PI) / this.lambda;
        this.alpha  = alpha; // constante de atenuación [Np/m]

        // γ = α + jβ  (constante de propagación compleja)
        this.gamma_prop = { r: alpha, i: this.beta };

        // --- Coeficiente de reflexión en la carga ---
        if (isOpen) {
            // ZL → ∞  ⟹  Γ_L = +1  (reflexión total en fase)
            this.gammaL = { r: 1, i: 0 };
            this.zn     = { r: 1e8, i: 0 }; // zn normalizada para Smith chart
        } else {
            this.zn = Complex.create(ZLr / Z0, ZLi / Z0);
            const num = Complex.sub({ r: ZLr, i: ZLi }, { r: Z0, i: 0 });
            const den = Complex.add({ r: ZLr, i: ZLi }, { r: Z0, i: 0 });
            this.gammaL = Complex.div(num, den);
        }

        this.gammaMag      = Complex.abs(this.gammaL);
        this.gammaPhaseRad = Complex.arg(this.gammaL);
        this.gammaPhaseDeg = this.gammaPhaseRad * 180 / Math.PI;

        // ROE (VSWR)
        this.vswr       = this.gammaMag >= 0.999999
                          ? Infinity
                          : (1 + this.gammaMag) / (1 - this.gammaMag);
        this.returnLoss = this.gammaMag > 0
                          ? -20 * Math.log10(this.gammaMag)
                          : Infinity;

        // Impedancia de entrada
        this.zin = this.computeZin();

        // Posición del primer máximo/mínimo de tensión
        this.computeExtrema();

        // Potencia
        this.powerReflected = this.gammaMag ** 2;
        this.mismatchLoss   = this.powerReflected < 1
                              ? -10 * Math.log10(1 - this.powerReflected)
                              : Infinity;
    }

    // ------------------------------------------------------------------
    // Impedancia de entrada usando la fórmula general con tanh(γl)
    //   Zin = Z0 · [ZL + Z0·tanh(γl)] / [Z0 + ZL·tanh(γl)]
    // Para circuito abierto:
    //   Zin = Z0 / tanh(γl)
    // ------------------------------------------------------------------
    computeZin() {
        const { Z0, length, ZLr, ZLi, isOpen } = this.params;
        const Z0c = { r: Z0, i: 0 };

        // γl = (α + jβ)·l
        const gammaTimes_l = { r: this.alpha * length, i: this.beta * length };
        const th = Complex.tanh(gammaTimes_l);

        if (isOpen) {
            // Zin_abierto = Z0 / tanh(γl)
            return Complex.div(Z0c, th);
        }

        const ZL  = { r: ZLr, i: ZLi };
        const num = Complex.add(ZL, Complex.mul(Z0c, th));
        const den = Complex.add(Z0c, Complex.mul(ZL, th));
        return Complex.mul(Z0c, Complex.div(num, den));
    }

    // ------------------------------------------------------------------
    // Posición del primer máximo y mínimo de tensión (línea sin pérdidas)
    // ------------------------------------------------------------------
    computeExtrema() {
        let theta = this.gammaPhaseRad;
        if (theta < 0) theta += 2 * Math.PI;
        if (this.gammaMag < 1e-10) {
            this.firstMax = 0;
            this.firstMin = 0;
            return;
        }
        this.firstMax = theta <= Math.PI
            ? (Math.PI - theta) / (2 * this.beta)
            : (2 * Math.PI - theta) / (2 * this.beta);

        this.firstMin = this.firstMax + this.lambda / 4;
        const half = this.lambda / 2;
        this.firstMax = ((this.firstMax % half) + half) % half;
        this.firstMin = ((this.firstMin % half) + half) % half;
        if (Math.abs(this.firstMax) < 1e-12) this.firstMax = 0;
        if (Math.abs(this.firstMin) < 1e-12) this.firstMin = 0;
    }

    // ------------------------------------------------------------------
    // Distribución de |V(z)| e |I(z)| a lo largo de la línea
    // Incluye la envolvente de atenuación e^(-αz) para líneas con pérdidas
    //   Γ(d) = Γ_L · e^(-2γd)  donde  d = distancia desde la carga
    // ------------------------------------------------------------------
    getDistribution(n = 400) {
        const data = [];
        const len  = this.params.length;

        for (let i = 0; i < n; i++) {
            const z = (i / (n - 1)) * len; // posición desde el generador
            const d = len - z;             // distancia desde la carga

            // e^(-2γd) = e^(-2αd) · e^(-j2βd)
            const atten2d = Math.exp(-2 * this.alpha * d);
            const expRe   = atten2d * Math.cos(2 * this.beta * d);
            const expIm   = -atten2d * Math.sin(2 * this.beta * d);
            const gammaZ  = Complex.mul(this.gammaL, { r: expRe, i: expIm });

            // Envolvente de la onda directa (atenuada desde el generador)
            const fwdEnv  = Math.exp(-this.alpha * z);

            const v     = fwdEnv * Complex.abs(Complex.add({ r: 1, i: 0 }, gammaZ));
            const iNorm = fwdEnv * Complex.abs(Complex.sub({ r: 1, i: 0 }, gammaZ));

            data.push({ pos: z, d, v, i: iNorm });
        }
        return data;
    }
}
// ===================================================================
// MÓDULO: Diagrama de Smith (renderizado SVG)
// Los arcos de reactancia se muestrean paramétricamente (≥600 puntos)
// para garantizar precisión en cualquier rango de valores.
// ===================================================================

class SmithChartRenderer {
    constructor(svg, tooltip) {
        this.svg     = svg;
        this.tooltip = tooltip;
        this.cx      = 200;
        this.cy      = 200;
        this.r       = 180;
        this.admittanceMode  = false;
        this.showConstVswr   = true;
        this.drawGrid();
    }

    // ------------------------------------------------------------------
    // Rejilla del diagrama de Smith
    // ------------------------------------------------------------------
    drawGrid() {
        this.svg.innerHTML = '';

        // Círculos de resistencia normalizada r = const
        [0, 0.2, 0.5, 1, 1.5, 2, 3, 5, 10].forEach(r => {
            if (r === 0) {
                // Eje imaginario: línea vertical en Γ_r = -1
                this.line(this.cx, this.cy - this.r, this.cx, this.cy + this.r, '#3d4a7a', 0.8);
            } else {
                const cr = this.r / (1 + r);
                const cx = this.cx + (this.r * r) / (1 + r);
                this.circle(cx, this.cy, cr, 'none', '#3d4a7a', 0.8);
            }
        });

        // Arcos de reactancia normalizada x = const
        [0.2, 0.5, 1, 1.5, 2, 3, 5, 10].forEach(x => {
            this.drawReactanceArc(x);
            this.drawReactanceArc(-x);
        });

        // Borde exterior, eje real y etiquetas
        this.circle(this.cx, this.cy, this.r, 'none', '#00d4ff', 2.5);
        this.line(this.cx - this.r, this.cy, this.cx + this.r, this.cy, '#4a5a8a', 1);
        this.circle(this.cx, this.cy, 3, '#00d4ff', 'none', 0);

        this.text(this.cx + this.r - 15, this.cy - 10, '∞',    '#a0b0d0', 9);
        this.text(this.cx + 5,           this.cy - this.r + 15, '+j∞', '#a0b0d0', 8);
        this.text(this.cx + 5,           this.cy + this.r - 10, '-j∞', '#a0b0d0', 8);
        this.text(this.cx - 10,          this.cy + 15,          '0',   '#a0b0d0', 9);
        this.text(this.cx + this.r / 2,  this.cy + 20,          '1',   '#00d4ff', 9);
    }

    // ------------------------------------------------------------------
    // Arco de reactancia x mediante muestreo paramétrico
    // En el plano Γ, el lugar geométrico de reactancia constante x es:
    //   Centro: (1, 1/x)   Radio: 1/|x|
    // Se muestrea un círculo completo y se recortan los puntos fuera del
    // disco unitario (|Γ| ≤ 1), para evitar cualquier artefacto geométrico.
    // ------------------------------------------------------------------
    drawReactanceArc(x) {
        const absX   = Math.abs(x);
        const arcR_n = 1 / absX;   // radio en coords. normalizadas
        const cxN    = 1;          // centro: Γ_real = 1
        const cyN    = 1 / x;     // centro: Γ_imag = 1/x

        const steps    = 600;
        let   segment  = [];
        const segments = [];

        for (let k = 0; k <= steps; k++) {
            const t  = (k / steps) * 2 * Math.PI;
            const gx = cxN + arcR_n * Math.cos(t);
            const gy = cyN + arcR_n * Math.sin(t);

            if (gx * gx + gy * gy <= 1.0002) {
                // Convertir a coordenadas SVG (eje Y invertido)
                segment.push(
                    `${(this.cx + gx * this.r).toFixed(2)},` +
                    `${(this.cy - gy * this.r).toFixed(2)}`
                );
            } else {
                if (segment.length > 1) segments.push(segment);
                segment = [];
            }
        }
        if (segment.length > 1) segments.push(segment);

        segments.forEach(pts => {
            const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
            poly.setAttribute('points', pts.join(' '));
            poly.setAttribute('fill',         'none');
            poly.setAttribute('stroke',       '#3d4a7a');
            poly.setAttribute('stroke-width', '0.8');
            this.svg.appendChild(poly);
        });
    }

    // ------------------------------------------------------------------
    // Trazar el punto de ZL normalizada en el diagrama
    // ------------------------------------------------------------------
    plotPoint(z) {
        // Limpiar punto y círculo ROE anteriores
        const prev = this.svg.querySelector('.smith-point');
        if (prev) prev.remove();
        const prevCircle = this.svg.querySelector('.vswr-circle');
        if (prevCircle) prevCircle.remove();

        let zn = { ...z };

        if (this.admittanceMode) {
            const den = z.r * z.r + z.i * z.i;
            // Cortocircuito en modo admitancia: zn = 0 → yn → ∞
            // Se posiciona en el borde derecho del Smith chart (Γ = −1)
            zn = den < 1e-10
                ? { r: 1e8, i: 0 }
                : { r: z.r / den, i: -z.i / den };
        }

        // Coeficiente de reflexión del punto normalizado
        const num   = Complex.sub(zn, { r: 1, i: 0 });
        const den   = Complex.add(zn, { r: 1, i: 0 });
        const gamma = Complex.div(num, den);

        const px = this.cx + gamma.r * this.r;
        const py = this.cy - gamma.i * this.r;

        // Punto principal
        const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        point.setAttribute('cx',           px);
        point.setAttribute('cy',           py);
        point.setAttribute('r',            7);
        point.setAttribute('fill',         this.admittanceMode ? '#ffc857' : '#00ffaa');
        point.setAttribute('stroke',       '#fff');
        point.setAttribute('stroke-width', 2);
        point.setAttribute('class',        'smith-point');
        point.setAttribute('tabindex',     '0');
        point.setAttribute('role',         'button');
        point.setAttribute('aria-label',
            `Impedancia normalizada: ${zn.r.toFixed(3)} ${zn.i >= 0 ? '+' : '-'} j${Math.abs(zn.i).toFixed(3)}`
        );

        // Tooltip interactivo
        const showTooltip = () => {
            this.tooltip.textContent =
                `z = ${zn.r.toFixed(3)} ${zn.i >= 0 ? '+' : '-'} j${Math.abs(zn.i).toFixed(3)}`;
            this.tooltip.style.left = (px + 10) + 'px';
            this.tooltip.style.top  = (py - 30) + 'px';
            this.tooltip.classList.add('visible');
        };
        const hideTooltip = () => this.tooltip.classList.remove('visible');

        point.addEventListener('mouseenter', showTooltip);
        point.addEventListener('mouseleave', hideTooltip);
        point.addEventListener('focus',      showTooltip);
        point.addEventListener('blur',       hideTooltip);
        point.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') showTooltip();
        });
        this.svg.appendChild(point);

        // Círculo de ROE constante
        if (this.showConstVswr && Complex.abs(gamma) > 0.01) {
            const vswrCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            vswrCircle.setAttribute('cx',              this.cx);
            vswrCircle.setAttribute('cy',              this.cy);
            vswrCircle.setAttribute('r',               Complex.abs(gamma) * this.r);
            vswrCircle.setAttribute('fill',            'none');
            vswrCircle.setAttribute('stroke',          '#ffc857');
            vswrCircle.setAttribute('stroke-width',    '1.5');
            vswrCircle.setAttribute('stroke-dasharray','5,5');
            vswrCircle.setAttribute('class',           'vswr-circle');
            vswrCircle.setAttribute('aria-hidden',     'true');
            this.svg.appendChild(vswrCircle);
        }
    }

    // ------------------------------------------------------------------
    // Helpers SVG
    // ------------------------------------------------------------------
    circle(cx, cy, r, fill, stroke, sw) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r);
        c.setAttribute('fill', fill); c.setAttribute('stroke', stroke);
        c.setAttribute('stroke-width', sw);
        this.svg.appendChild(c);
    }

    line(x1, y1, x2, y2, stroke, sw) {
        const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l.setAttribute('x1', x1); l.setAttribute('y1', y1);
        l.setAttribute('x2', x2); l.setAttribute('y2', y2);
        l.setAttribute('stroke', stroke); l.setAttribute('stroke-width', sw);
        this.svg.appendChild(l);
    }

    text(x, y, txt, color, fs) {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', x); t.setAttribute('y', y);
        t.setAttribute('fill', color); t.setAttribute('font-size', fs);
        t.setAttribute('font-family', 'JetBrains Mono, monospace');
        t.textContent = txt;
        this.svg.appendChild(t);
    }

    setMode(adm)        { this.admittanceMode = adm; }
    setShowConstVswr(s) { this.showConstVswr  = s;   }
}
// ===================================================================
// MÓDULO: Gráficas Canvas (distribución V/I y onda estacionaria)
// Soporta doble eje Y — cada curva puede tener su propia escala.
// ===================================================================

class CanvasChart {
    constructor(id) {
        this.canvas = document.getElementById(id);
        this.ctx    = this.canvas.getContext('2d');
        this.dpr    = window.devicePixelRatio || 1;
        this.margin = { top: 30, right: 40, bottom: 40, left: 55 };
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    // ------------------------------------------------------------------
    // Ajustar tamaño del canvas al contenedor (DPI correcto)
    // ------------------------------------------------------------------
    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.w = rect.width;
        this.h = rect.height;
        this.canvas.width  = this.w * this.dpr;
        this.canvas.height = this.h * this.dpr;
        this.canvas.style.width  = this.w + 'px';
        this.canvas.style.height = this.h + 'px';
        this.ctx.scale(this.dpr, this.dpr);
    }

    // ------------------------------------------------------------------
    // Limpiar y rellenar con el color de fondo del tema activo
    // ------------------------------------------------------------------
    clear() {
        this.ctx.clearRect(0, 0, this.w, this.h);
        const bg = getComputedStyle(document.documentElement)
            .getPropertyValue('--bg-primary').trim() || '#0b0f2a';
        this.ctx.fillStyle = bg;
        this.ctx.fillRect(0, 0, this.w, this.h);
    }

    // ------------------------------------------------------------------
    // Rejilla, ejes y etiquetas
    // ------------------------------------------------------------------
    drawGrid(xLabel, yLabel) {
        const { top, right, bottom, left } = this.margin;
        const cw = this.w - left - right;
        const ch = this.h - top  - bottom;

        // Líneas de cuadrícula
        this.ctx.strokeStyle = getComputedStyle(document.documentElement)
            .getPropertyValue('--bg-tertiary').trim() || '#1f2949';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
            const x = left + (cw * i) / 5;
            this.ctx.beginPath();
            this.ctx.moveTo(x, top);
            this.ctx.lineTo(x, this.h - bottom);
            this.ctx.stroke();

            const y = top + (ch * i) / 5;
            this.ctx.beginPath();
            this.ctx.moveTo(left, y);
            this.ctx.lineTo(this.w - right, y);
            this.ctx.stroke();
        }

        // Ejes principales
        this.ctx.strokeStyle = getComputedStyle(document.documentElement)
            .getPropertyValue('--text-secondary').trim() || '#a0b0d0';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(left, top);
        this.ctx.lineTo(left, this.h - bottom);
        this.ctx.lineTo(this.w - right, this.h - bottom);
        this.ctx.stroke();

        // Etiquetas de ejes
        const accentColor = getComputedStyle(document.documentElement)
            .getPropertyValue('--accent-cyan').trim() || '#00e0ff';
        this.ctx.fillStyle  = accentColor;
        this.ctx.font       = 'bold 11px Inter, sans-serif';
        this.ctx.textAlign  = 'center';
        this.ctx.fillText(xLabel, this.w / 2, this.h - 12);

        this.ctx.save();
        this.ctx.translate(18, this.h / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.fillText(yLabel, 0, 0);
        this.ctx.restore();
    }

    // ------------------------------------------------------------------
    // Trazar una línea con escala Y propia (doble eje)
    // yMaxOverride → escala fija para esa curva (doble eje Y independiente)
    // ------------------------------------------------------------------
    plotLine(data, xKey, yKey, color, label, lw = 2, yMaxOverride = null) {
        const { top, right, bottom, left } = this.margin;
        const cw = this.w - left - right;
        const ch = this.h - top  - bottom;

        const xVals = data.map(d => d[xKey]);
        const yVals = data.map(d => d[yKey]);
        const xMin  = Math.min(...xVals);
        const xMax  = Math.max(...xVals);
        const yMin  = 0;
        const yMax  = yMaxOverride !== null
                      ? yMaxOverride
                      : (Math.max(...yVals) * 1.1 || 1);

        if (xMax === xMin) return;

        this.ctx.strokeStyle = color;
        this.ctx.lineWidth   = lw;
        this.ctx.beginPath();
        data.forEach((d, i) => {
            const x = left + ((d[xKey] - xMin) / (xMax - xMin)) * cw;
            const y = this.h - bottom - ((d[yKey] - yMin) / (yMax - yMin)) * ch;
            i === 0 ? this.ctx.moveTo(x, y) : this.ctx.lineTo(x, y);
        });
        this.ctx.stroke();

        // Leyenda
        this.ctx.fillStyle = color;
        this.ctx.font      = 'bold 10px Inter, sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('● ' + label, left + 5, top - 8);
    }

    // ------------------------------------------------------------------
    // Eje Y derecho (escala independiente para la segunda curva)
    // ------------------------------------------------------------------
    drawRightAxis(yMax, color) {
        const { top, right, bottom } = this.margin;
        const ch = this.h - top - bottom;

        this.ctx.fillStyle = color;
        this.ctx.font      = '9px Inter, sans-serif';
        this.ctx.textAlign = 'left';

        for (let i = 0; i <= 4; i++) {
            const val = (yMax * i / 4).toFixed(2);
            const y   = this.h - bottom - (ch * i / 4);
            this.ctx.fillText(val, this.w - right + 3, y + 3);
        }

        // Línea del eje derecho
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth   = 1;
        this.ctx.setLineDash([4, 4]);
        this.ctx.beginPath();
        this.ctx.moveTo(this.w - right, top);
        this.ctx.lineTo(this.w - right, this.h - bottom);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }
}
// ===================================================================
// MÓDULO: Controlador principal de la aplicación
// Conecta la UI (DOM) con los módulos de modelo, Smith y gráficas.
// ===================================================================

class AppController {
    constructor() {
        this.model   = null;
        this.smith   = new SmithChartRenderer(
            document.getElementById('smithSvg'),
            document.getElementById('smithTooltip')
        );
        this.viChart = new CanvasChart('canvasVi');
        this.swChart = new CanvasChart('canvasSw');
        this.cache   = { lastParamsKey: '', distribution: null };

        this.initEventListeners();
        this.loadExample('default');
        applyTheme(currentTheme);
        setLanguage(currentLang);
    }

    // ------------------------------------------------------------------
    // Registro de eventos de UI
    // ------------------------------------------------------------------
    initEventListeners() {
        // Botones de acción
        document.getElementById('calcBtn').addEventListener('click',  () => this.calculate());
        document.getElementById('copyBtn').addEventListener('click',  () => this.copyResults());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetToDefault());

        // Header
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        document.getElementById('helpBtn').addEventListener('click',     () => this.showHelp());

        // Exportar
        document.getElementById('exportVi').addEventListener('click',
            () => this.exportCanvas('canvasVi', 'VI'));
        document.getElementById('exportSw').addEventListener('click',
            () => this.exportCanvas('canvasSw', 'SW'));
        document.getElementById('exportSmith').addEventListener('click',
            () => this.exportSmithSVG());

        // Modo Smith (admitancia)
        document.getElementById('toggleSmithMode').addEventListener('click', () => {
            const cb = document.getElementById('admittanceMode');
            cb.checked = !cb.checked;
            this.smith.setMode(cb.checked);
            if (this.model) this.updateUI();
        });
        document.getElementById('admittanceMode').addEventListener('change', e => {
            this.smith.setMode(e.target.checked);
            if (this.model) this.updateUI();
        });
        document.getElementById('showConstVswr').addEventListener('change', e => {
            this.smith.setShowConstVswr(e.target.checked);
            if (this.model) this.updateUI();
        });

        // Checkbox circuito abierto: deshabilita campos ZL
        document.getElementById('openCircuit').addEventListener('change', () => {
            const isOpen = document.getElementById('openCircuit').checked;
            document.getElementById('zlReal').disabled = isOpen;
            document.getElementById('zlImag').disabled = isOpen;
        });

        // Atenuación: recalcular al cambiar
        document.getElementById('alpha').addEventListener('change', () => {
            if (this.model) { this.cache.distribution = null; this.calculate(); }
        });
        document.getElementById('alphaUnit').addEventListener('change', () => {
            if (this.model) { this.cache.distribution = null; this.calculate(); }
        });

        // Chips de ejemplos
        document.querySelectorAll('.example-chip').forEach(chip => {
            chip.addEventListener('click', e => this.loadExample(e.target.dataset.example));
            chip.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.loadExample(e.target.dataset.example);
                }
            });
        });

        // Selector de idioma
        document.getElementById('langBtn').addEventListener('click', () => {
            const d        = document.getElementById('langDropdown');
            const expanded = d.style.display === 'block';
            d.style.display = expanded ? 'none' : 'block';
            d.setAttribute('aria-expanded', !expanded);
            document.getElementById('langBtn').setAttribute('aria-expanded', !expanded);
        });
        document.querySelectorAll('.lang-dropdown a').forEach(a => {
            a.addEventListener('click', e => {
                e.preventDefault();
                setLanguage(e.target.getAttribute('data-lang'));
                document.getElementById('langDropdown').style.display = 'none';
                document.getElementById('langBtn').setAttribute('aria-expanded', 'false');
            });
        });
        window.addEventListener('click', e => {
            if (!e.target.closest('.language-selector')) {
                document.getElementById('langDropdown').style.display = 'none';
                document.getElementById('langBtn').setAttribute('aria-expanded', 'false');
            }
        });

        // Validación en tiempo real
        ['z0', 'zlReal', 'zlImag', 'freq', 'length', 'vf'].forEach(id => {
            const el = document.getElementById(id);
            el.addEventListener('input', () => this.validateField(id));
            el.addEventListener('blur',  () => this.validateField(id));
        });
    }

    // ------------------------------------------------------------------
    // Validación individual de campos
    // ------------------------------------------------------------------
    validateField(id) {
        const el      = document.getElementById(id);
        const errorEl = document.getElementById(
            `error${id.charAt(0).toUpperCase() + id.slice(1)}`
        );
        const value = parseFloat(el.value);
        let valid;

        switch (id) {
            case 'z0':                valid = isFinite(value) && value > 0 && value <= 10000; break;
            case 'zlReal':
            case 'zlImag':            valid = isFinite(value) && Math.abs(value) <= 10000;    break;
            case 'freq':              valid = isFinite(value) && value > 0 && value <= 1e12;  break;
            case 'length':            valid = isFinite(value) && value >= 0 && value <= 1000; break;
            case 'vf':                valid = isFinite(value) && value >= 0.01 && value <= 1; break;
            default:                  valid = el.checkValidity();
        }

        el.setAttribute('aria-invalid', !valid);
        if (!valid || el.value === '') {
            el.classList.add('error');
            if (errorEl) errorEl.classList.add('visible');
            return false;
        }
        el.classList.remove('error');
        if (errorEl) errorEl.classList.remove('visible');
        return true;
    }

    // ------------------------------------------------------------------
    // Leer parámetros desde los inputs del formulario
    // ------------------------------------------------------------------
    getParamsFromInputs() {
        const getNum  = id => parseFloat(document.getElementById(id).value);
        const getUnit = id => parseFloat(document.getElementById(id).value);

        const Z0  = getNum('z0') * getUnit('z0Unit');
        const ZLr = getNum('zlReal');
        const ZLi = getNum('zlImag');
        const freq = getNum('freq') * getUnit('freqUnit');
        const vf   = getNum('vf');

        // Longitud: convertir a metros
        let length   = getNum('length');
        const lenUnit = document.getElementById('lengthUnit').value;
        if (lenUnit === 'lambda') {
            const lambda = (vf * 299792458) / freq;
            length = length * lambda;
        } else {
            length = length * parseFloat(lenUnit);
        }

        // Atenuación: convertir a Np/m
        const alpha = getNum('alpha') * getUnit('alphaUnit');

        // Circuito abierto
        const isOpen = document.getElementById('openCircuit').checked;

        return { Z0, ZLr, ZLi, freq, length, vf, alpha, isOpen };
    }

    // ------------------------------------------------------------------
    // Calcular y actualizar la UI
    // ------------------------------------------------------------------
    calculate() {
        const fields = ['z0', 'zlReal', 'zlImag', 'freq', 'length', 'vf'];
        if (!fields.every(id => this.validateField(id))) {
            this.showStatus('statusError', 'error');
            return;
        }
        try {
            const params = this.getParamsFromInputs();
            const key    = JSON.stringify(params);
            if (this.cache.lastParamsKey === key && this.model) {
                this.updateUI();
                this.showStatus('statusFromCache', 'success');
                return;
            }
            this.model                  = new TransmissionLineModel(params);
            this.cache.lastParamsKey    = key;
            this.cache.distribution     = null;
            this.updateUI();
            this.showStatus('statusSuccess', 'success');
        } catch (err) {
            this.showStatus('statusError', 'error');
            console.error(err);
        }
    }

    // ------------------------------------------------------------------
    // Actualizar todas las visualizaciones con el modelo actual
    // ------------------------------------------------------------------
    updateUI() {
        if (!this.model) return;
        const m = this.model;

        // Parámetros clave
        document.getElementById('resGamma').textContent  = m.gammaMag.toFixed(4);
        document.getElementById('resPhase').textContent  = m.gammaPhaseDeg.toFixed(2);
        document.getElementById('resVswr').textContent   = isFinite(m.vswr) ? m.vswr.toFixed(2) : '∞';
        document.getElementById('resRl').textContent     = isFinite(m.returnLoss) ? m.returnLoss.toFixed(2) : '∞';
        document.getElementById('resZin').textContent    = Complex.toString(m.zin, 2);
        document.getElementById('resLambda').textContent = m.lambda.toFixed(4);

        if (!this.cache.distribution) this.cache.distribution = m.getDistribution(400);
        const data = this.cache.distribution;

        // Gráfica V/I — doble eje Y independiente
        const vMax = Math.max(...data.map(d => d.v)) * 1.15 || 1;
        const iMax = Math.max(...data.map(d => d.i)) * 1.15 || 1;
        this.viChart.clear();
        this.viChart.drawGrid(translations[currentLang].viTitle, '|V|');
        this.viChart.plotLine(data, 'pos', 'v', '#00e0ff',
            `|V|  (máx ${vMax.toFixed(2)}) ← eje izq.`, 2.5, vMax);
        this.viChart.plotLine(data, 'pos', 'i', '#ff5e7a',
            `|I|·Z₀  (máx ${iMax.toFixed(2)}) → eje der.`, 2.5, iMax);
        this.viChart.drawRightAxis(iMax, '#ff5e7a');

        // Gráfica onda estacionaria
        this.swChart.clear();
        this.swChart.drawGrid('Distancia desde carga (m)', '|V|/|V⁺|');
        this.swChart.plotLine(data, 'd', 'v', '#00e0ff', '|V|', 3);

        // Diagrama de Smith
        this.smith.plotPoint({ r: m.zn.r, i: m.zn.i });

        this.renderFullResults();
    }

    // ------------------------------------------------------------------
    // Panel de resultados completos
    // ------------------------------------------------------------------
    renderFullResults() {
        const m         = this.model;
        const container = document.getElementById('fullResults');
        container.innerHTML = '';
        const t = translations[currentLang];

        const items = [
            { label: t.gammaLabel,        value: m.gammaMag.toFixed(4),                        unit: ''    },
            { label: t.phaseLabel,        value: m.gammaPhaseDeg.toFixed(2),                   unit: '°'   },
            { label: t.vswrLabel,         value: isFinite(m.vswr) ? m.vswr.toFixed(2) : '∞',   unit: ':1'  },
            { label: t.rlLabel,           value: isFinite(m.returnLoss) ? m.returnLoss.toFixed(2) : '∞', unit: 'dB' },
            { label: t.zinLabel,          value: Complex.toString(m.zin, 2),                   unit: 'Ω'   },
            { label: t.lambdaLabel,       value: m.lambda.toFixed(4),                          unit: 'm'   },
            { label: '1er máximo |V|',    value: m.firstMax.toFixed(4),                        unit: 'm'   },
            { label: '1er mínimo |V|',    value: m.firstMin.toFixed(4),                        unit: 'm'   },
            { label: 'Pot. reflejada',    value: (m.powerReflected * 100).toFixed(2),          unit: '%'   },
            { label: 'Pérd. desadapt.',   value: isFinite(m.mismatchLoss) ? m.mismatchLoss.toFixed(2) : '∞', unit: 'dB' },
        ];

        items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'result-item';
            div.setAttribute('role',       'listitem');
            div.setAttribute('tabindex',   '0');
            div.setAttribute('aria-label', `${item.label}: ${item.value} ${item.unit}`);
            div.innerHTML = `
                <div class="result-label">${item.label}</div>
                <div class="result-value">${item.value}</div>
                <div class="result-unit">${item.unit}</div>
            `;
            container.appendChild(div);
        });
    }

    // ------------------------------------------------------------------
    // Mensaje de estado temporal
    // ------------------------------------------------------------------
    showStatus(key, type) {
        const el      = document.getElementById('statusMessage');
        el.textContent = translations[currentLang][key] || key;
        el.className   = `status-message show ${type}`;
        setTimeout(() => el.classList.remove('show'), 3500);
    }

    // ------------------------------------------------------------------
    // Copiar resultados al portapapeles
    // ------------------------------------------------------------------
    copyResults() {
        if (!this.model) { this.showStatus('statusNoResults', 'warning'); return; }
        const m = this.model;
        const t = translations[currentLang];
        const text = [
            `===== ${t.headerTitle} =====`,
            `${t.z0Label}: ${m.params.Z0} Ω`,
            `ZL: ${Complex.toString({ r: m.params.ZLr || 0, i: m.params.ZLi || 0 }, 2)} Ω${m.params.isOpen ? ' (Abierto)' : ''}`,
            `${t.freqLabel}: ${(m.params.freq / 1e6).toFixed(3)} MHz`,
            `${t.lengthLabel}: ${m.params.length.toFixed(4)} m`,
            `${t.vfLabel}: ${m.params.vf}`,
            `α: ${m.params.alpha.toFixed(4)} Np/m`,
            `${t.gammaLabel}: ${m.gammaMag.toFixed(4)}`,
            `${t.phaseLabel}: ${m.gammaPhaseDeg.toFixed(2)}°`,
            `${t.vswrLabel}: ${isFinite(m.vswr) ? m.vswr.toFixed(2) : '∞'}`,
            `${t.rlLabel}: ${isFinite(m.returnLoss) ? m.returnLoss.toFixed(2) : '∞'} dB`,
            `${t.zinLabel}: ${Complex.toString(m.zin, 2)} Ω`,
            `${t.lambdaLabel}: ${m.lambda.toFixed(4)} m`,
            `1er máximo |V|: ${m.firstMax.toFixed(4)} m (desde carga)`,
            `1er mínimo |V|: ${m.firstMin.toFixed(4)} m (desde carga)`,
            `Pot. reflejada: ${(m.powerReflected * 100).toFixed(2)} %`,
            `Pérd. desadapt.: ${isFinite(m.mismatchLoss) ? m.mismatchLoss.toFixed(2) : '∞'} dB`,
            '====================================='
        ].join('\n');

        navigator.clipboard.writeText(text)
            .then(() => this.showStatus('statusCopied', 'success'))
            .catch(() => {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                this.showStatus('statusCopied', 'success');
            });
    }

    // ------------------------------------------------------------------
    // Restablecer valores por defecto
    // ------------------------------------------------------------------
    resetToDefault() {
        document.getElementById('z0').value       = '50';
        document.getElementById('z0Unit').value   = '1';
        document.getElementById('zlReal').value   = '75';
        document.getElementById('zlImag').value   = '25';
        document.getElementById('freq').value     = '100';
        document.getElementById('freqUnit').value = '1000000';
        document.getElementById('length').value   = '0.25';
        document.getElementById('lengthUnit').value = '1';
        document.getElementById('vf').value       = '0.66';
        document.getElementById('alpha').value    = '0';
        document.getElementById('alphaUnit').value = '0.1151292546';
        document.getElementById('admittanceMode').checked = false;
        document.getElementById('showConstVswr').checked  = true;
        document.getElementById('openCircuit').checked    = false;
        document.getElementById('zlReal').disabled = false;
        document.getElementById('zlImag').disabled = false;

        this.smith.setMode(false);
        this.smith.setShowConstVswr(true);
        ['z0', 'zlReal', 'zlImag', 'freq', 'length', 'vf'].forEach(id => {
            document.getElementById(id).setAttribute('aria-invalid', 'false');
            document.getElementById(id).classList.remove('error');
        });
        this.calculate();
    }

    // ------------------------------------------------------------------
    // Cargar ejemplo predefinido
    // ------------------------------------------------------------------
    loadExample(type) {
        document.getElementById('openCircuit').checked = false;
        document.getElementById('zlReal').disabled     = false;
        document.getElementById('zlImag').disabled     = false;

        switch (type) {
            case 'corto':
                document.getElementById('zlReal').value = '0';
                document.getElementById('zlImag').value = '0';
                break;
            case 'abierto':
                // Circuito abierto: ZL → ∞, se maneja matemáticamente (Γ_L = +1)
                document.getElementById('openCircuit').checked = true;
                document.getElementById('zlReal').disabled     = true;
                document.getElementById('zlImag').disabled     = true;
                break;
            case 'adaptado':
                document.getElementById('zlReal').value = '50';
                document.getElementById('zlImag').value = '0';
                break;
            case 'lambda4':
                document.getElementById('zlReal').value    = '100';
                document.getElementById('zlImag').value    = '0';
                document.getElementById('length').value    = '0.25';
                document.getElementById('lengthUnit').value = 'lambda';
                break;
        }
        this.calculate();
    }

    // ------------------------------------------------------------------
    // Cambiar tema (oscuro ↔ claro)
    // ------------------------------------------------------------------
    toggleTheme() {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        this.showStatus(
            newTheme === 'dark' ? 'statusThemeDark' : 'statusThemeLight',
            'success'
        );
        if (this.model) this.updateUI();
    }

    // ------------------------------------------------------------------
    // Ayuda contextual
    // ------------------------------------------------------------------
    showHelp() {
        alert(translations[currentLang].helpMessage);
    }

    // ------------------------------------------------------------------
    // Exportar gráficas
    // ------------------------------------------------------------------
    exportCanvas(id, name) {
        const link      = document.createElement('a');
        link.download   = `TL_${name}.png`;
        link.href       = document.getElementById(id).toDataURL();
        link.click();
    }

    exportSmithSVG() {
        const svg        = document.getElementById('smithSvg');
        const serializer = new XMLSerializer();
        const source     = '<?xml version="1.0" standalone="no"?>\r\n' +
                           serializer.serializeToString(svg);
        const link       = document.createElement('a');
        link.download    = 'smith_chart.svg';
        link.href        = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
        link.click();
    }
}

// ------------------------------------------------------------------
// Punto de entrada
// ------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppController();
    setTimeout(() => window.app.calculate(), 150);
});
