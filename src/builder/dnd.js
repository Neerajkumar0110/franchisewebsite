// What is being dragged right now. Shared by the canvas, the section list and the
// "Add section" library (dataTransfer can't be read during dragover, so a module value).
//   { kind: 'section', sid }          an existing section
//   { kind: 'item', sid, iid }        a card inside a section
//   { kind: 'new', type }             a section from the library
let current = null;
export const startDrag = (e, payload) => {
  current = payload;
  try {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', payload.kind); // Firefox needs data to start a drag
  } catch {
    /* ignore */
  }
};
export const getDrag = () => current;
export const endDrag = () => {
  current = null;
};

// before / after the element under the pointer. Cards laid out in a row use the
// horizontal middle; sections (stacked) use the vertical middle.
export function sideOf(e, el, axis = 'y') {
  const r = el.getBoundingClientRect();
  return axis === 'x' ? (e.clientX < r.left + r.width / 2 ? 'before' : 'after') : e.clientY < r.top + r.height / 2 ? 'before' : 'after';
}
