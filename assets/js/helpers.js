window.CRM = {

  getPrice(el) {
    return parseFloat(el.textContent.replace(/[^0-9.]/g, '')) || 0;
  },

  setPrice(el, value) {
    el.textContent = `€${value}`;
  },

  getChecked(selector) {
    return document.querySelector(selector + ':checked')?.value || '';
  },

  toggle(el, show) {
    el.style.display = show ? 'block' : 'none';
  }

};