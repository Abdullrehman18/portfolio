const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => n * n * (3 - 2 * n);

// `cue` is where the next chapter's top starts and ends a camera move, as fractions of the screen.
export function shotProgress(tops, viewportHeight, [start, end]) {
  return tops
    .slice(1)
    .reduce((sum, top) => sum + ease(clamp((start - top / viewportHeight) / (start - end))), 0);
}

// Distance at which a width x height subject fits inside a fraction of the screen.
export function fitDistance({ width, height, fov, aspect, frame }) {
  const tan = Math.tan((fov * Math.PI) / 360);
  return Math.max(height / (2 * tan * frame.height), width / (2 * tan * aspect * frame.width));
}
