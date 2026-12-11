// Keyboard support for the portfolio tiles.
// The tiles are <div>s that open a Bootstrap modal on click. index.html gives
// them tabindex="0" and role="button"; this makes Enter and Space activate
// them, as they would a real button.
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') {
        return;
    }
    const tile = event.target.closest && event.target.closest('.portfolio-item[role="button"]');
    if (!tile) {
        return;
    }
    event.preventDefault(); // stop Space from scrolling the page
    tile.click();
});
