// Application data based on successful design patterns
const appData = {
  visualStyles: [
    {
      id: "fast-food",
      name: "Comida Rápida",
      description: "Naranja vibrante, dinámico, energético",
      colors: ["#FF6B35", "#FFD700", "#FF4500"],
      background: "degradado naranja-amarillo vibrante",
      typography: "bold 3D con sombra dramática",
      elements: "productos flotantes, efectos de movimiento, partículas doradas"
    },
    {
      id: "healthy",
      name: "Saludable/Natural", 
      description: "Verde fresco, limpio, natural",
      colors: ["#50C878", "#90EE90", "#228B22"],
      background: "degradado verde suave con textura orgánica",
      typography: "clean sans serif moderno",
      elements: "hojas flotantes, frutas, efectos orgánicos, luz natural"
    },
    {
      id: "premium",
      name: "Premium/Elegante",
      description: "Rojo/negro, sofisticado, luxury",
      colors: ["#8B0000", "#000000", "#FFD700"],
      background: "oscuro elegante con textura de lujo",
      typography: "serif elegante con efectos metálicos dorados",
      elements: "sombras dramáticas, efectos de lujo, destellos dorados"
    },
    {
      id: "modern",
      name: "Moderno/Juvenil",
      description: "Pasteles, suave, contemporáneo",
      colors: ["#FFB6C1", "#E6E6FA", "#F0E68C"],
      background: "degradado pastel suave con efectos glassmorphism",
      typography: "futurista sans serif con efectos glow",
      elements: "formas geométricas flotantes, partículas de luz, elementos holográficos"
    },
    {
      id: "promotional",
      name: "Promocional/Energético",
      description: "Amarillo, impactante, llamativo",
      colors: ["#FFD700", "#FFA500", "#FF1493"],
      background: "amarillo vibrante con efectos de explosión",
      typography: "bold ultra con contorno y sombra múltiple",
      elements: "explosiones de luz, rayos energéticos, efectos dinámicos"
    }
  ],
  platformOptions: [
    {value: "instagram-post", label: "📷 Instagram Post", ratio: "1:1", icon: "fab fa-instagram"},
    {value: "instagram-story", label: "📱 Instagram Story", ratio: "9:16", icon: "fab fa-instagram"},
    {value: "facebook-post", label: "👥 Facebook Post", ratio: "16:9", icon: "fab fa-facebook"},
    {value: "tiktok", label: "🎵 TikTok", ratio: "9:16", icon: "fab fa-tiktok"},
    {value: "whatsapp-banner", label: "💬 WhatsApp Banner", ratio: "16:9", icon: "fab fa-whatsapp"},
    {value: "youtube-thumbnail", label: "📺 YouTube Thumbnail", ratio: "16:9", icon: "fab fa-youtube"},
    {value: "pinterest-pin", label: "📌 Pinterest Pin", ratio: "2:3", icon: "fab fa-pinterest"},
    {value: "flyer-digital", label: "📄 Flyer Digital", ratio: "4:5", icon: "fas fa-file-alt"},
    {value: "personalizado", label: "✨ Personalizado", ratio: "custom", icon: "fas fa-cog"}
  ],
  typographyEffects: [
    {value: "bold-sans", label: "Bold Sans Serif", description: "Clásico y legible"},
    {value: "texto-3d", label: "Texto 3D con relieve", description: "Efecto tridimensional"},
    {value: "sombra-dramatica", label: "Sombra dramática", description: "Sombras profundas"},
    {value: "contorno", label: "Texto con contorno", description: "Borde visible"},
    {value: "metalico", label: "Metálico/Dorado", description: "Acabado metálico"},
    {value: "neon-glow", label: "Neón/Glow", description: "Efecto luminoso"}
  ],
  decorativeElements: [
    {value: "ingredientes", label: "Ingredientes flotantes", description: "Elementos del producto"},
    {value: "particulas", label: "Partículas/Luz", description: "Efectos luminosos"},
    {value: "emojis", label: "Emojis temáticos", description: "Iconos expresivos"},
    {value: "geometricas", label: "Formas geométricas", description: "Elementos abstractos"}
  ],
  socialIcons: [
    {value: "whatsapp", label: "WhatsApp", icon: "fab fa-whatsapp"},
    {value: "instagram", label: "Instagram", icon: "fab fa-instagram"},
    {value: "facebook", label: "Facebook", icon: "fab fa-facebook"},
    {value: "tiktok", label: "TikTok", icon: "fab fa-tiktok"},
    {value: "youtube", label: "YouTube", icon: "fab fa-youtube"},
    {value: "pinterest", label: "Pinterest", icon: "fab fa-pinterest"}
  ]
};

// Global state
let selectedVisualStyle = null;
let selectedSocialIcons = [];
let currentConfig = {};

// DOM elements
const elements = {
  tema: document.getElementById('tema'),
  plataforma: document.getElementById('plataforma'),
  ratioDisplay: document.getElementById('ratioDisplay'),
  ratioText: document.getElementById('ratioText'),
  tamanoImagen: document.getElementById('tamanoImagen'),
  tamanoDisplay: document.getElementById('tamanoDisplay'),
  multipleProductos: document.getElementById('multipleProductos'),
  sombraDramatica: document.getElementById('sombraDramatica'),
  textoPrincipal: document.getElementById('textoPrincipal'),
  textoSecundario: document.getElementById('textoSecundario'),
  precioOferta: document.getElementById('precioOferta'),
  llamadaAccion: document.getElementById('llamadaAccion'),
  contacto: document.getElementById('contacto'),
  estiloTipografico: document.getElementById('estiloTipografico'),
  intensidadEfectos: document.getElementById('intensidadEfectos'),
  intensidadDisplay: document.getElementById('intensidadDisplay'),
  ubicacionIconos: document.getElementById('ubicacionIconos'),
  tamanoIconos: document.getElementById('tamanoIconos'),
  generarPrompt: document.getElementById('generarPrompt'),
  jsonOutput: document.getElementById('jsonOutput'),
  previewDescription: document.getElementById('previewDescription'),
  copiarJSON: document.getElementById('copiarJSON'),
  regenerarVariaciones: document.getElementById('regenerarVariaciones'),
  guardarConfig: document.getElementById('guardarConfig'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toastMessage')
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeUI();
  initializeEventListeners();
  loadSavedConfiguration();
});

// Initialize UI components
function initializeUI() {
  // Populate platform dropdown
  const platformSelect = elements.plataforma;
  platformSelect.innerHTML = '<option value="" disabled selected>Selecciona una plataforma</option>';
  appData.platformOptions.forEach(platform => {
    const option = document.createElement('option');
    option.value = platform.value;
    option.textContent = platform.label;
    platformSelect.appendChild(option);
  });

  // Populate typography effects dropdown
  const typographySelect = elements.estiloTipografico;
  appData.typographyEffects.forEach(effect => {
    const option = document.createElement('option');
    option.value = effect.value;
    option.textContent = `${effect.label} - ${effect.description}`;
    typographySelect.appendChild(option);
  });

  // Create decorative elements checkboxes
  const decorativeContainer = document.querySelector('.checkbox-group');
  appData.decorativeElements.forEach(element => {
    const label = document.createElement('label');
    label.className = 'checkbox-label';
    label.innerHTML = `
      <input type="checkbox" value="${element.value}" name="decorativeElements">
      <span class="checkmark"></span>
      ${element.label} - ${element.description}
    `;
    decorativeContainer.appendChild(label);
  });

  // Create social icons grid
  const socialContainer = document.querySelector('.social-icons-grid');
  appData.socialIcons.forEach(social => {
    const div = document.createElement('div');
    div.className = 'social-icon-option';
    div.dataset.value = social.value;
    div.innerHTML = `
      <i class="${social.icon}"></i>
      <span>${social.label}</span>
    `;
    socialContainer.appendChild(div);
  });

  // Initialize visual style selection
  initializeVisualStyles();
}

function initializeVisualStyles() {
  const styleOptions = document.querySelectorAll('.style-option');
  styleOptions.forEach(option => {
    option.addEventListener('click', function() {
      // Remove previous selection
      styleOptions.forEach(opt => opt.classList.remove('selected'));
      // Add selection to clicked option
      this.classList.add('selected');
      selectedVisualStyle = appData.visualStyles.find(style => 
        style.id === this.dataset.style
      );
      updatePreviewDescription();
    });
  });
}

// Event listeners
function initializeEventListeners() {
  // Main generate button
  elements.generarPrompt.addEventListener('click', handleGeneratePrompt);
  
  // Platform selection
  elements.plataforma.addEventListener('change', updatePlatformRatio);
  
  // Slider updates
  elements.tamanoImagen.addEventListener('input', function() {
    elements.tamanoDisplay.textContent = this.value;
    updatePreviewDescription();
  });
  
  elements.intensidadEfectos.addEventListener('input', function() {
    elements.intensidadDisplay.textContent = this.value;
    updatePreviewDescription();
  });
  
  // Social icons selection
  document.querySelector('.social-icons-grid').addEventListener('click', function(e) {
    const option = e.target.closest('.social-icon-option');
    if (option) {
      option.classList.toggle('selected');
      const value = option.dataset.value;
      if (selectedSocialIcons.includes(value)) {
        selectedSocialIcons = selectedSocialIcons.filter(icon => icon !== value);
      } else {
        selectedSocialIcons.push(value);
      }
      updatePreviewDescription();
    }
  });
  
  // Result actions
  elements.copiarJSON.addEventListener('click', copyToClipboard);
  elements.regenerarVariaciones.addEventListener('click', regenerateWithVariations);
  elements.guardarConfig.addEventListener('click', saveConfiguration);
  
  // Form change listeners for preview updates
  const updateElements = [
    'tema', 'textoPrincipal', 'textoSecundario', 'precioOferta', 
    'llamadaAccion', 'contacto', 'estiloTipografico'
  ];
  
  updateElements.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener('input', updatePreviewDescription);
      element.addEventListener('change', updatePreviewDescription);
    }
  });

  // Checkbox listeners
  elements.multipleProductos.addEventListener('change', updatePreviewDescription);
  elements.sombraDramatica.addEventListener('change', updatePreviewDescription);
  
  // Radio button listeners
  document.querySelectorAll('input[name="posicionProducto"], input[name="tipoFondo"]')
    .forEach(radio => radio.addEventListener('change', updatePreviewDescription));

  // Real-time validation
  elements.tema.addEventListener('input', validateRequiredFields);
  elements.plataforma.addEventListener('change', validateRequiredFields);
}

// Platform ratio update
function updatePlatformRatio() {
  const selectedPlatform = elements.plataforma.value;
  const platform = appData.platformOptions.find(p => p.value === selectedPlatform);
  
  if (platform && selectedPlatform) {
    elements.ratioText.textContent = platform.ratio;
    elements.ratioDisplay.classList.remove('hidden');
  } else {
    elements.ratioDisplay.classList.add('hidden');
  }
  
  validateRequiredFields();
  updatePreviewDescription();
}

// Form validation
function validateRequiredFields() {
  const tema = elements.tema.value.trim();
  const plataforma = elements.plataforma.value;
  
  // Visual feedback for required fields
  elements.tema.classList.toggle('error', !tema);
  elements.tema.classList.toggle('success', !!tema);
  elements.plataforma.classList.toggle('error', !plataforma);
  elements.plataforma.classList.toggle('success', !!plataforma);
  
  // Enable/disable generate button
  const isValid = tema && plataforma;
  elements.generarPrompt.disabled = !isValid;
  
  return isValid;
}

// Generate preview description
function updatePreviewDescription() {
  const tema = elements.tema.value.trim();
  const platform = appData.platformOptions.find(p => p.value === elements.plataforma.value);
  
  if (!tema || !platform) {
    elements.previewDescription.innerHTML = '<p>Completa el tema del negocio y selecciona una plataforma para ver el preview.</p>';
    return;
  }

  let description = `<strong>Preview del resultado esperado:</strong><br><br>`;
  
  // Platform and format
  description += `📱 <strong>Plataforma:</strong> ${platform.label} (${platform.ratio})<br>`;
  
  // Visual style
  if (selectedVisualStyle) {
    description += `🎨 <strong>Estilo:</strong> ${selectedVisualStyle.name} - ${selectedVisualStyle.description}<br>`;
    description += `🌈 <strong>Colores:</strong> ${selectedVisualStyle.colors.join(', ')}<br>`;
  }
  
  // Layout
  const tamano = elements.tamanoImagen.value;
  const posicion = getRadioValue('posicionProducto') || 'centro';
  description += `📐 <strong>Layout:</strong> Producto ${tamano}% del espacio, posición ${posicion}<br>`;
  
  // Text content
  const textoPrincipal = elements.textoPrincipal.value || `Promoción especial de ${tema}`;
  description += `✍️ <strong>Texto principal:</strong> "${textoPrincipal}"<br>`;
  
  if (elements.textoSecundario.value) {
    description += `📝 <strong>Texto secundario:</strong> "${elements.textoSecundario.value}"<br>`;
  }
  
  if (elements.precioOferta.value) {
    description += `💰 <strong>Precio/Oferta:</strong> "${elements.precioOferta.value}"<br>`;
  }
  
  if (elements.llamadaAccion.value) {
    description += `🎯 <strong>CTA:</strong> "${elements.llamadaAccion.value}"<br>`;
  }
  
  // Effects and elements
  if (elements.multipleProductos.checked) {
    description += `🖼️ <strong>Múltiples productos</strong> (2-3 elementos)<br>`;
  }
  
  if (elements.sombraDramatica.checked) {
    description += `🌟 <strong>Sombras dramáticas</strong> para profundidad<br>`;
  }
  
  // Social icons
  if (selectedSocialIcons.length > 0) {
    const iconLabels = selectedSocialIcons.map(icon => 
      appData.socialIcons.find(s => s.value === icon)?.label
    ).join(', ');
    description += `📲 <strong>Redes sociales:</strong> ${iconLabels}<br>`;
  }
  
  // Background
  const tipoFondo = getRadioValue('tipoFondo') || 'degradado';
  description += `🌅 <strong>Fondo:</strong> ${tipoFondo}<br>`;
  
  description += `<br><em>El prompt generado incluirá todos estos elementos con especificaciones técnicas detalladas para generar una imagen publicitaria profesional.</em>`;
  
  elements.previewDescription.innerHTML = description;
  elements.previewDescription.classList.add('generated');
}

// Main generate function
function handleGeneratePrompt() {
  const formData = collectFormData();
  const errors = validateFormData(formData);
  
  if (errors.length > 0) {
    showToast(`Error: ${errors[0]}`, 'error');
    return;
  }
  
  elements.generarPrompt.classList.add('loading');
  
  // Simulate processing time for better UX
  setTimeout(() => {
    const jsonPrompt = generateAdvancedJSONPrompt(formData);
    displayJSON(jsonPrompt);
    elements.copiarJSON.disabled = false;
    elements.regenerarVariaciones.disabled = false;
    elements.guardarConfig.disabled = false;
    
    elements.generarPrompt.classList.remove('loading');
    showToast('Prompt JSON generado exitosamente', 'success');
  }, 800);
}

function collectFormData() {
  return {
    tema: elements.tema.value.trim(),
    plataforma: elements.plataforma.value,
    visualStyle: selectedVisualStyle,
    tamanoImagen: parseInt(elements.tamanoImagen.value),
    posicionProducto: getRadioValue('posicionProducto') || 'centro',
    multipleProductos: elements.multipleProductos.checked,
    sombraDramatica: elements.sombraDramatica.checked,
    textoPrincipal: elements.textoPrincipal.value.trim(),
    textoSecundario: elements.textoSecundario.value.trim(),
    precioOferta: elements.precioOferta.value.trim(),
    llamadaAccion: elements.llamadaAccion.value.trim(),
    contacto: elements.contacto.value.trim(),
    estiloTipografico: elements.estiloTipografico.value,
    decorativeElements: getCheckedValues('decorativeElements'),
    intensidadEfectos: parseInt(elements.intensidadEfectos.value),
    socialIcons: selectedSocialIcons,
    ubicacionIconos: elements.ubicacionIconos.value,
    tamanoIconos: elements.tamanoIconos.value,
    tipoFondo: getRadioValue('tipoFondo') || 'degradado'
  };
}

function getRadioValue(name) {
  const radio = document.querySelector(`input[name="${name}"]:checked`);
  return radio ? radio.value : null;
}

function getCheckedValues(name) {
  const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
  return Array.from(checkboxes).map(cb => cb.value);
}

function validateFormData(data) {
  const errors = [];
  
  if (!data.tema) {
    errors.push('El tema del negocio es obligatorio');
  }
  
  if (!data.plataforma) {
    errors.push('Selecciona una plataforma');
  }
  
  return errors;
}

function generateAdvancedJSONPrompt(data) {
  const platform = appData.platformOptions.find(p => p.value === data.plataforma);
  const typographyEffect = appData.typographyEffects.find(t => t.value === data.estiloTipografico);
  
  const prompt = {
    "configuracion_principal": {
      "tema_negocio": data.tema,
      "plataforma": platform ? platform.label : "Personalizada",
      "formato_aspecto": platform ? platform.ratio : "1:1",
      "fecha_generacion": new Date().toISOString()
    },
    "estilo_visual": data.visualStyle ? {
      "nombre": data.visualStyle.name,
      "descripcion": data.visualStyle.description,
      "paleta_colores": data.visualStyle.colors,
      "tipo_background": data.visualStyle.background,
      "tipografia_sugerida": data.visualStyle.typography,
      "elementos_caracteristicos": data.visualStyle.elements
    } : {
      "nombre": "Estilo personalizado",
      "tipo_background": data.tipoFondo
    },
    "layout_configuracion": {
      "tamano_imagen_principal": `${data.tamanoImagen}%`,
      "posicion_producto": data.posicionProducto,
      "multiples_productos": data.multipleProductos,
      "cantidad_productos": data.multipleProductos ? "2-3 productos" : "1 producto principal",
      "sombras_dramaticas": data.sombraDramatica,
      "distribucion_espacial": generateLayoutDescription(data)
    },
    "configuracion_texto": {
      "headline_principal": data.textoPrincipal || `Promoción especial de ${data.tema}`,
      "texto_secundario": data.textoSecundario || "",
      "precio_oferta": data.precioOferta || "",
      "call_to_action": data.llamadaAccion || "",
      "informacion_contacto": data.contacto || "",
      "estilo_tipografico": {
        "tipo": data.estiloTipografico,
        "descripcion": typographyEffect ? typographyEffect.description : "Estilo clásico",
        "jerarquia_visual": generateTypographyHierarchy(data)
      }
    },
    "elementos_decorativos": {
      "elementos_seleccionados": data.decorativeElements,
      "intensidad_efectos": `${data.intensidadEfectos}/10`,
      "descripcion_efectos": generateDecorativeDescription(data.decorativeElements, data.intensidadEfectos)
    },
    "iconos_redes_sociales": {
      "plataformas_incluidas": data.socialIcons,
      "ubicacion": data.ubicacionIconos,
      "tamano": data.tamanoIconos,
      "integracion_visual": generateSocialIconsDescription(data)
    },
    "especificaciones_tecnicas": {
      "resolucion": "Alta definición (HD+)",
      "calidad_imagen": "Profesional publicitaria",
      "optimizacion": `Optimizado para ${platform ? platform.label : 'uso general'}`,
      "aspectos_tecnicos": [
        "Composición equilibrada según regla de tercios",
        "Contraste alto para legibilidad",
        "Colores saturados y vibrantes",
        "Iluminación cinematográfica",
        "Profundidad de campo profesional",
        "Nitidez óptima en elementos clave"
      ]
    },
    "prompt_completo_optimizado": generateCompleteOptimizedPrompt(data, platform),
    "prompt_alternativo_midjourney": generateMidjourneyPrompt(data, platform),
    "prompt_dalle": generateDALLEPrompt(data, platform),
    "metadatos": {
      "version_generador": "2.0 PRO",
      "basado_en_referencias": "Análisis de imágenes publicitarias exitosas",
      "patrones_aplicados": getAppliedPatterns(data),
      "nivel_detalle": "Máximo",
      "compatibilidad": ["DALL-E", "Midjourney", "Stable Diffusion", "Adobe Firefly"]
    }
  };
  
  return prompt;
}

function generateLayoutDescription(data) {
  let description = `Imagen principal ocupando ${data.tamanoImagen}% del espacio visual, `;
  description += `posicionada en ${data.posicionProducto}. `;
  
  if (data.multipleProductos) {
    description += "Layout con 2-3 productos distribuidos armónicamente. ";
  }
  
  if (data.sombraDramatica) {
    description += "Sombras pronunciadas para crear profundidad y realismo. ";
  }
  
  return description;
}

function generateTypographyHierarchy(data) {
  const hierarchy = [];
  
  if (data.textoPrincipal) {
    hierarchy.push(`Headline principal: "${data.textoPrincipal}" - Tamaño grande, máxima jerarquía`);
  }
  
  if (data.precioOferta) {
    hierarchy.push(`Precio/Oferta: "${data.precioOferta}" - Destacado en círculo o banner`);
  }
  
  if (data.textoSecundario) {
    hierarchy.push(`Texto secundario: "${data.textoSecundario}" - Tamaño medio, complementario`);
  }
  
  if (data.llamadaAccion) {
    hierarchy.push(`CTA: "${data.llamadaAccion}" - En botón destacado con bordes redondeados`);
  }
  
  if (data.contacto) {
    hierarchy.push(`Contacto: "${data.contacto}" - Tamaño pequeño, ubicación discreta`);
  }
  
  return hierarchy;
}

function generateDecorativeDescription(elements, intensity) {
  if (elements.length === 0) return "Sin elementos decorativos adicionales";
  
  const elementDescriptions = {
    "ingredientes": "Ingredientes o componentes del producto flotando artísticamente",
    "particulas": "Partículas de luz y efectos luminosos para ambiente dinámico",
    "emojis": "Emojis temáticos integrados sutilmente en la composición",
    "geometricas": "Formas geométricas abstractas para modernidad visual"
  };
  
  let description = "Elementos incluidos: ";
  description += elements.map(elem => elementDescriptions[elem] || elem).join(", ");
  description += `. Intensidad de efectos: ${intensity}/10`;
  
  if (intensity >= 8) {
    description += " (efectos muy prominentes y llamativos)";
  } else if (intensity >= 5) {
    description += " (efectos moderados y equilibrados)";
  } else {
    description += " (efectos sutiles y discretos)";
  }
  
  return description;
}

function generateSocialIconsDescription(data) {
  if (data.socialIcons.length === 0) return "Sin iconos de redes sociales";
  
  const iconNames = data.socialIcons.map(icon => 
    appData.socialIcons.find(s => s.value === icon)?.label || icon
  ).join(", ");
  
  return `Iconos de ${iconNames} ubicados en ${data.ubicacionIconos}, tamaño ${data.tamanoIconos}, integrados con el diseño general`;
}

function generateCompleteOptimizedPrompt(data, platform) {
  let prompt = "Crea una imagen publicitaria profesional de alta calidad ";
  prompt += `para ${data.tema}. `;
  
  if (platform) {
    prompt += `Formato ${platform.ratio} optimizado para ${platform.label}. `;
  }
  
  // Visual style integration
  if (data.visualStyle) {
    prompt += `Estilo ${data.visualStyle.name}: ${data.visualStyle.description}. `;
    prompt += `Colores principales: ${data.visualStyle.colors.join(", ")}. `;
    prompt += `Fondo: ${data.visualStyle.background}. `;
  }
  
  // Layout specifications
  prompt += `Composición con producto principal ocupando ${data.tamanoImagen}% del espacio, `;
  prompt += `posicionado en ${data.posicionProducto}. `;
  
  if (data.multipleProductos) {
    prompt += "Incluir 2-3 productos distribuidos armónicamente. ";
  }
  
  if (data.sombraDramatica) {
    prompt += "Aplicar sombras dramáticas y realistas para profundidad. ";
  }
  
  // Typography and text
  const mainText = data.textoPrincipal || `Promoción especial de ${data.tema}`;
  prompt += `Texto principal "${mainText}" con tipografía ${data.estiloTipografico}. `;
  
  if (data.precioOferta) {
    prompt += `Precio "${data.precioOferta}" destacado en círculo o banner llamativo. `;
  }
  
  if (data.llamadaAccion) {
    prompt += `Call-to-action "${data.llamadaAccion}" en botón prominente con bordes redondeados. `;
  }
  
  // Decorative elements
  if (data.decorativeElements.length > 0) {
    prompt += `Elementos decorativos: ${data.decorativeElements.join(", ")} `;
    prompt += `con intensidad ${data.intensidadEfectos}/10. `;
  }
  
  // Social media icons
  if (data.socialIcons.length > 0) {
    const iconNames = data.socialIcons.map(icon => 
      appData.socialIcons.find(s => s.value === icon)?.label || icon
    );
    prompt += `Incluir iconos de redes sociales: ${iconNames.join(", ")} `;
    prompt += `ubicados en ${data.ubicacionIconos}, tamaño ${data.tamanoIconos}. `;
  }
  
  // Technical specifications
  prompt += "Especificaciones técnicas: iluminación cinematográfica profesional, ";
  prompt += "composición equilibrada siguiendo regla de tercios, ";
  prompt += "colores saturados y vibrantes, contraste alto para máxima legibilidad, ";
  prompt += "nitidez perfecta, calidad publicitaria premium, ";
  prompt += "resolución alta definición, estética moderna y comercial.";
  
  return prompt;
}

function generateMidjourneyPrompt(data, platform) {
  let prompt = `${data.tema} advertisement, `;
  
  if (data.visualStyle) {
    prompt += `${data.visualStyle.name.toLowerCase()} style, `;
    prompt += `${data.visualStyle.colors.join(" ")} color palette, `;
  }
  
  prompt += `${data.posicionProducto} composition, `;
  prompt += `professional lighting, commercial photography, `;
  prompt += `high quality, sharp focus, `;
  
  if (platform) {
    prompt += `${platform.ratio} aspect ratio, `;
  }
  
  prompt += `--v 6 --style raw --quality 2`;
  
  return prompt;
}

function generateDALLEPrompt(data, platform) {
  let prompt = `Professional advertisement image for ${data.tema}. `;
  
  if (data.visualStyle) {
    prompt += `${data.visualStyle.description} visual style with ${data.visualStyle.colors.join(", ")} colors. `;
  }
  
  const mainText = data.textoPrincipal || `Special promotion for ${data.tema}`;
  prompt += `Main text: "${mainText}". `;
  
  if (data.precioOferta) {
    prompt += `Price highlight: "${data.precioOferta}". `;
  }
  
  prompt += `Product positioned in ${data.posicionProducto}, `;
  prompt += `occupying ${data.tamanoImagen}% of the space. `;
  prompt += `Professional commercial photography, high quality, modern design.`;
  
  return prompt;
}

function getAppliedPatterns(data) {
  const patterns = [];
  
  if (data.visualStyle) {
    patterns.push(`Estilo ${data.visualStyle.name} basado en referencias exitosas`);
  }
  
  if (data.tamanoImagen >= 50) {
    patterns.push("Imagen de producto prominente (40-60% del espacio)");
  }
  
  if (data.sombraDramatica) {
    patterns.push("Sombras pronunciadas para profundidad visual");
  }
  
  if (data.precioOferta) {
    patterns.push("Precios destacados en elementos gráficos");
  }
  
  if (data.llamadaAccion) {
    patterns.push("CTAs en botones con bordes redondeados");
  }
  
  patterns.push("Tipografía jerarquizada con efectos de contraste");
  patterns.push("Composición modular con bloques de contenido definidos");
  
  return patterns;
}

function displayJSON(jsonData) {
  const jsonString = JSON.stringify(jsonData, null, 2);
  const highlightedJson = highlightJSON(jsonString);
  
  elements.jsonOutput.innerHTML = `<pre>${highlightedJson}</pre>`;
  elements.jsonOutput.classList.add('generated-prompt');
}

function highlightJSON(jsonString) {
  return jsonString
    .replace(/(".*?")\s*:/g, '<span class="json-key">$1</span>:')
    .replace(/:\s*(".*?")/g, ': <span class="json-string">$1</span>')
    .replace(/:\s*(\d+)/g, ': <span class="json-number">$1</span>')
    .replace(/:\s*(true|false)/g, ': <span class="json-boolean">$1</span>');
}

// Copy to clipboard
async function copyToClipboard() {
  const jsonText = elements.jsonOutput.textContent;
  
  try {
    await navigator.clipboard.writeText(jsonText);
    showToast('Prompt JSON copiado al portapapeles', 'success');
  } catch (error) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = jsonText;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showToast('Prompt JSON copiado al portapapeles', 'success');
  }
}

// Regenerate with variations
function regenerateWithVariations() {
  const formData = collectFormData();
  
  // Add some random variations
  const variations = {
    intensidadEfectos: Math.max(1, Math.min(10, formData.intensidadEfectos + (Math.random() * 4 - 2))),
    tamanoImagen: Math.max(30, Math.min(70, formData.tamanoImagen + (Math.random() * 20 - 10)))
  };
  
  const variationData = { ...formData, ...variations };
  const jsonPrompt = generateAdvancedJSONPrompt(variationData);
  
  displayJSON(jsonPrompt);
  showToast('Prompt regenerado con variaciones', 'success');
}

// Save configuration
function saveConfiguration() {
  try {
    const config = {
      ...collectFormData(),
      selectedVisualStyle: selectedVisualStyle,
      selectedSocialIcons: selectedSocialIcons,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('promptGeneratorConfig', JSON.stringify(config));
    showToast('Configuración guardada exitosamente', 'success');
  } catch (error) {
    showToast('Error al guardar la configuración', 'error');
  }
}

function loadSavedConfiguration() {
  try {
    const saved = localStorage.getItem('promptGeneratorConfig');
    if (!saved) return;
    
    const config = JSON.parse(saved);
    
    // Restore form values
    if (config.tema) elements.tema.value = config.tema;
    if (config.plataforma) elements.plataforma.value = config.plataforma;
    if (config.tamanoImagen) elements.tamanoImagen.value = config.tamanoImagen;
    if (config.textoPrincipal) elements.textoPrincipal.value = config.textoPrincipal;
    if (config.textoSecundario) elements.textoSecundario.value = config.textoSecundario;
    if (config.precioOferta) elements.precioOferta.value = config.precioOferta;
    if (config.llamadaAccion) elements.llamadaAccion.value = config.llamadaAccion;
    if (config.contacto) elements.contacto.value = config.contacto;
    if (config.estiloTipografico) elements.estiloTipografico.value = config.estiloTipografico;
    if (config.intensidadEfectos) elements.intensidadEfectos.value = config.intensidadEfectos;
    if (config.ubicacionIconos) elements.ubicacionIconos.value = config.ubicacionIconos;
    if (config.tamanoIconos) elements.tamanoIconos.value = config.tamanoIconos;
    
    elements.multipleProductos.checked = config.multipleProductos || false;
    elements.sombraDramatica.checked = config.sombraDramatica || false;
    
    // Restore visual style
    if (config.selectedVisualStyle) {
      selectedVisualStyle = config.selectedVisualStyle;
      const styleOption = document.querySelector(`[data-style="${config.selectedVisualStyle.id}"]`);
      if (styleOption) {
        document.querySelectorAll('.style-option').forEach(opt => opt.classList.remove('selected'));
        styleOption.classList.add('selected');
      }
    }
    
    // Restore social icons
    if (config.selectedSocialIcons) {
      selectedSocialIcons = config.selectedSocialIcons;
      config.selectedSocialIcons.forEach(iconValue => {
        const iconOption = document.querySelector(`[data-value="${iconValue}"]`);
        if (iconOption) iconOption.classList.add('selected');
      });
    }
    
    // Restore radio buttons
    if (config.posicionProducto) {
      const radio = document.querySelector(`input[name="posicionProducto"][value="${config.posicionProducto}"]`);
      if (radio) radio.checked = true;
    }
    
    if (config.tipoFondo) {
      const radio = document.querySelector(`input[name="tipoFondo"][value="${config.tipoFondo}"]`);
      if (radio) radio.checked = true;
    }
    
    // Restore decorative elements checkboxes
    if (config.decorativeElements) {
      config.decorativeElements.forEach(elemValue => {
        const checkbox = document.querySelector(`input[name="decorativeElements"][value="${elemValue}"]`);
        if (checkbox) checkbox.checked = true;
      });
    }
    
    // Update UI
    updatePlatformRatio();
    elements.tamanoDisplay.textContent = elements.tamanoImagen.value;
    elements.intensidadDisplay.textContent = elements.intensidadEfectos.value;
    validateRequiredFields();
    updatePreviewDescription();
    
  } catch (error) {
    console.log('Could not load from localStorage');
  }
}

// Toast notifications
function showToast(message, type = 'success') {
  elements.toastMessage.textContent = message;
  elements.toast.className = `toast ${type} show`;
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}