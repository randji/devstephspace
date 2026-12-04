/* Démonstration pour un select HTML natif.
   Dans React, conserver le gestionnaire et l'état du formulaire existant. */
document.querySelectorAll('.ds-services-bvo [data-service-need]').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.getElementById('contact-need');
    if (!(select instanceof HTMLSelectElement)) return;
    const label = link.dataset.serviceNeed;
    const option = Array.from(select.options).find((item) => item.textContent.trim() === label);
    if (!option) return;
    select.value = option.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    /* Le lien garde son action native : l'ancre fonctionne sans JavaScript. */
  });
});
