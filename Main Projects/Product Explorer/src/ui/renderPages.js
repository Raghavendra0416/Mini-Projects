export function renderPageNumbers(count, currentPage, onPageChange) {
    const container = document.querySelector('#page-nums');
    container.replaceChildren();

    if (count === 0) {
        container.hidden = true;
        return;
    }

    container.hidden = false;

    const addButton = (label, page, { disabled = false, current = false } = {}) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = current ? 'page current-page' : 'page';
        button.textContent = label;
        button.disabled = disabled;
        if (current) button.setAttribute('aria-current', 'page');
        button.addEventListener('click', () => onPageChange(page));
        container.appendChild(button);
    };

    addButton('←', currentPage - 1, { disabled: currentPage === 1 });
    for (let page = 1; page <= count; page++) {
        addButton(String(page), page, { current: page === currentPage });
    }
    addButton('→', currentPage + 1, { disabled: currentPage === count });
}
