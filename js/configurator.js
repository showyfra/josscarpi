/**
 * jossCarpi - Asistente Interactivo de Cotización (Multi-Step Form)
 * Flujo optimizado de 6 pasos (sin tiempo de entrega) con validación y generación a WhatsApp
 */

(function () {
  'use strict';

  const TOTAL_STEPS = 6;
  let currentStep = 1;

  // Estado del formulario
  const formData = {
    // Paso 1
    projectType: "",
    projectTypeLabel: "",
    // Paso 2
    style: "",
    styleLabel: "",
    // Paso 3
    height: "",
    width: "",
    depth: "",
    needsVisit: false,
    // Paso 4
    baseMaterial: "Melamina de alto tráfico (texturizada/mate)",
    hardware: [],
    // Paso 5
    referenceLink: "",
    // Paso 6
    clientName: "",
    clientPhone: "",
    clientLocation: "",
    clientBudget: "",
    clientNotes: ""
  };

  // Labels amigables
  const LABELS = {
    projectType: {
      "tv": "Mueble TV / Panel de entretenimiento",
      "cocina": "Cocina integral de autor",
      "closet": "Clóset / Walk-in Closet boutique",
      "comedor": "Comedor / Mesa de parota maciza",
      "bano": "Mueble de baño / Vanitorio flotante",
      "puertas": "Puertas monumentales / Escaleras",
      "comercial": "Proyecto comercial / Recepción",
      "otro": "Proyecto especial a medida"
    },
    style: {
      "moderno": "Moderno Minimalista (líneas limpias, sin tiradores)",
      "clasico": "Clásico Contemporáneo (molduras sutiles, acabados cálidos)",
      "industrial": "Industrial / Loft (madera maciza y perfiles negros)",
      "nordico": "Escandinavo / Nórdico (maderas claras y tonos neutros)",
      "sugerencia": "No estoy seguro (requiero sugerencia personalizada)"
    }
  };

  function initConfigurator() {
    bindStep1Events();
    bindStep2Events();
    bindStep3Events();
    bindStep4Events();
    bindStep5Events();
    bindStep6Events();
    bindNavigationButtons();
    bindIndicatorClicks();

    updateStepView();
  }

  // Paso 1: Tipo de Proyecto
  function bindStep1Events() {
    const cards = document.querySelectorAll('#step-1 .opt-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const val = card.dataset.value;
        formData.projectType = val;
        formData.projectTypeLabel = LABELS.projectType[val] || card.querySelector('.opt-card-title').textContent.trim();
        updateLiveSummary();
      });
    });
  }

  // Paso 2: Estilo y Tendencia
  function bindStep2Events() {
    const cards = document.querySelectorAll('#step-2 .opt-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const val = card.dataset.value;
        formData.style = val;
        formData.styleLabel = LABELS.style[val] || card.querySelector('.opt-card-title').textContent.trim();
        updateLiveSummary();
      });
    });
  }

  // Paso 3: Medidas y Toggle de Visita Técnica
  function bindStep3Events() {
    const toggleCard = document.getElementById('toggleNeedsVisit');
    const heightInput = document.getElementById('dimHeight');
    const widthInput = document.getElementById('dimWidth');
    const depthInput = document.getElementById('dimDepth');
    const dimsWrap = document.getElementById('dimensionsInputsWrap');

    if (toggleCard) {
      toggleCard.addEventListener('click', () => {
        formData.needsVisit = !formData.needsVisit;
        toggleCard.classList.toggle('active', formData.needsVisit);
        
        if (formData.needsVisit) {
          if (dimsWrap) dimsWrap.style.opacity = '0.4';
          if (heightInput) heightInput.disabled = true;
          if (widthInput) widthInput.disabled = true;
          if (depthInput) depthInput.disabled = true;
        } else {
          if (dimsWrap) dimsWrap.style.opacity = '1';
          if (heightInput) heightInput.disabled = false;
          if (widthInput) widthInput.disabled = false;
          if (depthInput) depthInput.disabled = false;
        }
        updateLiveSummary();
      });
    }

    [heightInput, widthInput, depthInput].forEach(inp => {
      if (inp) {
        inp.addEventListener('input', () => {
          formData.height = heightInput.value.trim();
          formData.width = widthInput.value.trim();
          formData.depth = depthInput.value.trim();
          updateLiveSummary();
        });
      }
    });
  }

  // Paso 4: Materiales y Herrajes
  function bindStep4Events() {
    const matCards = document.querySelectorAll('#step-4 .material-card');
    matCards.forEach(card => {
      card.addEventListener('click', () => {
        matCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        formData.baseMaterial = card.dataset.value || card.querySelector('.opt-card-title').textContent.trim();
        updateLiveSummary();
      });
    });

    const hwCards = document.querySelectorAll('#step-4 .custom-checkbox-card');
    hwCards.forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('checked');
        const val = card.dataset.value;
        if (card.classList.contains('checked')) {
          if (!formData.hardware.includes(val)) formData.hardware.push(val);
        } else {
          formData.hardware = formData.hardware.filter(h => h !== val);
        }
        updateLiveSummary();
      });
    });
  }

  // Paso 5: Inspiración y Referencias
  function bindStep5Events() {
    const refInput = document.getElementById('cfgReferenceLink');
    if (refInput) {
      refInput.addEventListener('input', () => {
        formData.referenceLink = refInput.value.trim();
        updateLiveSummary();
      });
    }
  }

  // Paso 6: Datos de Contacto y Envío
  function bindStep6Events() {
    const nameInput = document.getElementById('cfgClientName');
    const phoneInput = document.getElementById('cfgClientPhone');
    const locationInput = document.getElementById('cfgClientLocation');
    const budgetInput = document.getElementById('cfgClientBudget');
    const notesInput = document.getElementById('cfgClientNotes');
    const submitBtn = document.getElementById('btnSubmitQuote');

    const updateFields = () => {
      if (nameInput) formData.clientName = nameInput.value.trim();
      if (phoneInput) formData.clientPhone = phoneInput.value.trim();
      if (locationInput) formData.clientLocation = locationInput.value.trim();
      if (budgetInput) formData.clientBudget = budgetInput.value.trim();
      if (notesInput) formData.clientNotes = notesInput.value.trim();
      updateLiveSummary();
    };

    [nameInput, phoneInput, locationInput, budgetInput, notesInput].forEach(inp => {
      if (inp) inp.addEventListener('input', updateFields);
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleQuoteSubmission();
      });
    }
  }

  // Navegación (Siguiente / Anterior)
  function bindNavigationButtons() {
    const nextBtn = document.getElementById('btnCfgNext');
    const prevBtn = document.getElementById('btnCfgPrev');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (validateCurrentStep()) {
          if (currentStep < TOTAL_STEPS) {
            currentStep++;
            updateStepView();
          }
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
          currentStep--;
          updateStepView();
        }
      });
    }
  }

  // Clic en los indicadores de paso
  function bindIndicatorClicks() {
    const nodes = document.querySelectorAll('.cfg-indicator-node');
    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const targetStep = parseInt(node.dataset.step, 10);
        if (targetStep < currentStep) {
          currentStep = targetStep;
          updateStepView();
        } else if (targetStep > currentStep) {
          if (validateCurrentStep()) {
            currentStep = targetStep;
            updateStepView();
          }
        }
      });
    });
  }

  // Validación de pasos
  function validateCurrentStep() {
    if (currentStep === 1) {
      if (!formData.projectType) {
        showToast("⚠️ Por favor selecciona el tipo de proyecto para continuar");
        return false;
      }
    } else if (currentStep === 2) {
      if (!formData.style) {
        showToast("⚠️ Por favor selecciona el estilo o tendencia estética");
        return false;
      }
    } else if (currentStep === 3) {
      if (!formData.needsVisit) {
        if (!formData.height || !formData.width) {
          showToast("⚠️ Ingresa al menos Alto y Ancho, o activa 'Requiero visita técnica'");
          return false;
        }
      }
    } else if (currentStep === 4) {
      if (!formData.baseMaterial) {
        showToast("⚠️ Selecciona el material base sugerido");
        return false;
      }
    }
    return true;
  }

  // Actualizar vista de paneles, contador y barra de progreso
  function updateStepView() {
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const panel = document.getElementById(`step-${i}`);
      if (panel) {
        panel.classList.toggle('active', i === currentStep);
      }
    }

    // Step Counter
    const stepCountEl = document.getElementById('cfgStepCounter');
    if (stepCountEl) {
      stepCountEl.textContent = `Paso ${currentStep} de ${TOTAL_STEPS}`;
    }

    // Barra de progreso (en base a 6 pasos)
    const progressBar = document.getElementById('cfgProgressBar');
    if (progressBar) {
      const pct = (currentStep / TOTAL_STEPS) * 100;
      progressBar.style.width = `${pct}%`;
    }

    // Nodos indicadores
    const nodes = document.querySelectorAll('.cfg-indicator-node');
    nodes.forEach(node => {
      const s = parseInt(node.dataset.step, 10);
      node.classList.toggle('active', s === currentStep);
      node.classList.toggle('completed', s < currentStep);
    });

    // Botones de navegación
    const prevBtn = document.getElementById('btnCfgPrev');
    const nextBtn = document.getElementById('btnCfgNext');
    const submitBtn = document.getElementById('btnSubmitQuote');

    if (prevBtn) {
      prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    }

    if (nextBtn && submitBtn) {
      if (currentStep === TOTAL_STEPS) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
      } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
      }
    }

    updateLiveSummary();
  }

  // Actualizar resumen en vivo (sin tiempo de entrega)
  function updateLiveSummary() {
    const sumProj = document.getElementById('sumProject');
    const sumStyle = document.getElementById('sumStyle');
    const sumDims = document.getElementById('sumDimensions');
    const sumMat = document.getElementById('sumMaterial');
    const sumHw = document.getElementById('sumHardware');

    if (sumProj) sumProj.textContent = formData.projectTypeLabel || "Por definir";
    if (sumStyle) sumStyle.textContent = formData.styleLabel || "Por definir";

    if (sumDims) {
      if (formData.needsVisit) {
        sumDims.textContent = "📐 Requiero visita de medidas";
      } else if (formData.height || formData.width) {
        const d = formData.depth ? ` x ${formData.depth}` : '';
        sumDims.textContent = `${formData.height || '-'} x ${formData.width || '-'}${d} cm`;
      } else {
        sumDims.textContent = "Por definir";
      }
    }

    if (sumMat) sumMat.textContent = formData.baseMaterial || "Por definir";

    if (sumHw) {
      sumHw.textContent = formData.hardware.length > 0 ? formData.hardware.join(', ') : "Estándar de calidad";
    }
  }

  // Construir mensaje sin tiempo de entrega y disparar WhatsApp
  function handleQuoteSubmission() {
    if (!formData.clientName) {
      showToast("⚠️ Por favor ingresa tu Nombre completo");
      document.getElementById('cfgClientName')?.focus();
      return;
    }
    if (!formData.clientPhone) {
      showToast("⚠️ Por favor ingresa tu Teléfono o WhatsApp");
      document.getElementById('cfgClientPhone')?.focus();
      return;
    }
    if (!formData.clientLocation) {
      showToast("⚠️ Por favor ingresa tu Municipio o Ciudad");
      document.getElementById('cfgClientLocation')?.focus();
      return;
    }

    // Formatear medidas
    let measuresFormatted = "";
    if (formData.needsVisit) {
      measuresFormatted = "Requiere visita técnica para levantamiento de medidas exactas";
    } else if (formData.height || formData.width) {
      measuresFormatted = `${formData.height || '0'} cm alto x ${formData.width || '0'} cm ancho x ${formData.depth || '0'} cm profundidad`;
    } else {
      measuresFormatted = "Por definir con asesor";
    }

    // Formatear detalles/herrajes
    const hardwareFormatted = formData.hardware.length > 0
      ? formData.hardware.join(" • ")
      : "Herrajes estándar de alta calidad";

    // Formatear referencias
    const refFormatted = formData.referenceLink
      ? formData.referenceLink
      : "Adjuntaré fotos e ideas directamente en este chat";

    // Formatear presupuesto
    const budgetFormatted = formData.clientBudget
      ? formData.clientBudget
      : "Por definir según cotización";

    // Mensaje Estructurado Exacto (sin tiempo estimado)
    const message = 
`¡Hola, jossCarpi! 👋 Me gustaría cotizar un proyecto a medida con ustedes:
━━━━━━━━━━━━━━━━━━━━━━
🪵 *Proyecto:* ${formData.projectTypeLabel || 'Mueble a Medida'}
🎨 *Estilo:* ${formData.styleLabel || 'Sugerencia personalizada'}
📐 *Medidas:* ${measuresFormatted}
🌲 *Material sugerido:* ${formData.baseMaterial || 'Por definir'}
✨ *Detalles y Herrajes:* ${hardwareFormatted}
🔗 *Referencias/Ideas:* ${refFormatted}
💰 *Presupuesto aprox:* ${budgetFormatted}
━━━━━━━━━━━━━━━━━━━━━━
👤 *Cliente:* ${formData.clientName}
📍 *Ubicación / Zona:* ${formData.clientLocation}
📝 *Notas adicionales:* ${formData.clientNotes || 'Ninguna'}`;

    const phone = window.JOSS_CONFIG ? window.JOSS_CONFIG.WHATSAPP_PHONE : "525540001234";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    showToast("✨ Generando solicitud y abriendo WhatsApp...");

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  }

  // Pre-selección desde el Catálogo
  window.prefillConfigurator = function (type, style) {
    if (type) {
      formData.projectType = type;
      formData.projectTypeLabel = LABELS.projectType[type] || type;
      const typeCard = document.querySelector(`#step-1 .opt-card[data-value="${type}"]`);
      if (typeCard) {
        document.querySelectorAll('#step-1 .opt-card').forEach(c => c.classList.remove('selected'));
        typeCard.classList.add('selected');
      }
    }

    if (style) {
      formData.style = style;
      formData.styleLabel = LABELS.style[style] || style;
      const styleCard = document.querySelector(`#step-2 .opt-card[data-value="${style}"]`);
      if (styleCard) {
        document.querySelectorAll('#step-2 .opt-card').forEach(c => c.classList.remove('selected'));
        styleCard.classList.add('selected');
      }
    }

    updateLiveSummary();

    const cfgSection = document.getElementById('configurador');
    if (cfgSection) {
      cfgSection.scrollIntoView({ behavior: 'smooth' });
    }

    currentStep = 1;
    updateStepView();

    showToast(`🪵 Mueble pre-seleccionado en el cotizador`);
  };

  function showToast(msg) {
    let toast = document.getElementById('jossToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'jossToast';
      toast.className = 'joss-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  window.showJossToast = showToast;
  document.addEventListener('DOMContentLoaded', initConfigurator);
})();
