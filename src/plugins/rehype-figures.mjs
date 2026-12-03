/**
 * Turns images in case-study Markdown into proper figures.
 *
 *   ![Alt text](./image.webp "Caption text")
 *     -> one full-width image with a caption underneath
 *
 *   ![A](./a.webp "Caption A") ![B](./b.webp "Caption B")
 *     -> images written on the SAME line become a side-by-side gallery
 */
function isWhitespace(node) {
  return node.type === 'text' && node.value.trim() === '';
}

function toFigure(img) {
  const caption = img.properties?.title;
  if (img.properties) delete img.properties.title;
  img.properties = { ...img.properties, loading: 'lazy', decoding: 'async' };
  const children = [img];
  if (caption) {
    children.push({
      type: 'element',
      tagName: 'figcaption',
      properties: {},
      children: [{ type: 'text', value: String(caption) }],
    });
  }
  return { type: 'element', tagName: 'figure', properties: {}, children };
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'element' && child.tagName === 'p') {
      const meaningful = child.children.filter((c) => !isWhitespace(c));
      const allImages =
        meaningful.length > 0 &&
        meaningful.every((c) => c.type === 'element' && c.tagName === 'img');
      if (allImages) {
        if (meaningful.length === 1) {
          const fig = toFigure(meaningful[0]);
          fig.properties = { className: ['cs-figure'] };
          return fig;
        }
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['cs-gallery'], 'data-count': meaningful.length },
          children: meaningful.map((img) => {
            const fig = toFigure(img);
            fig.properties = { className: ['cs-figure'] };
            return fig;
          }),
        };
      }
    }
    walk(child);
    return child;
  });
}

export default function rehypeFigures() {
  return (tree) => walk(tree);
}
