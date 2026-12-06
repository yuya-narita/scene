// After a swipe across the iframe boundary, mobile browsers can deliver the
// next touch's pointer events without synthesizing a click.
export function onTap(button, activate) {
  let touch = null;
  let handled = false;
  button.addEventListener('pointerdown', event => {
    handled = false;
    touch = event.isPrimary && event.button === 0 && event.pointerType !== 'mouse'
      ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
  });
  button.addEventListener('pointercancel', () => { touch = null; });
  button.addEventListener('pointerup', event => {
    const tap = touch;
    touch = null;
    if (tap?.id !== event.pointerId || Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>9) return;
    handled = true;
    if (button.contains(button.ownerDocument.elementFromPoint(event.clientX,event.clientY))) activate();
  });
  button.addEventListener('click', event => {
    if (!handled || event.detail === 0) activate();
  });
}
