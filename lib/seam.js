// Draws the thread, needle and bobbin, and moves them as the page scrolls.
// Returns a function that stops everything.
import { linkedIn } from "./portfolio-data"

export function startSeam() {
  const $ = (i) => document.getElementById(i),
    NS = "http://www.w3.org/2000/svg"
  const seam = $("seam"),
    needle = $("needle"),
    main = $("top"),
    calm = matchMedia("(prefers-reduced-motion:reduce)")
  let segs = [],
    stitches = [],
    shown = 0,
    cur = 0,
    total = 1,
    keys = [],
    loops = [],
    ang = 90,
    raf = 0,
    phase = 0
  const el = (d, c) => {
    const p = document.createElementNS(NS, "path")
    p.setAttribute("d", d)
    p.setAttribute("class", c)
    seam.append(p)
    return p
  }
  const box = (e) => {
    let x = 0,
      y = 0,
      n = e
    while (n && n !== main) {
      x += n.offsetLeft
      y += n.offsetTop
      n = n.offsetParent
    }
    return { x, y, w: e.offsetWidth, h: e.offsetHeight }
  }

  /* Lays the seam through the real page layout, so it re-routes on any screen size. */
  function build() {
    seam.innerHTML = ""
    segs = []
    stitches = []
    loops = []
    keys = []
    shown = 0
    total = 0
    const W = main.clientWidth,
      H = main.offsetHeight,
      small = W <= 760,
      lx = small ? W - 10 : W * 0.91
    seam.setAttribute("height", H)
    seam.setAttribute("viewBox", `0 0 ${W} ${H}`)
    let x, y
    /* a group of path pieces shares one stretch of scroll */
    const group = (parts, y0, y1) => {
      const from = total
      for (const [d, type, cls] of parts) {
        const p = el(d, type === "under" ? "" : "g " + (cls || ""))
        if (type === "under") p.style.display = "none"
        const len = p.getTotalLength()
        segs.push({ p, from: total, len, type })
        total += len
      }
      keys.push([y0, from], [y1, total])
    }
    const go = (nx, ny, type = "run") => {
      if (nx === x && ny === y) return
      const m = (ny - y) * 0.5
      group([[`M${x} ${y}C${x} ${y + m} ${nx} ${ny - m} ${nx} ${ny}`, type]], y, ny)
      x = nx
      y = ny
    }
    const lane = (e) => {
      const b = box(e)
      go(lx, b.y + 24)
      go(lx, b.y + b.h - 24)
    }
    const loop = (e) => {
      const b = box(e),
        i = 14,
        l = b.x + i,
        r = b.x + b.w - i,
        t = b.y + i,
        o = b.y + b.h - i,
        c = b.x + b.w / 2
      go(c, t)
      const at = total,
        s = e.dataset.s || "back"
      group([[`M${c} ${t}H${r}V${o}H${l}V${t}H${c}`, s, "on"]], t, t + (o - t) * 0.86)
      loops.push([e, at + 30])
      group([[`M${c} ${t}V${b.y + b.h + 6}`, "under"]], t + (o - t) * 0.86, b.y + b.h + 6)
      x = c
      y = b.y + b.h + 6
    }
    const sp = document.getElementById("spool").getBoundingClientRect(),
      mt = main.getBoundingClientRect()
    const sx = sp.left - mt.left + sp.width * 0.8,
      sy = sp.top - mt.top + sp.height * 0.72
    x = small ? sx + 50 : sx + 20
    y = sp.bottom - mt.top + 22
    const lead = `M${sx} ${sy}C${sx + 70} ${sy + 40} ${x + 40} ${y - 60} ${x} ${y}`
    el(lead, "u").setAttribute("transform", "translate(1 2)")
    el(lead, "s")
    lane($("projects"))
    document.querySelectorAll(".patch").forEach(loop)
    lane($("skills"))
    const bs = [...document.querySelectorAll("#tin svg")].map((s) => {
        const d = box(s.parentNode),
          w = s.getBoundingClientRect().width
        return { x: d.x + d.w / 2, y: d.y + w / 2, w: d.w }
      }),
      rows = []
    for (const b of bs) {
      const r = rows.at(-1)
      r && Math.abs(r[0].y - b.y) < 5 ? r.push(b) : rows.push([b])
    }
    const flat = []
    rows.forEach((r, i) => flat.push(...(i % 2 ? r : r.reverse())))
    go(flat[0].x, flat[0].y)
    const parts = []
    flat.slice(1).forEach((b, i) => {
      const a = flat[i]
      if (Math.abs(a.y - b.y) < 5)
        parts.push([`M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${a.y + 20} ${b.x} ${b.y}`, "back"])
      else {
        const s = a.x > W / 2 ? 1 : -1,
          k = s > 0 ? Math.min(b.w * 0.8, W - 8 - a.x) : Math.min(b.w * 0.8, a.x - 8)
        parts.push([`M${a.x} ${a.y}C${a.x + s * k} ${a.y} ${b.x + s * k} ${b.y} ${b.x} ${b.y}`, "back"])
      }
    })
    const last = flat.at(-1)
    group(parts, y, last.y + 40)
    x = last.x
    y = last.y
    {
      const b = box(document.querySelector(".label")),
        k = Math.min(last.w * 0.9, W - 8 - x),
        c = b.x + b.w / 2,
        t = b.y + 14
      /* swing clear of the last button's name on the way to the label */
      group([[`M${x} ${y}C${x + k} ${y} ${x + k} ${t - 30} ${c} ${t}`, "run"]], y + 40, t)
      x = c
      y = t
    }
    loop(document.querySelector(".label"))
    if (small) {
      lane(document.querySelector(".bio"))
      lane(document.querySelector(".say"))
    }
    const cb = box($("copy"))
    go(cb.x + cb.w / 2, cb.y + cb.w / 2)

    const under = document.createDocumentFragment(),
      over = document.createDocumentFragment()
    for (const s of segs) {
      if (s.type === "under") continue
      const [dash, gap] = { run: [13, 9], back: [15, 5], zig: [11, 0], cross: [12, 8], baste: [28, 16] }[
          s.type
        ],
        step = dash + gap,
        n = Math.max(1, Math.round(s.len / step)),
        k = s.len / n
      for (let i = 0; i < n; i++) {
        const a = s.p.getPointAtLength(i * k),
          b = s.p.getPointAtLength(i * k + (k * dash) / step)
        let d
        const dx = b.x - a.x,
          dy = b.y - a.y,
          q = Math.hypot(dx, dy) || 1,
          nx = (-dy / q) * 6,
          ny = (dx / q) * 6
        if (s.type === "zig") {
          const v = i % 2 ? 1 : -1
          d = `M${a.x + nx * v} ${a.y + ny * v}L${b.x - nx * v} ${b.y - ny * v}`
        } else if (s.type === "cross")
          d = `M${a.x + nx} ${a.y + ny}L${b.x - nx} ${b.y - ny}M${a.x - nx} ${a.y - ny}L${b.x + nx} ${b.y + ny}`
        else d = `M${a.x} ${a.y}L${b.x} ${b.y}`
        const mk = (c, f) => {
          const p = document.createElementNS(NS, "path")
          p.setAttribute("d", d)
          p.setAttribute("class", c + (s.type === "baste" || s.type === "cross" ? " thin" : ""))
          p.style.visibility = "hidden"
          f.append(p)
          return p
        }
        const u = mk("u", under)
        u.setAttribute("transform", "translate(1 2)")
        stitches.push([s.from + i * k + (k * dash) / step, u, mk("s", over)])
      }
    }
    seam.append(under, over)
  }
  function target() {
    const max = document.documentElement.scrollHeight - innerHeight,
      p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1,
      a = keys[0][0],
      z = keys.at(-1)[0],
      Y = a + p * (z - a)
    if (p > 0.998) return total
    for (let i = 0; i < keys.length; i += 2) {
      const [y0, l0] = keys[i],
        [y1, l1] = keys[i + 1]
      if (Y <= y1) return l0 + (l1 - l0) * Math.max(0, Math.min(1, (Y - y0) / (y1 - y0 || 1)))
    }
    return total
  }
  function paint(jump) {
    while (shown < stitches.length && stitches[shown][0] <= cur) {
      stitches[shown][1].style.visibility = stitches[shown][2].style.visibility = ""
      shown++
    }
    while (shown && stitches[shown - 1][0] > cur) {
      shown--
      stitches[shown][1].style.visibility = stitches[shown][2].style.visibility = "hidden"
    }
    const s = segs.find((s) => cur <= s.from + s.len) || segs.at(-1),
      t = Math.max(0, cur - s.from),
      a = s.p.getPointAtLength(t),
      b = s.p.getPointAtLength(Math.min(s.len, t + 3)),
      c = s.p.getPointAtLength(Math.max(0, t - 3))
    const want = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI,
      diff = ((want - ang + 540) % 360) - 180
    ang += jump ? diff : diff * 0.2
    const bob = calm.matches ? 0 : Math.sin(cur / 11) * 5
    needle.style.transform = `translate(${a.x}px,${a.y}px) rotate(${ang + bob}deg)`
    needle.className = s.type === "under" ? "under" : ""
    needle.style.opacity = cur >= total - 2 ? 0 : 1
    for (const [e, l] of loops) e.classList.toggle("sewn", cur >= l)
    $("copy").classList.toggle("done", cur >= total - 2)
    const left = 1 - cur / total
    $("yarn").setAttribute("r", 11 + 20 * left)
    ;[...$("rings").children].forEach((r) => (r.style.opacity = r.r.baseVal.value <= 11 + 20 * left ? 1 : 0))
    $("spin").setAttribute("transform", `rotate(${calm.matches ? 0 : cur / 4} 40 40)`)
    return Math.abs(diff) > 1 && !jump
  }
  function tick() {
    raf = 0
    const t = target(),
      d = t - cur
    cur = calm.matches || Math.abs(d) < 0.6 ? t : cur + d * 0.13
    if (paint(calm.matches) || cur !== t) raf = requestAnimationFrame(tick)
  }
  const wake = () => {
    raf ||= requestAnimationFrame(tick)
  }
  let live = true,
    note
  const relay = () => {
    if (!live) return
    build()
    cur = target()
    paint(true)
  }
  addEventListener("scroll", wake, { passive: true })
  const ro = new ResizeObserver(relay)
  ro.observe(main)
  addEventListener("resize", wake)
  document.fonts?.ready.then(relay)
  $("bob").onclick = () => scrollTo({ top: 0 })
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(linkedIn)
      $("msg").textContent = "Copied"
    } catch {
      $("msg").textContent = "Use the LinkedIn link instead"
    }
    clearTimeout(note)
    note = setTimeout(() => ($("msg").textContent = "Copy my LinkedIn link"), 2500)
  }
  return () => {
    live = false
    cancelAnimationFrame(raf)
    clearTimeout(note)
    ro.disconnect()
    removeEventListener("scroll", wake)
    removeEventListener("resize", wake)
    seam.innerHTML = ""
  }
}
