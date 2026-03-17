// Setting the price to 0 will make the HREF fallback to the default

window.CRM_CONFIG = {

  // Selectors
  selectors: {

    marketing: {
      anual: {
        price: '#price_marketing_anual p',
        radios: 'input[name="form_fields[crm_marketing_radio_anual]"]',
        button: '#btn_marketing_anual'
      },
      mensal: {
        price: '#price_marketing_mensal p',
        radios: 'input[name="form_fields[crm_marketing_radio_mensal]"]',
        button: '#btn_marketing_mensal'
      }
    },

    custom: {
      anual: {
        // Desktop
        price: '#price_custom_anual p',
        redes: '#form-field-crm_custom_redes_sociais_anual',
        imob: '#form-field-crm_custom_imobiliario_anual',
        ic: '#form-field-crm_custom_ic_anual',
        radios: 'input[name="form_fields[crm_custom_radio_anual]"]',
        radioGroup: '.elementor-field-group-crm_custom_radio_anual',
        button: '#btn_custom_anual',

        // Mobile
        mobile: {
          price: '#price_custom_anual_mobile p',
          redes: '#form-field-crm_custom_redes_sociais_anual_mobile',
          imob: '#form-field-crm_custom_imobiliario_anual_mobile',
          ic: '#form-field-crm_custom_ic_anual_mobile',
          radios: 'input[name="form_fields[crm_custom_radio_anual_mobile]"]',
          radioGroup: '.elementor-field-group-crm_custom_radio_anual_mobile',
          button: '#btn_custom_anual_mobile',
          title: '#title_custom_anual_mobile'
        }
      },
      mensal: {
        // Desktop
        price: '#price_custom_mensal p',
        redes: '#form-field-crm_custom_redes_sociais_mensal',
        imob: '#form-field-crm_custom_imobiliario_mensal',
        ic: '#form-field-crm_custom_ic_mensal',
        radios: 'input[name="form_fields[crm_custom_radio_mensal]"]',
        radioGroup: '.elementor-field-group-crm_custom_radio_mensal',
        button: '#btn_custom_mensal',

        // Mobile
        mobile: {
          price: '#price_custom_mensal_mobile p',
          redes: '#form-field-crm_custom_redes_sociais_mensal_mobile',
          imob: '#form-field-crm_custom_imobiliario_mensal_mobile',
          ic: '#form-field-crm_custom_ic_mensal_mobile',
          radios: 'input[name="form_fields[crm_custom_radio_mensal_mobile]"]',
          radioGroup: '.elementor-field-group-crm_custom_radio_mensal_mobile',
          button: '#btn_custom_mensal_mobile',
          title: '#title_custom_mensal_mobile'
        }
      }
    }

  },

  // Prices
  prices: {

    anual: {
      marketing: {
        multiconta: 4,
        monoconta: 3
      },
      custom: {
        radio: {
          custom_multiconta: 4,
          custom_monoconta: 3
        },
          extras: {
          imobiliario: 0,
          ic: 15
        }
      }
    },

    mensal: {
      marketing: {
        multiconta: 5,
        monoconta: 2
      },
      custom: {
        radio: {
          custom_multiconta: 5,
          custom_monoconta: 2
        },
          extras: {
          imobiliario: 0,
          ic: 15
        }
      }
    }

  },

  // Href Maps
  hrefs: {
    anual: {
      marketing: {
        multiconta: '/carrinho/?add-to-cart=1220',
        monoconta: '/carrinho/?add-to-cart=1219'
      },
      custom: {
        '': '/carrinho/?add-to-cart=1214',
        rm: '/carrinho/?add-to-cart=1220',
        rn: '/carrinho/?add-to-cart=1219',
        i: '/carrinho/?add-to-cart=1215',
        c: '/carrinho/?add-to-cart=1217',
        rmi: '/carrinho/?add-to-cart=1243',
        rmc: '/carrinho/?add-to-cart=1244',
        rni: '/carrinho/?add-to-cart=1245',
        rnc: '/carrinho/?add-to-cart=1246',
        ic: '/carrinho/?add-to-cart=1247',
        rmic: '/carrinho/?add-to-cart=1249',
        rnic: '/carrinho/?add-to-cart=1250'
      }
    },

    mensal: {
      marketing: {
        multiconta: '/carrinho/?add-to-cart=1264',
        monoconta: '/carrinho/?add-to-cart=1263'
      },
      custom: {
        '': '/carrinho/?add-to-cart=1226',
        rm: '/carrinho/?add-to-cart=1264',
        rn: '/carrinho/?add-to-cart=1263',
        i: '/carrinho/?add-to-cart=1228',
        c: '/carrinho/?add-to-cart=1229',
        rmi: '/carrinho/?add-to-cart=1265',
        rmc: '/carrinho/?add-to-cart=1267',
        rni: '/carrinho/?add-to-cart=1268',
        rnc: '/carrinho/?add-to-cart=1269',
        ic: '/carrinho/?add-to-cart=1270',
        rmic: '/carrinho/?add-to-cart=1271',
        rnic: '/carrinho/?add-to-cart=1272'
      }
    }
  },

  // Default
  fallbacks: {
    default: '/contacte-nos',
  }

};