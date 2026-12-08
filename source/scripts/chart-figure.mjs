// All guide charts use the same scrollable frame and retain a readable caption.
export function chartFigure(filename, description, captionHTML, escape) {
  const image = `<img src="assets/${escape(filename)}" alt="${escape(description)}" loading="lazy">`;
  return `<figure class="diagram"><div class="chart-viewport" tabindex="0" role="group" aria-label="Chart, scroll horizontally when needed">${image}</div><figcaption>${captionHTML}</figcaption></figure>`;
}
