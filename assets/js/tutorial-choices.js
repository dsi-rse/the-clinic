// Require both choices before revealing tutorial steps. Keep choices per page.
const choices = document.querySelectorAll('[data-tutorial-choice]');

if (choices.length) {
  const selected = {};

  function updateGuide() {
    document.querySelectorAll('[data-platform-guide]').forEach((guide) => {
      guide.hidden = !(selected.platform && selected['work-location']);
    });
    document.querySelectorAll('[data-platform]').forEach((section) => {
      section.hidden = section.dataset.platform !== selected.platform;
    });
    document.querySelectorAll('[data-work-location]').forEach((section) => {
      section.hidden = section.dataset.workLocation !== selected['work-location'];
    });
    // data-setup lists every "platform-location" pair that should see a block,
    // e.g. data-setup="mac-local windows-local".
    const setup = `${selected.platform}-${selected['work-location']}`;
    document.querySelectorAll('[data-setup]').forEach((section) => {
      section.hidden = !section.dataset.setup.split(/\s+/).includes(setup);
    });

    // Number the visible steps 1, 2, 3... for the chosen setup.
    document.querySelectorAll('[data-platform-guide]').forEach((guide) => {
      let step = 0;
      guide.querySelectorAll('h2[id]').forEach((heading) => {
        let number = heading.querySelector('.step-number');
        if (!number) {
          number = document.createElement('span');
          number.className = 'step-number';
          heading.prepend(number);
        }
        if (heading.closest('[hidden]')) {
          number.textContent = '';
          return;
        }
        step += 1;
        number.textContent = `${step}. `;
      });
    });

    // Derive the contents from visible headings so their labels stay in sync.
    document.querySelectorAll('[data-tutorial-contents]').forEach((contents) => {
      contents.replaceChildren();
      const guide = contents.closest('[data-platform-guide]');
      guide.querySelectorAll('h2[id]').forEach((heading) => {
        if (heading.closest('[hidden]')) return;
        const label = heading.cloneNode(true);
        label.querySelectorAll('.anchor-link, .step-number').forEach((el) => el.remove());
        const link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = label.textContent.replace(/^\d+\.\s*/, '');
        const item = document.createElement('li');
        item.append(link);
        contents.append(item);
      });
    });
  }

  choices.forEach((choice) => {
    choice.querySelectorAll('input').forEach((input) => {
      input.checked = false;
      input.addEventListener('change', () => {
        selected[input.name] = input.value;
        updateGuide();
      });
    });
    choice.hidden = false;
  });
  updateGuide();
  document.querySelectorAll('[data-platform-fallback]').forEach((message) => {
    message.hidden = true;
  });
}
