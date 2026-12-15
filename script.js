
const lens = document.getElementById('magnifier');
const lensContent = document.getElementById('magnifierContent');
const imageAreas = document.querySelectorAll('.image-wrap');

const lensSize = () => lens.getBoundingClientRect().width;

imageAreas.forEach((area) => {
  let alternateClone;

  area.addEventListener('pointerenter', (event) => {
    const alternate = area.querySelector('.alternate-image');

    alternateClone = alternate.cloneNode(true);

    lensContent.replaceChildren(alternateClone);

    lens.classList.add('is-visible');

    positionLens(event, area, alternateClone);
  });

  area.addEventListener('pointermove', (event) => {
    if (alternateClone) {
      positionLens(event, area, alternateClone);
    }
  });

  area.addEventListener('pointerleave', () => {
    lens.classList.remove('is-visible');
    alternateClone = null;
  });
});

function positionLens(event, area, clone) {
  const rect = area.getBoundingClientRect();
  const size = lensSize();
  const borderWidth = 5;

  const contentCenter = (size - borderWidth * 2) / 2;

  // Match the alternate illustration's dimensions to the original.
  clone.style.width = rect.width + 'px';
  clone.style.height = rect.height + 'px';

  // Offset the cloned illustration so the cursor's corresponding
  // image coordinates appear at the center of the magnifier.
  clone.style.left =
    (rect.left - event.clientX + contentCenter) + 'px';

  clone.style.top =
    (rect.top - event.clientY + contentCenter) + 'px';

  // Keep the lens centered on the pointer.
  lens.style.left = event.clientX + 'px';
  lens.style.top = event.clientY + 'px';
}
