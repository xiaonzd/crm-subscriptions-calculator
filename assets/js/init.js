document.addEventListener('DOMContentLoaded', function () {

  // Marketing
  CRM_ENGINE.initMarketing('anual');
  CRM_ENGINE.initMarketing('mensal');

  // Custom
  CRM_ENGINE.initCustom('anual');
  CRM_ENGINE.initCustom('mensal');

  // Mobile
  CRM_ENGINE.initCustom('anual', true);
  CRM_ENGINE.initCustom('mensal', true);

});