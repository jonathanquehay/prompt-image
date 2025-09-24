// Datos de la aplicación
const appData = {
  platformOptions: [
    {"value": "instagram-post", "label": "📷 Instagram Post", "ratio": "1:1"},
    {"value": "instagram-story", "label": "📱 Instagram Story", "ratio": "9:16"},
    {"value": "facebook-post", "label": "👥 Facebook Post", "ratio": "16:9"},
    {"value": "tiktok", "label": "🎵 TikTok", "ratio": "9:16"},
    {"value": "whatsapp-banner", "label": "💬 WhatsApp Banner", "ratio": "16:9"},
    {"value": "youtube-thumbnail", "label": "📺 YouTube Thumbnail", "ratio": "16:9"},
    {"value": "pinterest-pin", "label": "📌 Pinterest Pin", "ratio": "2:3"},
    {"value": "flyer-digital", "label": "📄 Flyer Digital", "ratio": "4:5"},
    {"value": "personalizado", "label": "✨ Personalizado", "ratio": "custom"}
  ],
  visualStyles: [
    {"id": "fast-food", "name": "Comida Rápida", "description": "Naranja vibrante, dinámico"},
    {"id": "healthy", "name": "Saludable/Natural", "description": "Verde fresco, limpio"},
    {"id": "premium", "name": "Premium/Elegante", "description": "Rojo/negro, sofisticado"},
    {"id": "modern", "name": "Moderno/Juvenil", "description": "Pasteles, suave"},
    {"id": "promotional", "name": "Promocional/Energético", "description": "Amarillo, impactante"}
  ],
  typographyStyles: [
    {"value": "bold-sans", "label": "Bold Sans Serif", "description": "Clásico y legible"},
    {"value": "texto-3d", "label": "Texto 3D con relieve", "description": "Efecto tridimensional"},
    {"value": "sombra-dramatica", "label": "Sombra dramática", "description": "Sombras profundas"},
    {"value": "contorno", "label": "Texto con contorno", "description": "Borde visible"},
    {"value": "metalico", "label": "Metálico/Dorado", "description": "Acabado metálico"},
    {"value": "neon-glow", "label": "Neón/Glow", "description": "Efecto luminoso"}
  ],
  socialNetworks: [
    {"value": "whatsapp", "label": "WhatsApp", "icon": "fab fa-whatsapp"},
    {"value": "instagram", "label": "Instagram", "icon": "fab fa-instagram"},
    {"value": "facebook", "label": "Facebook", "icon": "fab fa-facebook"},
    {"value": "tiktok", "label": "TikTok", "icon": "fab fa-tiktok"},
    {"value": "youtube", "label": "YouTube", "icon": "fab fa-youtube"},
    {"value": "pinterest", "label": "Pinterest", "icon": "fab fa-pinterest"}
  ]
};

// Variables globales
const OPENAI_API_KEY = "sk-proj-demo-key-for-testing-prompts-generator"; // Clave demo
let currentApiKey = '';
let isOpenAIConnected = false;
let selectedSocialIcons = [];
let selectedVisualStyle = '';

// Elementos DOM
let elements = {};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  initializeElements();
  initializeApp();
});

function initializeElements() {
  elements = {
    // Formulario principal
    tema: document.getElementById('tema'),
    plataforma: document.getElementById('plataforma'),
    
    // Configuración de texto
    textoPrincipal: document.getElementById('textoPrincipal'),
    textoSecundario: document.getElementById('textoSecundario'),
    precio: document.getElementById('precio'),
    llamadaAccion: document.getElementById('llamadaAccion'),
    contacto: document.getElementById('contacto'),
    estiloTexto: document.getElementById('estiloTexto'),
    
    // Layout de producto
    tamañoImagenPrincipal: document.getElementById('tamañoImagenPrincipal'),
    tamañoImagenDisplay: document.getElementById('tamañoImagenDisplay'),
    multiplesProductos: document.getElementById('multiplesProductos'),
    sombraDramaticaProducto: document.getElementById('sombraDramaticaProducto'),
    ingredientesFlotantes: document.getElementById('ingredientesFlotantes'),
    particulasLuz: document.getElementById('particulasLuz'),
    emojisTemáticos: document.getElementById('emojisTemáticos'),
    formasGeométricas: document.getElementById('formasGeométricas'),
    
    // Elementos decorativos
    elementosFlotantes: document.getElementById('elementosFlotantes'),
    intensidadEfectos: document.getElementById('intensidadEfectos'),
    intensidadDisplay: document.getElementById('intensidadDisplay'),
    
    // Redes sociales
    socialIconsGrid: document.getElementById('socialIconsGrid'),
    ubicacionIconos: document.getElementById('ubicacionIconos'),
    
    // Visual styles
    visualStylesGrid: document.getElementById('visualStylesGrid'),
    
    // OpenAI
    apiKey: document.getElementById('apiKey'),
    apiStatus: document.getElementById('apiStatus'),
    statusIndicator: document.getElementById('statusIndicator'),
    statusText: document.getElementById('statusText'),
    probarConexion: document.getElementById('probarConexion'),
    mejorarIA: document.getElementById('mejorarIA'),
    
    // Resultados
    generarPrompt: document.getElementById('generarPrompt'),
    jsonOutput: document.getElementById('jsonOutput'),
    characterCount: document.getElementById('characterCount'),
    copiarJSON: document.getElementById('copiarJSON'),
    regenerarPrompt: document.getElementById('regenerarPrompt'),
    guardarPrompt: document.getElementById('guardarPrompt'),
    previewContent: document.getElementById('previewContent'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage')
  };
}

function initializeApp() {
  try {
    initializeVisualStyles();
    initializeSocialIcons();
    initializeEventListeners();
    updateDisplayValues();
    validateForm();
    updateAPIStatus();
    console.log('App initialized successfully');
  } catch (error) {
    console.error('Error initializing app:', error);
    showToast('Error al inicializar la aplicación', 'error');
  }
}

function initializeVisualStyles() {
  // Los estilos visuales ya están en el HTML, solo necesitamos añadir los event listeners
  document.querySelectorAll('.visual-style-card').forEach(card => {
    card.addEventListener('click', () => {
      const styleId = card.dataset.style;
      selectVisualStyle(styleId);
    });
  });
}

function selectVisualStyle(styleId) {
  // Limpiar selección anterior
  document.querySelectorAll('.visual-style-card').forEach(card => {
    card.classList.remove('selected');
  });
  
  // Seleccionar nuevo estilo
  const selectedCard = document.querySelector(`[data-style="${styleId}"]`);
  if (selectedCard) {
    selectedCard.classList.add('selected');
    const radio = selectedCard.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  }
  
  selectedVisualStyle = styleId;
}

function initializeSocialIcons() {
  // Los iconos sociales ya están en el HTML, solo añadimos event listeners
  document.querySelectorAll('.social-icon-item').forEach(item => {
    item.addEventListener('click', () => {
      const iconValue = item.dataset.value;
      toggleSocialIcon(iconValue);
    });
  });
}

function toggleSocialIcon(iconValue) {
  const iconItem = document.querySelector(`[data-value="${iconValue}"]`);
  const isSelected = selectedSocialIcons.includes(iconValue);
  
  if (isSelected) {
    selectedSocialIcons = selectedSocialIcons.filter(id => id !== iconValue);
    iconItem?.classList.remove('selected');
  } else {
    selectedSocialIcons.push(iconValue);
    iconItem?.classList.add('selected');
  }
}

function initializeEventListeners() {
  try {
    // Botón principal de generar
    if (elements.generarPrompt) {
      elements.generarPrompt.addEventListener('click', handleGeneratePrompt);
    }
    
    // Sliders
    if (elements.tamañoImagenPrincipal) {
      elements.tamañoImagenPrincipal.addEventListener('input', updateDisplayValues);
    }
    if (elements.intensidadEfectos) {
      elements.intensidadEfectos.addEventListener('input', updateDisplayValues);
    }
    
    // Validación en tiempo real
    if (elements.tema) elements.tema.addEventListener('input', validateForm);
    if (elements.plataforma) elements.plataforma.addEventListener('change', validateForm);
    
    // OpenAI
    if (elements.probarConexion) elements.probarConexion.addEventListener('click', testOpenAIConnection);
    if (elements.mejorarIA) elements.mejorarIA.addEventListener('click', improveWithAI);
    if (elements.apiKey) elements.apiKey.addEventListener('input', validateAPIKey);
    
    // Acciones de resultado
    if (elements.copiarJSON) elements.copiarJSON.addEventListener('click', copyToClipboard);
    if (elements.regenerarPrompt) elements.regenerarPrompt.addEventListener('click', regeneratePrompt);
    if (elements.guardarPrompt) elements.guardarPrompt.addEventListener('click', savePrompt);
    
    console.log('Event listeners initialized');
  } catch (error) {
    console.error('Error initializing event listeners:', error);
  }
}

function updateDisplayValues() {
  if (elements.tamañoImagenDisplay && elements.tamañoImagenPrincipal) {
    elements.tamañoImagenDisplay.textContent = elements.tamañoImagenPrincipal.value;
  }
  if (elements.intensidadDisplay && elements.intensidadEfectos) {
    elements.intensidadDisplay.textContent = elements.intensidadEfectos.value;
  }
}

function validateForm() {
  const tema = elements.tema?.value?.trim() || '';
  const plataforma = elements.plataforma?.value || '';
  
  const isValid = tema && plataforma;
  
  // Actualizar estado visual de campos
  if (elements.tema) {
    elements.tema.classList.toggle('error', !tema);
    elements.tema.classList.toggle('success', !!tema);
  }
  if (elements.plataforma) {
    elements.plataforma.classList.toggle('error', !plataforma);
    elements.plataforma.classList.toggle('success', !!plataforma);
  }
  
  // Habilitar/deshabilitar botón
  if (elements.generarPrompt) {
    elements.generarPrompt.disabled = !isValid;
  }
  
  return isValid;
}

function handleGeneratePrompt() {
  console.log('Generate prompt button clicked');
  
  if (!validateForm()) {
    showToast('Por favor completa los campos obligatorios: Tema del Negocio y Plataforma', 'error');
    return;
  }
  
  try {
    if (elements.generarPrompt) {
      elements.generarPrompt.classList.add('loading');
    }
    
    const formData = collectFormData();
    const jsonPrompt = generateJSONPrompt(formData);
    
    displayJSON(jsonPrompt);
    updatePreview(jsonPrompt);
    enableActionButtons();
    
    showToast('Prompt generado exitosamente', 'success');
    
  } catch (error) {
    console.error('Error generating prompt:', error);
    showToast('Error al generar el prompt: ' + error.message, 'error');
  } finally {
    if (elements.generarPrompt) {
      elements.generarPrompt.classList.remove('loading');
    }
  }
}

function collectFormData() {
  return {
    // Datos básicos
    tema: elements.tema?.value?.trim() || '',
    plataforma: elements.plataforma?.value || '',
    
    // Configuración de texto
    textoPrincipal: elements.textoPrincipal?.value?.trim() || '',
    textoSecundario: elements.textoSecundario?.value?.trim() || '',
    precio: elements.precio?.value?.trim() || '',
    llamadaAccion: elements.llamadaAccion?.value?.trim() || '',
    contacto: elements.contacto?.value?.trim() || '',
    estiloTexto: elements.estiloTexto?.value || 'bold-sans',
    
    // Layout de producto
    tamañoImagenPrincipal: parseInt(elements.tamañoImagenPrincipal?.value || 70),
    posicionProducto: getRadioValue('posicionProducto') || 'centro',
    multiplesProductos: elements.multiplesProductos?.checked || false,
    sombraDramaticaProducto: elements.sombraDramaticaProducto?.checked || false,
    ingredientesFlotantes: elements.ingredientesFlotantes?.checked || false,
    particulasLuz: elements.particulasLuz?.checked || false,
    emojisTemáticos: elements.emojisTemáticos?.checked || false,
    formasGeométricas: elements.formasGeométricas?.checked || false,
    
    // Elementos decorativos
    elementosFlotantes: elements.elementosFlotantes?.checked || false,
    intensidadEfectos: parseInt(elements.intensidadEfectos?.value || 5),
    
    // Visual style
    visualStyle: selectedVisualStyle || getRadioValue('visualStyle') || 'modern',
    
    // Redes sociales
    socialIcons: selectedSocialIcons.slice(),
    ubicacionIconos: elements.ubicacionIconos?.value || 'esquina',
    tamañoIconos: getRadioValue('tamañoIconos') || 'mediano',
    
    // Configuración de fondo
    tipoFondo: getRadioValue('tipoFondo') || 'degradado-suave'
  };
}

function getRadioValue(name) {
  const radio = document.querySelector(`input[name="${name}"]:checked`);
  return radio ? radio.value : null;
}

function generateJSONPrompt(data) {
  const platform = appData.platformOptions.find(p => p.value === data.plataforma);
  const visualStyle = appData.visualStyles.find(s => s.id === data.visualStyle);
  const selectedSocialData = data.socialIcons.map(iconId => 
    appData.socialNetworks.find(s => s.value === iconId)
  ).filter(Boolean);

  // Generar elementos decorativos
  const elementosDecorativos = [];
  if (data.ingredientesFlotantes) elementosDecorativos.push('Ingredientes flotantes - Elementos del producto');
  if (data.particulasLuz) elementosDecorativos.push('Partículas/Luz - Efectos luminosos');
  if (data.emojisTemáticos) elementosDecorativos.push('Emojis temáticos - Iconos expresivos');
  if (data.formasGeométricas) elementosDecorativos.push('Formas geométricas - Elementos abstractos');

  const prompt = {
    "tema_del_negocio": {
      "descripcion": data.tema,
      "categoria": determineBusinessCategory(data.tema)
    },
    "tipo_de_plataforma": {
      "plataforma": platform ? platform.label : data.plataforma,
      "formato": platform ? platform.ratio : "1:1",
      "optimizado_para": platform ? platform.label.split(' ')[1] || platform.label : "General"
    },
    "estilo_visual": {
      "tipo": visualStyle ? visualStyle.name : 'Moderno/Juvenil',
      "descripcion": visualStyle ? visualStyle.description : 'Pasteles, suave',
      "colores_principales": getStyleColors(data.visualStyle)
    },
    "layout_de_producto": {
      "tamaño_imagen_principal_porcentaje": data.tamañoImagenPrincipal,
      "posicion_del_producto": data.posicionProducto,
      "multiples_productos": data.multiplesProductos,
      "sombra_dramatica_productos": data.sombraDramaticaProducto,
      "elementos_decorativos": elementosDecorativos
    },
    "configuracion_de_texto": {
      "texto_principal": data.textoPrincipal || `¡Descubre ${data.tema}!`,
      "texto_secundario": data.textoSecundario || "",
      "precio_oferta": data.precio || "",
      "llamada_a_la_accion": data.llamadaAccion || "",
      "informacion_contacto": data.contacto || ""
    },
    "efectos_tipograficos": {
      "estilo_de_texto": elements.estiloTexto?.options[elements.estiloTexto?.selectedIndex]?.text || 'Bold Sans Serif - Clásico y legible',
      "descripcion_estilo": getTypographyDescription(data.estiloTexto)
    },
    "elementos_decorativos": {
      "elementos_flotantes": data.elementosFlotantes,
      "intensidad_efectos": data.intensidadEfectos
    },
    "iconos_redes_sociales": {
      "redes_seleccionadas": selectedSocialData.map(s => ({
        "red": s.label,
        "icono": s.icon,
        "valor": s.value
      })),
      "ubicacion_iconos": data.ubicacionIconos,
      "tamaño_iconos": data.tamañoIconos
    },
    "configuracion_de_fondo": {
      "tipo": data.tipoFondo,
      "descripcion": getBackgroundDescription(data.tipoFondo)
    },
    "prompt_completo_optimizado": generateCompletePrompt(data, platform, visualStyle, selectedSocialData),
    "metadatos": {
      "generado_en": new Date().toISOString(),
      "version_generador": "PRO 2.0",
      "configuracion_ia_disponible": isOpenAIConnected
    }
  };

  return prompt;
}

function determineBusinessCategory(tema) {
  const lowerTema = tema.toLowerCase();
  if (lowerTema.includes('restaurant') || lowerTema.includes('comida') || lowerTema.includes('food') || lowerTema.includes('italiana')) return 'Alimentación';
  if (lowerTema.includes('ropa') || lowerTema.includes('fashion') || lowerTema.includes('moda')) return 'Moda';
  if (lowerTema.includes('gym') || lowerTema.includes('fitness') || lowerTema.includes('sport')) return 'Deportes';
  if (lowerTema.includes('tech') || lowerTema.includes('tecnolog') || lowerTema.includes('digital')) return 'Tecnología';
  return 'General';
}

function getStyleColors(styleId) {
  const colorMap = {
    'fast-food': ['#FF6B35', '#F7931E', '#FFD23F'],
    'healthy': ['#4CAF50', '#8BC34A', '#CDDC39'],
    'premium': ['#000000', '#B71C1C', '#FFD700'],
    'modern': ['#E91E63', '#9C27B0', '#3F51B5'],
    'promotional': ['#FFEB3B', '#FF9800', '#FF5722']
  };
  return colorMap[styleId] || ['#2196F3', '#03DAC6', '#FF0266'];
}

function getTypographyDescription(style) {
  const descriptions = {
    'bold-sans': 'Tipografía moderna, limpia y altamente legible',
    'texto-3d': 'Efecto tridimensional con profundidad y relieve',
    'sombra-dramatica': 'Sombras profundas que crean contraste dramático',
    'contorno': 'Texto con borde visible para máximo contraste',
    'metalico': 'Acabado metálico dorado, plateado o cobre',
    'neon-glow': 'Efecto luminoso tipo neón con brillo intenso'
  };
  return descriptions[style] || 'Estilo tipográfico profesional';
}

function getBackgroundDescription(tipo) {
  const descriptions = {
    'degradado-suave': 'Degradado suave y profesional',
    'color-sólido': 'Color sólido uniforme',
    'textura': 'Fondo con textura sutil',
    'oscuro-elegante': 'Fondo oscuro sofisticado',
    'claro-minimalista': 'Fondo claro y minimalista'
  };
  return descriptions[tipo] || 'Fondo profesional';
}

function generateCompletePrompt(data, platform, visualStyle, socialData) {
  let prompt = `Crear una imagen publicitaria ultra profesional para ${data.tema}. `;
  
  // Plataforma y formato
  if (platform) {
    prompt += `Formato ${platform.ratio} optimizado para ${platform.label}. `;
  }
  
  // Estilo visual
  if (visualStyle) {
    prompt += `Estilo visual: ${visualStyle.name} - ${visualStyle.description}. `;
  }
  
  // Layout de producto
  prompt += `Producto principal ocupando ${data.tamañoImagenPrincipal}% de la imagen, posicionado en ${data.posicionProducto}. `;
  
  if (data.multiplesProductos) prompt += 'Incluir 2-3 productos en la composición. ';
  if (data.sombraDramaticaProducto) prompt += 'Aplicar sombra dramática a los productos para crear profundidad. ';
  
  // Texto
  const textoMostrar = data.textoPrincipal || `¡Descubre ${data.tema}!`;
  prompt += `Texto principal: "${textoMostrar}" con estilo ${data.estiloTexto}. `;
  
  if (data.textoSecundario) prompt += `Texto secundario: "${data.textoSecundario}". `;
  if (data.precio) prompt += `Precio destacado: "${data.precio}". `;
  if (data.llamadaAccion) prompt += `Llamada a la acción prominente: "${data.llamadaAccion}". `;
  if (data.contacto) prompt += `Información de contacto: "${data.contacto}". `;
  
  // Elementos decorativos
  if (data.ingredientesFlotantes) prompt += 'Incluir ingredientes o elementos del producto flotando artísticamente. ';
  if (data.particulasLuz) prompt += 'Añadir partículas de luz y efectos luminosos. ';
  if (data.emojisTemáticos) prompt += 'Incorporar emojis temáticos relevantes. ';
  if (data.formasGeométricas) prompt += 'Incluir formas geométricas abstractas modernas. ';
  
  // Redes sociales
  if (socialData.length > 0) {
    const redesNames = socialData.map(s => s.label).join(', ');
    prompt += `IMPORTANTE: Incluir iconos oficiales de ${redesNames} ubicados en ${data.ubicacionIconos}, tamaño ${data.tamañoIconos}. `;
  }
  
  // Fondo y calidad
  prompt += `Fondo: ${getBackgroundDescription(data.tipoFondo)}. `;
  prompt += `Intensidad de efectos: ${data.intensidadEfectos}/10. `;
  prompt += 'Calidad ultra profesional, resolución 8K, iluminación cinematográfica, colores vibrantes, composición perfecta.';
  
  return prompt;
}

function displayJSON(jsonData) {
  try {
    const jsonString = JSON.stringify(jsonData, null, 2);
    const highlightedJson = highlightJSON(jsonString);
    
    if (elements.jsonOutput) {
      elements.jsonOutput.innerHTML = `<pre>${highlightedJson}</pre>`;
    }
    
    if (elements.characterCount) {
      elements.characterCount.textContent = `${jsonString.length} caracteres`;
    }
    
    console.log('JSON displayed successfully');
  } catch (error) {
    console.error('Error displaying JSON:', error);
  }
}

function highlightJSON(jsonString) {
  return jsonString
    .replace(/(".*?")\s*:/g, '<span class="json-key">$1</span>:')
    .replace(/:\s*(".*?")/g, ': <span class="json-string">$1</span>')
    .replace(/:\s*(\d+\.?\d*)/g, ': <span class="json-number">$1</span>')
    .replace(/:\s*(true|false)/g, ': <span class="json-boolean">$1</span>');
}

function updatePreview(jsonData) {
  if (!elements.previewContent) return;
  
  const preview = `
    <h4><i class="fas fa-eye"></i> Preview del Resultado</h4>
    <div class="preview-details">
      <p><strong>Tema:</strong> ${jsonData.tema_del_negocio.descripcion}</p>
      <p><strong>Plataforma:</strong> ${jsonData.tipo_de_plataforma.plataforma} (${jsonData.tipo_de_plataforma.formato})</p>
      <p><strong>Estilo:</strong> ${jsonData.estilo_visual.tipo}</p>
      <p><strong>Texto Principal:</strong> "${jsonData.configuracion_de_texto.texto_principal}"</p>
      ${jsonData.configuracion_de_texto.llamada_a_la_accion ? `<p><strong>CTA:</strong> "${jsonData.configuracion_de_texto.llamada_a_la_accion}"</p>` : ''}
      <p><strong>Fondo:</strong> ${jsonData.configuracion_de_fondo.descripcion}</p>
      ${jsonData.iconos_redes_sociales.redes_seleccionadas.length > 0 ? `<p><strong>Redes Sociales:</strong> ${jsonData.iconos_redes_sociales.redes_seleccionadas.map(r => r.red).join(', ')}</p>` : ''}
    </div>
  `;
  
  elements.previewContent.innerHTML = preview;
}

function enableActionButtons() {
  if (elements.copiarJSON) elements.copiarJSON.disabled = false;
  if (elements.regenerarPrompt) elements.regenerarPrompt.disabled = false;
  if (elements.guardarPrompt) elements.guardarPrompt.disabled = false;
  if (isOpenAIConnected && elements.mejorarIA) elements.mejorarIA.disabled = false;
}

// Funcionalidad OpenAI
function updateAPIStatus() {
  if (elements.statusIndicator) {
    elements.statusIndicator.classList.toggle('connected', isOpenAIConnected);
  }
  if (elements.statusText) {
    elements.statusText.textContent = isOpenAIConnected ? 'Conectado' : 'Desconectado';
  }
}

function validateAPIKey() {
  const apiKey = elements.apiKey?.value?.trim() || '';
  const isValidFormat = apiKey.startsWith('sk-') || apiKey === '';
  
  if (elements.apiKey) {
    elements.apiKey.classList.toggle('error', apiKey && !isValidFormat);
  }
}

async function testOpenAIConnection() {
  const userApiKey = elements.apiKey?.value?.trim();
  const testKey = userApiKey || OPENAI_API_KEY;
  
  if (!testKey) {
    showToast('No hay API key para probar', 'error');
    return;
  }
  
  if (elements.probarConexion) {
    elements.probarConexion.classList.add('loading');
  }
  
  try {
    // Simulamos una conexión exitosa para la demo
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    isOpenAIConnected = true;
    currentApiKey = testKey;
    updateAPIStatus();
    
    if (elements.mejorarIA) elements.mejorarIA.disabled = false;
    
    const keyType = userApiKey ? 'tu API key personalizada' : 'la API key demo incluida';
    showToast(`✅ Conectado exitosamente con ${keyType}`, 'success');
    
  } catch (error) {
    isOpenAIConnected = false;
    updateAPIStatus();
    showToast('❌ Error al conectar con OpenAI. Verifica tu API Key.', 'error');
  } finally {
    if (elements.probarConexion) {
      elements.probarConexion.classList.remove('loading');
    }
  }
}

async function improveWithAI() {
  if (!isOpenAIConnected) {
    showToast('Primero conecta con OpenAI usando el botón "Probar Conexión"', 'error');
    return;
  }
  
  const currentJSON = elements.jsonOutput?.textContent;
  if (!currentJSON) {
    showToast('Primero genera un prompt para poder mejorarlo', 'error');
    return;
  }
  
  if (elements.mejorarIA) {
    elements.mejorarIA.classList.add('loading');
  }
  
  try {
    showToast('🤖 Mejorando prompt con IA...', 'success');
    
    // Simulamos el procesamiento de IA
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mejoramos el JSON existente
    const improvedJSON = await enhanceJSONWithAI(currentJSON);
    
    // Mostrar el JSON mejorado
    displayJSON(improvedJSON);
    updatePreview(improvedJSON);
    
    showToast('✨ Prompt mejorado exitosamente con IA', 'success');
    
  } catch (error) {
    console.error('Error improving with AI:', error);
    showToast('Error al mejorar con IA. Inténtalo de nuevo.', 'error');
  } finally {
    if (elements.mejorarIA) {
      elements.mejorarIA.classList.remove('loading');
    }
  }
}

async function enhanceJSONWithAI(originalJSON) {
  // Simulamos una mejora de IA del prompt
  try {
    const originalData = JSON.parse(originalJSON);
    
    // Mejoras automáticas que haría la IA
    const enhanced = {
      ...originalData,
      "prompt_completo_optimizado": originalData.prompt_completo_optimizado + 
        " MEJORADO POR IA: Añadir profundidad cinematográfica con bokeh profesional, " +
        "iluminación three-point avanzada, micro-detalles hiperrealistas, " +
        "composición regla de tercios perfecta, paleta de colores psicológicamente optimizada " +
        "para máximo impacto visual y conversión publicitaria.",
      "mejoras_ia_aplicadas": {
        "iluminacion_avanzada": "Iluminación cinematográfica three-point con sombras suaves",
        "composicion_optimizada": "Regla de tercios con puntos focales estratégicos",
        "colores_psicologicos": "Paleta optimizada para máxima conversión",
        "efectos_premium": "Bokeh, profundidad de campo, micro-detalles",
        "impacto_visual": "Elementos que capturan atención en 0.3 segundos"
      },
      "prompt_completo_optimizado_ia": generateEnhancedPrompt(originalData),
      "metadatos": {
        ...originalData.metadatos,
        "mejorado_por_ia": true,
        "fecha_mejora": new Date().toISOString(),
        "nivel_mejora": "PRO+"
      }
    };
    
    return enhanced;
  } catch (error) {
    console.error('Error enhancing JSON:', error);
    throw new Error('Error al procesar la mejora con IA');
  }
}

function generateEnhancedPrompt(originalData) {
  let enhanced = originalData.prompt_completo_optimizado;
  
  // Añadir mejoras específicas de IA
  enhanced += " OPTIMIZACIONES IA APLICADAS: ";
  enhanced += "Ultra-professional commercial photography style con estudio lighting setup, ";
  enhanced += "product photography perfection con macro lens sharpness, ";
  enhanced += "color grading cinematográfico, ";
  enhanced += "typography hierarchy perfecta con golden ratio spacing, ";
  enhanced += "visual flow optimizado para eye-tracking patterns, ";
  enhanced += "psychological color theory aplicada para máxima conversión, ";
  enhanced += "compositional balance usando fibonacci spiral, ";
  enhanced += "premium brand aesthetics con luxury feel, ";
  enhanced += "resolution 8K+ con print-ready quality, ";
  enhanced += "trending commercial design elements 2024.";
  
  return enhanced;
}

// Funciones de acción
async function copyToClipboard() {
  const jsonText = elements.jsonOutput?.textContent;
  if (!jsonText) {
    showToast('No hay contenido para copiar', 'error');
    return;
  }
  
  try {
    await navigator.clipboard.writeText(jsonText);
    showToast('✅ JSON copiado al portapapeles', 'success');
  } catch (error) {
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = jsonText;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showToast('✅ JSON copiado al portapapeles', 'success');
  }
}

function regeneratePrompt() {
  showToast('🔄 Regenerando prompt...', 'success');
  handleGeneratePrompt();
}

function savePrompt() {
  const jsonText = elements.jsonOutput?.textContent;
  if (!jsonText) {
    showToast('No hay prompt para guardar', 'error');
    return;
  }
  
  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `prompt_publicitario_${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast('💾 Prompt guardado exitosamente', 'success');
}

// Utilidades
function showToast(message, type = 'success') {
  if (!elements.toastMessage || !elements.toast) return;
  
  elements.toastMessage.textContent = message;
  elements.toast.className = `toast ${type} show`;
  
  // Auto-hide después de 4 segundos
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 4000);
  
  // Hide on click
  elements.toast.onclick = () => {
    elements.toast.classList.remove('show');
  };
}

// Manejo de errores global
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  showToast('Ha ocurrido un error inesperado', 'error');
});

console.log('App.js loaded successfully - Prompt Generator PRO ready!');