# Motion

One easing everywhere: cubic-bezier(.22,1,.36,1). Slow, like handling prints. No bounce, no spin. Live demo: Motion board on the canvas / `docs/Motion.dc.html`.

| Moment | What happens | Duration | Trigger |
|---|---|---|---|
| Hero print drop | Prints fall 60px and settle into their tilt, left → centre → right | 0.9s, 0.2s stagger | Page load |
| Headline rise | Lines rise 24px + fade; subtext, button follow | 0.8s, 0.12s stagger | After prints (0.9s) |
| Hero drift | Background 0.85× scroll, side prints 1.1× | scroll-linked | Scroll |
| Photo develops in | clip-path inset(0 0 100% 0)→0, scale 1.08→1 | 1.2s, once | 25% in view |
| Sessions hover | Small photo follows cursor, row line darkens; tap expands on mobile | 0.35s | Hover / tap |
| Closing spread | 4 prints start stacked centre, spread out | 1s, 0.08s stagger | 40% in view |
| Button fill | Lighter fill sweeps left → right | 0.3s | Hover |
| WhatsApp bar | Mobile bar slides up | 0.5s | Past hero |

Reduced motion: everything becomes a 0.2s fade; drift off.

## Added (v1.1)
| Moment | What happens | Duration | Trigger |
|---|---|---|---|
| Camera flash | Soft white flash fades out before the prints drop | 0.7s | Page load |
| Prints lean | Hero prints shift toward the cursor at different depths | spring | Mouse move (desktop) |
| Gallery develop | Tapped thumbnail develops into the large frame (clip-path + scale) | 0.9s | Tap / click |
| Print lift | Closing prints straighten and rise | 0.5s | Hover |
| SHOOT drift | Footer "SHOOT" slides 80px into place | scroll-linked | Scroll |
