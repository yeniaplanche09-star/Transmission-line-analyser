================================================================================
 CALCULADORA PROFESIONAL DE LÍNEAS DE TRANSMISIÓN — RF & Microondas
 Versión 2.0 | Semestre I-2026
================================================================================

DESCRIPCIÓN
-----------
Aplicación web profesional para el análisis de líneas de transmisión en RF y
microondas. Permite calcular y visualizar los parámetros eléctricos de una línea
a partir de su impedancia característica, carga, frecuencia, longitud, factor de
velocidad y constante de atenuación.

Desarrollada como proyecto de la asignatura Optativa I: Aplicaciones Web,
Facultad de Ingenierías en Telecomunicaciones, Informática y Biomédica —
Universidad de Oriente.

--------------------------------------------------------------------------------
ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------

transmission-line-analyzer/
│
├── index.html          → Estructura HTML5 semántica (sin CSS ni JS embebido)
├── styles.css          → Todos los estilos (variables, layout, responsive, a11y)
├── README.txt          → Este archivo
├── LLMs.txt            → Historial de interacciones con modelos de lenguaje
│
└── js/
    ├── themes.js       → Configuración y aplicación de temas claro/oscuro
    ├── i18n.js         → Traducciones y sistema de internacionalización (ES/EN)
    ├── complex.js      → Aritmética de números complejos (add, mul, div, tanh…)
    ├── model.js        → Modelo físico de la línea (γ = α + jβ, Zin, Γ, ROE…)
    ├── smith.js        → Renderizado SVG del Diagrama de Smith
    ├── chart.js        → Gráficas Canvas (distribución V/I, onda estacionaria)
    └── app.js          → Controlador principal: eventos, validación, exportación

--------------------------------------------------------------------------------
FUNCIONALIDADES
--------------------------------------------------------------------------------

• Cálculo de coeficiente de reflexión Γ (magnitud y fase)
• ROE / VSWR y Return Loss en dB
• Impedancia de entrada Zin con la fórmula general tanh(γl) — incluye pérdidas
• Longitud de onda λ y posición del primer máximo/mínimo de tensión
• Potencia reflejada y pérdida por desadaptación (mismatch loss)

VISUALIZACIONES:
• Diagrama de Smith interactivo (SVG) con arcos paramétricos precisos
  - Modo impedancia / admitancia conmutables
  - Círculo de ROE constante (activable/desactivable)
  - Tooltip interactivo al pasar el cursor
• Distribución V/I a lo largo de la línea (Canvas) con doble eje Y independiente
• Onda estacionaria desde la carga hasta el generador (Canvas)

CASOS ESPECIALES MANEJADOS CORRECTAMENTE:
• Circuito abierto (ZL → ∞): Γ_L = +1, Zin = Z0/tanh(γl) — sin trucos numéricos
• Cortocircuito en modo admitancia: yn → ∞, posicionado en Γ = −1
• Líneas con pérdidas: α ≠ 0 en dB/m o Np/m, envolvente e^(−αz) en gráficas

OTROS:
• Tema claro / oscuro con persistencia en localStorage
• Bilingüe: Español / English
• Ejemplos predefinidos: Corto, Abierto, Adaptado (matched), λ/4
• Exportar gráficas: PNG (Canvas) y SVG (Smith chart)
• Copiar resultados al portapapeles
• Accesible: atributos ARIA, navegación por teclado, skip link, alto contraste

--------------------------------------------------------------------------------
CÓMO USAR
--------------------------------------------------------------------------------

1. Clonar o descargar el repositorio.
2. Abrir index.html en cualquier navegador moderno (Chrome, Firefox, Edge, Safari).
   No requiere servidor ni dependencias externas (solo Font Awesome via CDN).
3. Ingresar los parámetros de la línea en el panel izquierdo.
4. Presionar "Calcular" o usar los chips de ejemplos predefinidos.
5. Los resultados y visualizaciones se actualizan automáticamente.

--------------------------------------------------------------------------------
PARÁMETROS DE ENTRADA
--------------------------------------------------------------------------------

Z₀       Impedancia característica de la línea          [Ω, kΩ]
ZL       Impedancia de carga (parte real e imaginaria)  [Ω]
f        Frecuencia de operación                        [Hz, kHz, MHz, GHz]
l        Longitud de la línea                           [m, cm, mm, λ]
vf       Factor de velocidad v/c                        [0.01 – 1.0]
α        Constante de atenuación (0 = sin pérdidas)     [dB/m, Np/m]

--------------------------------------------------------------------------------
TECNOLOGÍAS UTILIZADAS
--------------------------------------------------------------------------------

• HTML5 semántico (roles ARIA, skip link, live regions)
• CSS3 con variables personalizadas (custom properties), Grid, Flexbox, media queries
• JavaScript ES6+ (clases, arrow functions, destructuring, async/await)
• Canvas API — gráficas V/I y onda estacionaria
• SVG nativo — Diagrama de Smith
• Web Storage API (localStorage) — persistencia de tema e idioma
• Font Awesome 6.4 (CDN) — iconografía

Sin frameworks ni bibliotecas externas de JavaScript.

--------------------------------------------------------------------------------
FÓRMULAS IMPLEMENTADAS
--------------------------------------------------------------------------------

Constante de propagación:   γ = α + jβ,   β = 2π/λ = 2πf/(vf·c)

Coeficiente de reflexión:   Γ_L = (ZL − Z0) / (ZL + Z0)

Impedancia de entrada:      Zin = Z0 · [ZL + Z0·tanh(γl)] / [Z0 + ZL·tanh(γl)]

  Caso abierto (ZL→∞):     Zin = Z0 / tanh(γl)
  Sin pérdidas (α=0):       tanh(jβl) = j·tan(βl)  →  fórmula clásica

Distribución de tensión:    |V(z)| = e^(−αz) · |1 + Γ_L · e^(−2γd)|

ROE (VSWR):                 S = (1 + |Γ|) / (1 − |Γ|)

Return Loss:                RL = −20·log₁₀(|Γ|)  [dB]

--------------------------------------------------------------------------------
AUTORES
--------------------------------------------------------------------------------

Estudiantes de Ingeniería en Telecomunicaciones
Facultad de Ingenierías en Telecomunicaciones, Informática y Biomédica
Universidad de Oriente — Semestre I-2026

================================================================================
