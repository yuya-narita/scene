// After a swipe across the iframe boundary, mobile browsers can deliver the
// next touch's pointer events without synthesizing a click.
export function onTap(button, activate) {
  let touch = null;
  let handled = false;
  let pressed = false;
  button.addEventListener('pointerdown', event => {
    handled = false;
    pressed = event.isPrimary && event.button === 0;
    touch = pressed && event.pointerType !== 'mouse'
      ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
  });
  button.addEventListener('pointercancel', () => { touch = null; pressed = false; });
  button.addEventListener('pointerup', event => {
    const tap = touch;
    touch = null;
    if (tap?.id !== event.pointerId || Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>9) return;
    handled = true;
    if (button.contains(button.ownerDocument.elementFromPoint(event.clientX,event.clientY))) activate();
  });
  button.addEventListener('click', event => {
    const activateClick = event.detail === 0 || (pressed && !handled);
    pressed = false;
    if (activateClick) activate();
  });
}

function translate(x) {
  return 'translate3d('+x+'px,0,0)';
}

export function positionSlide(current, incoming, dx, offset) {
  current.style.transform = translate(dx);
  incoming.style.transform = translate(dx-offset);
}

export async function settleSlide(current, incoming, dx, offset, commit, duration) {
  const end = commit ? offset : 0;
  const options = {duration,easing:'ease-out',fill:'forwards'};
  const slides = [
    current.animate([{transform:translate(dx)},{transform:translate(end)}],options),
    incoming.animate([{transform:translate(dx-offset)},{transform:translate(end-offset)}],options)
  ];
  await Promise.all(slides.map(slide => slide.finished));
  return () => slides.forEach(slide => slide.cancel());
}
