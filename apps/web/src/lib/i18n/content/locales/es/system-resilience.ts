import type { ContentDictionary } from "../../../content-engine";

const dict: ContentDictionary = {
  "No travel/overshoot, mutes audio": "Sin desplazamiento ni rebote; silencia el audio",
  "Matches reduced-transparency opaque chrome": "Iguala el borde opaco al reducir transparencia",
  "Boosts borders, ink & focus outline": "Refuerza bordes, tinta y anillo de foco",
  "OS high-contrast tokens + explicit borders":
    "Tokens de alto contraste del sistema y bordes explícitos",
  "Polite for sync, alert for critical errors":
    "Modo polite para sincronización y alert para errores críticos",
  "Less motion": "Menos movimiento",
  "Solid backgrounds": "Fondos sólidos",
  "High contrast": "Alto contraste",
  "Follow system colors": "Seguir colores del sistema",
  Reset: "Restablecer",
  Preferences: "Preferencias",
  "Production release": "Versión de producción",
  "WCAG AA Pass": "WCAG AA superado",
  "Saving...": "Guardando…",
  "Save settings": "Guardar ajustes",
  "Notification URL": "URL de notificación",
  "Auto check": "Comprobación automática",
  "ARIA live announcements": "Avisos en vivo ARIA",
  "Gentle notice": "Aviso discreto",
  "Urgent alert": "Alerta urgente",
  "Settings saved (#{liveCount})": "Ajustes guardados (n.º {liveCount})",
  "Signing key expired (#{liveCount})": "Clave de firma caducada (n.º {liveCount})",
  "Reference Tokens": "Tokens de referencia",
  "Mirrors directional arrows & chevrons only": "Invierte solo flechas direccionales y cheurones",
  "Replaces physical left/right spacing": "Sustituye el espaciado físico izquierdo/derecho",
  "Accent borders & alignment follow dir": "Los bordes de acento y la alineación siguen a dir",
  "Protects flex rows from long-label overflow":
    "Evita el desbordamiento por etiquetas largas en filas flex",
  "Arabic (RTL)": "Árabe (RTL)",
  "Long copy (DE)": "Texto largo (DE)",
  "Bidi layout": "Diseño bidireccional",
  "Component reuses": "Reutilizaciones de componentes",
  "Accessibility checks passed": "Comprobaciones de accesibilidad superadas",
  "Median response (ms)": "Respuesta mediana (ms)",
  "Back online — synced {flushed} local edits":
    "De nuevo en línea: {flushed} cambios locales sincronizados",
  "Forces crisp white paper even from dark mode":
    "Fuerza papel blanco nítido incluso desde el modo oscuro",
  "Strips floating glass, docks & interactive chrome":
    "Oculta capas de vidrio, barras inferiores y controles interactivos",
  "Prevents page-break slicing across cards":
    "Evita que los saltos de página corten tarjetas y tablas",
  "Keeps cached view readable & queues safe edits":
    "Mantiene legible la vista en caché y encola cambios seguros",
  "Switch screen, print, and offline modes":
    "Cambiar entre modos de pantalla, impresión y sin conexión",
  Screen: "Pantalla",
  "Print\u0000打印": "Impresión",
  "Offline\u0000断网": "Sin conexión",
  Report: "Informe",
  "Offline\u0000离线只读": "Sin conexión",
  Live: "En línea",
  "{queuedEdits} queued": "{queuedEdits} en cola",
  "Queue note (+1)": "Encolar nota (+1)",
  "Publish (online only)": "Publicar (requiere conexión)",
  "Print\u0000打印预览": "Imprimir",
  Export: "Exportar",
  "You are offline · Showing cached snapshot": "Sin conexión · Mostrando instantánea en caché",
  Retry: "Reintentar",
  "Reconnect & Sync": "Reconectar y sincronizar",
  "{queuedEdits} locally queued edits will sync automatically once online{v1}.":
    "{queuedEdits} cambios en cola local se sincronizarán automáticamente al volver a estar en línea{v1}.",
  "Tone UI Quality Report · Nov 2026": "Informe de calidad de Tone UI · Nov 2026",
  "Page 1 of 1": "Página 1 de 1",
  "Q4 Design System Quality Report": "Informe de calidad del sistema de diseño (T4)",
  "Period: 2026-11-01 — 2026-11-30": "Periodo: 2026-11-01 — 2026-11-30",
  "Status: Passed": "Estado: superado",
  "Cached 3m ago": "En caché hace 3 min",
  "Real-time": "Tiempo real",
  Metric: "Métrica",
  "This month": "Este mes",
  Change: "Variación",
  "Mask secrets by default, keep prefix/suffix":
    "Oculta secretos por defecto manteniendo prefijo y sufijo",
  "Auto-hides revealed secrets to prevent shoulder surfing":
    "Vuelve a ocultar secretos revelados para evitar miradas indiscretas",
  "Equal-weight Decline and Allow": "Mismo peso visual para Rechazar y Permitir",
  "Telemetry & AI grants revocable anytime":
    "Permisos de telemetría e IA revocables en cualquier momento",
  "Turn off all sharing": "Desactivar todo el uso compartido",
  "Ask again": "Volver a preguntar",
  enabled: "activos",
  Privacy: "Privacidad",
  "Keys stay hidden by default": "Las claves permanecen ocultas por defecto",
  "Auto-mask in {remaskLeft}s": "Se ocultará en {remaskLeft} s",
  Masked: "Oculta",
  "Production key · Read-only": "Clave de producción · Solo lectura",
  "Hide API key": "Ocultar clave API",
  "Reveal API key": "Mostrar clave API",
  Hide: "Ocultar",
  Reveal: "Mostrar",
  Copied: "Copiado",
  "Copy\u0000复制": "Copiar",
  "Recovery phone": "Teléfono de recuperación",
  "Hold to reveal": "Mantén pulsado para ver",
  "Clipboard on paste": "Portapapeles al pegar",
  Granted: "Permitido",
  Declined: "Rechazado",
  Pending: "Pendiente",
  "Once allowed, pasted color values are recognized on your device. Turn it off anytime.":
    "Al permitirlo, los valores de color pegados se reconocen en tu dispositivo. Puedes desactivarlo en cualquier momento.",
  "No problem — you can type color values by hand, nothing is limited.":
    "Sin problema: puedes escribir los valores de color a mano sin perder funciones.",
  "We'd like to read pasted color values. Recognition happens on your device, never uploaded.":
    "Queremos leer los valores de color que pegues. El reconocimiento ocurre en tu dispositivo y nunca se sube.",
  "Not now": "Ahora no",
  Allow: "Permitir",
  "Revoke permission": "Revocar permiso",
  "Review permission": "Revisar permiso",
  "Anonymous crash reports": "Informes anónimos de fallos",
  "On · No personal content": "Activo · Sin contenido personal",
  "Off · Stays on your device": "Desactivado · Permanece en tu dispositivo",
  "Let AI read current design tokens": "Permitir que la IA lea los tokens de diseño actuales",
  "On · This session only": "Activo · Solo esta sesión",
  "Off · Canvas is private": "Desactivado · Lienzo privado",
  "Sync changes to your own service": "Sincronizar cambios con tu propio servicio",
  "On · Pushes on change": "Activo · Envía al cambiar",
  "Off · No external calls": "Desactivado · Sin llamadas externas",
  "Registry Index": "Índice del registro",
  "Base Tokens": "Tokens base",
  "Theme Preset": "Preajuste de tema",
  "SwiftUI Tokens": "Tokens de SwiftUI",
  "58-Comp SwiftPM Package": "Paquete SwiftPM de 58 componentes",
  "Compose Theme": "Tema de Compose",
  "58-Comp Compose Package": "Paquete Compose de 58 componentes",
  "WeChat Mini Program": "WeChat Mini Program",
  "WXSS Styles": "Estilos WXSS",
  "58-Comp MiniProgram Package": "Paquete MiniProgram de 58 componentes",
  "GenUI Guide": "Guía GenUI",
  "OpenUI Library": "Biblioteca OpenUI",
  "A2UI 1.0 Catalog": "Catálogo A2UI 1.0",
  "8 IM/Email Channels": "8 canales de mensajería y correo",
  "W3C DTCG JSON": "JSON W3C DTCG",
  "Figma Variables": "Variables de Figma",
  "52-Rule Catalog": "Catálogo de 52 reglas",
  "packages/native-swift + adaptive sRGB / .continuous / .glassEffect":
    "packages/native-swift + sRGB adaptativo / .continuous / .glassEffect",
  "packages/native-kotlin + M3 ColorScheme + concentricRadius":
    "packages/native-kotlin + M3 ColorScheme + radios concéntricos",
  "Single-source Flutter M3, React Native / NativeWind & HarmonyOS ArkTS bridges":
    "Puentes de fuente única para Flutter M3, React Native / NativeWind y HarmonyOS ArkTS",
  "Zero-hex semantic CSS bridges for VitePress, Starlight & Fumadocs":
    "Puentes CSS semánticos sin hex para VitePress, Starlight y Fumadocs",
  "packages/native-miniprogram + page vars & .tone-dark":
    "packages/native-miniprogram + variables de página y .tone-dark",
  "Single-source 58-comp OpenUI & Google A2UI 1.0 manifests":
    "Manifiestos de fuente única con 58 componentes para OpenUI y Google A2UI 1.0",
  "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram & Email":
    "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram y correo",
  "2025.10 exchange standard + Light/Dark modes & codeSyntax":
    "Estándar de intercambio 2025.10 + modos claro/oscuro y codeSyntax",
  "Select target platform": "Seleccionar plataforma destino",
  Delivery: "Distribución",
  "Platform notes": "Notas de plataforma",
  Resources: "Recursos",
  "Copy\u0000复制代码": "Copiar",
  Compact: "Compacta",
  Default: "Estándar",
  Spacious: "Amplia",
  "Live Preview": "Vista previa en vivo",
  "Interactive Light & Dark live stage covering core variants and states.":
    "Escenario interactivo claro y oscuro con variantes y estados clave.",
  "Install & Dependencies": "Instalación y dependencias",
  "Single-component CLI command with explicit npm and registry dependencies.":
    "Comando CLI por componente con dependencias explícitas de npm y registro.",
  Anatomy: "Anatomía",
  "Compound sub-part hierarchy, semantic data-slot map, and minimal JSX skeleton.":
    "Jerarquía de subcomponentes, mapa semántico de data-slot y esqueleto JSX mínimo.",
  "Props & Types": "Props y tipos",
  "Auto-extracted from TypeScript AST and JSDoc comments with zero manual drift.":
    "Extraído automáticamente del AST de TypeScript y JSDoc sin desfase manual.",
  Accessibility: "Accesibilidad",
  "Documents ARIA roles, keyboard maps, focus recovery, and CJK IME safety.":
    "Documenta roles ARIA, atajos de teclado, recuperación de foco y seguridad CJK IME.",
  "Craft Standards": "Estándares de calidad",
  "Canonical composition patterns, semantic token boundaries, and cross-platform standards.":
    "Patrones canónicos de composición, límites de tokens semánticos y estándares multiplataforma.",
  "Identifies compound sub-parts cleanly": "Identifica con claridad las subpiezas compuestas",
  "Drives state CSS cleanly via data attributes":
    "Controla el CSS de estado mediante atributos de datos",
  "Type-safe Base UI polymorphic host swapping": "Cambio polimórfico seguro con Base UI render",
  "Single consumer className passed last": "Un único className del consumidor al final",
  "Forwards native props; Omit on collisions": "Reenvía props nativas y usa Omit en colisiones",
  "Blocks premature Enter during IME input": "Bloquea Enter prematuro durante composición IME",
  "Cross-framework class & data-* contract":
    "Contrato multi-framework de clases y atributos data-*",
  "AST-generated component docs & props": "Documentación y props generados desde el AST",
  "Composition over Prop Soup": "Composición frente a exceso de props",
  "Release · v1.0": "Lanzamiento · v1.0",
  Ready: "Listo",
  Edit: "Editar",
  "Each sub-part composes independently—adding or removing slots requires zero new boolean props.":
    "Cada subpieza se compone por separado: añadir o quitar espacios no exige nuevas props booleanas.",
  Publish: "Publicar",
  "Headless behavior & ARIA": "Comportamiento sin estilos y ARIA",
  "Styled + data-slot unit": "Unidad estilizada con data-slot",
  "Composed domain pattern": "Patrón de dominio compuesto",
  "Full page layout shell": "Estructura completa de página",
  "Compound Parts JSX": "JSX de piezas compuestas",
  "Data Attributes Contract": "Contrato de atributos de datos",
  "Webhook Signature": "Firma de webhook",
  Syncing: "Sincronizando",
  Invalid: "No válido",
  "Border emphasis, disabled dimming, and chevron rotation are driven purely by data-state and data-invalid.":
    "El énfasis del borde, la atenuación al desactivar y la rotación del cheurón dependen solo de data-state y data-invalid.",
  "Live DOM Attributes": "Atributos DOM en vivo",
  "Semantic Data Selectors": "Selectores semánticos de datos",
  "DOM Contract v1 States": "Estados de DOM Contract v1",
  "Semantic part ID": "ID semántico de pieza",
  "Open / active state": "Estado abierto o activo",
  "Async loading lock": "Bloqueo de carga asíncrona",
  "Validation state": "Estado de validación",
  "Polymorphism: Base UI render": "Polimorfismo: Base UI render",
  "Select polymorphic host element": "Seleccionar elemento anfitrión polimórfico",
  "Open contract": "Abrir contrato",
  "Polymorphic link host": "Enlace polimórfico",
  "Headless trigger composition": "Composición con disparador headless",
  "State & Styling Precedence": "Precedencia de estado y estilos",
  "Controllable State": "Estado controlable",
  Uncontrolled: "No controlado",
  "Uncontrolled density picker": "Selector de densidad no controlado",
  Controlled: "Controlado",
  "Controlled density picker": "Selector de densidad controlado",
  "Force compact": "Forzar compacta",
  "Force spacious": "Forzar amplia",
  "4-Layer Styling Precedence": "Precedencia de estilos en 4 capas",
  "Toggle variant": "Alternar variante",
  "Select className override": "Seleccionar anulación de className",
  None: "Ninguna",
  "Save changes": "Guardar cambios",
  Base: "Base",
  Variant: "Variante",
  "Types, Forwarding & A11y": "Tipos, reenvío y accesibilidad",
  "Native Props & JSDoc AST": "Props nativas y AST JSDoc",
  "IME Guard & Focus Defaults": "Protección IME y foco por defecto",
  "Simulate IME": "Simular IME",
  "Type & press Enter to test": "Escribe y pulsa Enter para probar",
  "IME submission guard test input": "Campo de prueba de protección IME",
  composing: "componiendo",
  Submitted: "Enviado",
  "Blocked Enter during composition: {value}": "Enter bloqueado durante la composición: {value}",
  "Submitted cleanly: {value}": "Enviado correctamente: {value}",
  "Press Enter to verify guard": "Pulsa Enter para verificar la protección",
  "Full keyboard map": "Mapa completo de teclado",
  "Double-ring focus": "Foco de doble anillo",
  "Synced with data-*": "Sincronizado con data-*",
  "Touch & iOS floor": "Área táctil y mínimo iOS",
  "Registry & Docs Anatomy": "Anatomía del registro y la documentación",
  "Switch registry manifest": "Cambiar manifiesto del registro",
  "Component Docs Anatomy": "Anatomía de documentación de componentes",
  "Component docs sections": "Secciones de documentación de componentes",
  "Reference Contracts": "Contratos de referencia",
  Back: "Volver",
  "Workspace Settings": "Ajustes del espacio de trabajo",
  "Design tokens": "Tokens de diseño",
  Reviewed: "Revisado",
  "Token updates are reviewed and ready to ship":
    "Los cambios de tokens están revisados y listos para publicar",
  "Color and spacing tokens for this release passed contrast checks and are ready to sync across Web and native repositories.":
    "Los tokens de color y espaciado de esta versión superaron las pruebas de contraste y están listos para sincronizarse entre los repositorios Web y nativos.",
  "Contrast checked": "Contraste verificado",
  "Approve & Publish": "Aprobar y publicar",
  "See changes": "Ver cambios",
  "Keep reviewing": "Seguir revisando",
  " (retried {retryAttempts}×)": " (reintentado {retryAttempts}×)",
  "base.json installs Sand tokens, 3-tier density & G² radii":
    "base.json instala tokens Sand, densidad en 3 niveles y radios G²",
  "L1–L4 copy clean source directly into src/components/ui/":
    "L1–L4 copian código fuente limpio directamente en src/components/ui/",
  "Static themes/<preset>.json or offline tone.mjs theme derives AA pairs":
    "Los archivos estáticos themes/<preset>.json o tone.mjs theme sin conexión generan pares AA",
  "Built on @base-ui/react with keyboard & ARIA semantics":
    "Construido sobre @base-ui/react con semántica de teclado y ARIA",
  "Dynamic UIColor/NSColor traits switch light/dark sRGB":
    "Los rasgos dinámicos UIColor/NSColor alternan sRGB claro y oscuro",
  "Surfaces use .continuous corners; floating chrome bridges .glassEffect()":
    "Las superficies usan esquinas .continuous y los elementos flotantes conectan con .glassEffect()",
  "Standalone SwiftPM GenUI package (packages/native-swift) ships 58 SwiftUI components & Flat Element Map renderer":
    "El paquete independiente SwiftPM GenUI (packages/native-swift) incluye 58 componentes SwiftUI y renderizador Flat Element Map",
  "Acoustic cues map 1:1 to UIFeedbackGenerator with zero-drift Web token parity":
    "Las señales acústicas se asignan 1:1 a UIFeedbackGenerator con paridad total de tokens respecto a Web",
  "Exports M3 light/dark ColorScheme & concentricRadius() helper":
    "Exporta ColorScheme claro/oscuro de Material 3 y el auxiliar concentricRadius()",
  "RenderEffect blur on API 31+; solid opaque fallback below":
    "Desenfoque RenderEffect en API 31+ y respaldo sólido opaco en versiones anteriores",
  "Standalone Gradle Compose GenUI package (packages/native-kotlin) ships 58 components verified under Light/Dark Skiko rendering":
    "El paquete independiente Gradle Compose GenUI (packages/native-kotlin) incluye 58 componentes verificados en renderizado Skiko claro/oscuro",
  "Tactile cues map directly to Compose HapticFeedbackType":
    "Las señales táctiles se asignan directamente a HapticFeedbackType de Compose",
  "Declares --tone-* on page with dark-mode media & .tone-dark toggle":
    "Declara --tone-* en page con consulta de modo oscuro y conmutador .tone-dark",
  "Ships .tone-card, .tone-optical-grid & safe-area tokens via single @import":
    "Incluye .tone-card, .tone-optical-grid y tokens de área segura mediante un único @import",
  "Standalone Mini Program GenUI package (packages/native-miniprogram) covers 58 native components & state binding":
    "El paquete independiente GenUI para miniprograma (packages/native-miniprogram) cubre 58 componentes nativos y enlace de estado",
  "Zero build plugin required; renders the same declarative ToneSpec JSON":
    "Sin plugins de compilación; renderiza el mismo ToneSpec JSON declarativo",
  "Exports W3C DTCG 2025.10 & Light/Dark Figma Variables for Style Dictionary pipelines":
    "Exporta W3C DTCG 2025.10 y Figma Variables claro/oscuro para flujos de Style Dictionary",
  "Publishes pure-static OpenUI library (openui-library.json), Google A2UI 1.0 catalog (a2ui-catalog.json) & L2 GenUI guide":
    "Publica de forma estática la biblioteca OpenUI (openui-library.json), el catálogo Google A2UI 1.0 (a2ui-catalog.json) y la guía L2 de GenUI",
  "Includes 8-channel Anti-LCD IM/Email compiler engine (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email)":
    "Incluye motor compilador Anti-LCD para 8 canales de mensajería y correo (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram y correo)",
  "Zero-server llms.txt + 52-rule three-layer CLI (24 static + 16 visual + 12 motion via zero-Playwright CDP) + W3C WebMCP bridge":
    "llms.txt sin servidor + CLI de 52 reglas en tres capas (24 estáticas + 16 visuales + 12 de movimiento por CDP sin Playwright) + puente W3C WebMCP",
  "Auto-extracted from TypeScript AST and JSDoc.":
    "Extraído automáticamente del AST de TypeScript y JSDoc.",
  "RTL & I18n Tokens": "Tokens de RTL e i18n",
  "Privacy & Trust Tokens": "Tokens de privacidad y confianza",
};

export default dict;
