/**
 * jossCarpi - Before & After Interactive Visual Split Slider
 */

(function () {
  'use strict';

  let currentProjectIndex = 0;
  let isDragging = false;
  let splitPercentage = 50;

  function initBeforeAfterSlider() {
    const sliderBox = document.getElementById('baSliderBox');
    const presetsContainer = document.getElementById('baPresetsNav');
    const beforeImg = document.getElementById('baBeforeImg');
    const afterImg = document.getElementById('baAfterImg');
    const beforeLayer = document.getElementById('baBeforeLayer');
    const divider = document.getElementById('baDivider');
    const projectTitle = document.getElementById('baProjectTitle');
    const projectMeta = document.getElementById('baProjectMeta');
    const labelBefore = document.getElementById('baLabelBefore');
    const labelAfter = document.getElementById('baLabelAfter');

    if (!sliderBox || !window.JOSS_DATA || !window.JOSS_DATA.beforeAfterProjects) {
      return;
    }

    const projects = window.JOSS_DATA.beforeAfterProjects;

    // Render Preset buttons
    if (presetsContainer) {
      presetsContainer.innerHTML = projects.map((proj, idx) => `
        <button class="ba-preset-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}">
          ${proj.title}
        </button>
      `).join('');

      presetsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.ba-preset-btn');
        if (!btn) return;
        const idx = parseInt(btn.dataset.index, 10);
        if (!isNaN(idx)) {
          loadProject(idx);
          presetsContainer.querySelectorAll('.ba-preset-btn').forEach((b, i) => {
            b.classList.toggle('active', i === idx);
          });
        }
      });
    }

    function loadProject(index) {
      currentProjectIndex = index;
      const proj = projects[index];
      if (!proj) return;

      if (beforeImg) {
        beforeImg.src = proj.beforeImg;
        beforeImg.alt = `Antes: ${proj.beforeLabel}`;
      }
      if (afterImg) {
        afterImg.src = proj.afterImg;
        afterImg.alt = `Después: ${proj.afterLabel}`;
      }
      if (projectTitle) {
        projectTitle.textContent = `${proj.title} • ${proj.room}`;
      }
      if (projectMeta) {
        projectMeta.textContent = `Madera: ${proj.wood} | Tiempo: ${proj.timeframe}`;
      }
      if (labelBefore) {
        labelBefore.textContent = proj.beforeLabel;
      }
      if (labelAfter) {
        labelAfter.textContent = proj.afterLabel;
      }

      setSplitPosition(50);
    }

    function setSplitPosition(percent) {
      percent = Math.max(0, Math.min(100, percent));
      splitPercentage = percent;

      if (beforeLayer) {
        beforeLayer.style.width = `${percent}%`;
      }
      if (divider) {
        divider.style.left = `${percent}%`;
      }
    }

    function handlePointerMove(e) {
      if (!isDragging && e.type !== 'click') return;
      const rect = sliderBox.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
      const offsetX = clientX - rect.left;
      const percent = (offsetX / rect.width) * 100;
      setSplitPosition(percent);
    }

    // Pointer Events for smooth drag on Mobile & Desktop
    sliderBox.addEventListener('pointerdown', (e) => {
      isDragging = true;
      sliderBox.setPointerCapture(e.pointerId);
      handlePointerMove(e);
    });

    sliderBox.addEventListener('pointermove', handlePointerMove);

    const stopDragging = (e) => {
      if (isDragging) {
        isDragging = false;
        try {
          sliderBox.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
    };

    sliderBox.addEventListener('pointerup', stopDragging);
    sliderBox.addEventListener('pointercancel', stopDragging);

    // Keyboard support
    sliderBox.setAttribute('tabindex', '0');
    sliderBox.setAttribute('role', 'slider');
    sliderBox.setAttribute('aria-label', 'Comparador de antes y después de mueble a medida');
    sliderBox.setAttribute('aria-valuenow', '50');
    sliderBox.setAttribute('aria-valuemin', '0');
    sliderBox.setAttribute('aria-valuemax', '100');

    sliderBox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSplitPosition(splitPercentage - 5);
        sliderBox.setAttribute('aria-valuenow', Math.round(splitPercentage).toString());
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSplitPosition(splitPercentage + 5);
        sliderBox.setAttribute('aria-valuenow', Math.round(splitPercentage).toString());
      }
    });

    // Initial load
    loadProject(0);
  }

  window.initBeforeAfterSlider = initBeforeAfterSlider;
  document.addEventListener('DOMContentLoaded', initBeforeAfterSlider);
})();
