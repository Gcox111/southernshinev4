document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-btn');
  const menu = document.querySelector('.mobile-menu');

  if (button && menu) {
    button.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.textContent = isOpen ? 'Close' : 'Menu';
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
        button.textContent = 'Menu';
      });
    });
  }

  const calculateEstimate = () => {
    const vehicle = document.querySelector('#vehicle');
    const condition = document.querySelector('#condition');
    if (!vehicle || !condition) return;

    let total = vehicle.value === 'car' ? 120 : 160;
    if (condition.value === 'heavy') total += 40;
    if (condition.value === 'extreme') total += 80;

    document.querySelectorAll('[data-addon]').forEach((addon) => {
      if (addon.checked) total += Number(addon.dataset.price || 0);
    });

    const totalElement = document.querySelector('#total');
    if (totalElement) totalElement.textContent = `$${total}`;

    const textButton = document.querySelector('#bookText');
    if (textButton) {
      const message = `Hi Southern Shine, my website estimate is $${total}. I would like to request an appointment.`;
      textButton.href = `sms:6016506984?&body=${encodeURIComponent(message)}`;
    }
  };

  document.querySelectorAll('#vehicle, #condition, [data-addon]').forEach((field) => {
    field.addEventListener('change', calculateEstimate);
  });

  calculateEstimate();
});
