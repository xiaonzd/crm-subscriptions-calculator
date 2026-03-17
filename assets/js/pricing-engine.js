window.CRM_ENGINE = {

    initMarketing(type) {
        const cfg = CRM_CONFIG;
        const sel = cfg.selectors.marketing[type];

        const priceEl = document.querySelector(sel.price);
        const radios = document.querySelectorAll(sel.radios);
        const button = document.querySelector(sel.button);

        if (!priceEl) return;

        const base = CRM.getPrice(priceEl);

        function update() {
            const value = CRM.getChecked(sel.radios);
            if (!value) return;

            const extra = cfg.prices[type].marketing[value] || 0;
            CRM.setPrice(priceEl, base + extra);

            button.href = cfg.hrefs[type].marketing[value] || '#';
        }

        radios.forEach(r => r.addEventListener('change', update));
        update();
    },

    initCustom(type, isMobile = false) {
        const cfg = CRM_CONFIG;

        const sel = isMobile
            ? cfg.selectors.custom[type].mobile
            : cfg.selectors.custom[type];

        const priceEl = document.querySelector(sel.price);
        if (!priceEl) return;

        const redes = document.querySelector(sel.redes);
        const imob = document.querySelector(sel.imob);
        const ic = document.querySelector(sel.ic);
        const radios = document.querySelectorAll(sel.radios);
        const radioGroup = document.querySelector(sel.radioGroup);
        const button = document.querySelector(sel.button);

        const titleEl = isMobile ? document.querySelector(sel.title) : null;

        const base = CRM.getPrice(priceEl);

        function updateTitle(radioVal) {
            if (!titleEl) return;

            let title = 'CRM Custom';

            const r = redes.checked;
            const i = imob.checked;
            const c = ic.checked;

            if (r && !i && !c && radioVal) {
                title = 'CRM Marketing';
            } else if (!r && i && !c) {
                title = 'CRM Imobiliário';
            } else if (!r && c && !i) {
                title = 'CRM IC';
            }

            titleEl.querySelector('p').textContent = title;
        }

        function update() {
            let total = base;
            let key = '';
            let zeroPriceSelected = false;

            CRM.toggle(radioGroup, redes.checked);

            if (imob.checked) {
                const val = cfg.prices[type].custom.extras.imobiliario || 0;
                total += val;
                key += 'i';
                if (val === 0) zeroPriceSelected = true;
            }

            if (ic.checked) {
                const val = cfg.prices[type].custom.extras.ic || 0;
                total += val;
                key += 'c';
                if (val === 0) zeroPriceSelected = true;
            }

            let radioVal = '';
            if (redes.checked) {
                radioVal = CRM.getChecked(sel.radios);

                if (radioVal) {
                    const val = cfg.prices[type].custom.radio[radioVal] || 0;
                    total += val;
                    key = (radioVal === 'custom_multiconta' ? 'rm' : 'rn') + key;
                    if (val === 0) zeroPriceSelected = true;
                }
            }

            if (!redes.checked && imob.checked && ic.checked) {
                key = 'ic';
            }

            // Price
            if (zeroPriceSelected) {
                priceEl.textContent = 'Sob Consulta';
            } else {
                CRM.setPrice(priceEl, total);
            }

            // Href
            let finalHref = cfg.hrefs[type].custom[key];
            if (!finalHref || zeroPriceSelected) {
                finalHref = cfg.fallbacks?.default || '/contacte-nos';
            }

            button.href = finalHref;

            button.textContent =
                finalHref === '/contacte-nos' ? 'Contacte-nos' : 'Subscrever';

            // Mobile Title
            updateTitle(radioVal);
        }

        [redes, imob, ic].forEach(el => el.addEventListener('change', update));
        radios.forEach(r => r.addEventListener('change', update));

        update();
    }

};