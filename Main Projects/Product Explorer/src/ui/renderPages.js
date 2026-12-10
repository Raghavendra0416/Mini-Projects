export function renderPageNumbers(count) {
    const ele = document.querySelector('#page-nums');
    ele.innerHTML = '';

    for (let i = 1; i <= count; i++) {
        const div = document.createElement('div');
        div.className = 'page';
        div.textContent = i;
        ele.appendChild(div);
    }
} 