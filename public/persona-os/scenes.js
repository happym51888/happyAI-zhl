const icons = {
  'settings-2':
    '<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  'share-2':
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  'messages-square':
    '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/>',
  'lock-keyhole':
    '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  pause:
    '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
  'file-text':
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  layers:
    '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  circle: '<circle cx="12" cy="12" r="10"/>',
  'mouse-pointer-2':
    '<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'book-open':
    '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  'list-checks':
    '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
}
const $ = (id) => document.getElementById(id),
  board = $('board'),
  detail = $('detail')
const night = ['#82f1e2', '#ffaf85', '#b8a7ff', '#77bcff', '#f1cc83'],
  t = ['内容评审', '话题讨论与投票', '头脑风暴', '专业 Bot 协作', '调研问卷与观点输出'],
  names = ['岚姐', '阿宁', '小周', '阿诚', '小禾', '宁妈妈', '林叔', '小林', '大齐']
let c = night,
  light = false
const icon = (s) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
  icons[s] +
  '</svg>'
const dot = (k) => '<i class="dot" style="--t:' + c[k] + '"></i>',
  xy = (x, y, k = 0) => 'style="left:' + x + 'px;top:' + y + 'px;--t:' + c[k] + '"'
const avatar = (id, w = 42) =>
  '<div data-face="' +
  id +
  '" class="avatar" style="width:' +
  w +
  'px;height:' +
  w +
  'px;--crop:' +
  (id % 3) * 50 +
  '% ' +
  Math.floor(id / 3) * 50 +
  '%"></div>'
const photo = (n, txt = '', cls = '') =>
  '<div class="photo f' +
  n +
  ' ' +
  cls +
  '" style="--crop:' +
  (n % 2) * 100 +
  '% ' +
  Math.floor(n / 2) * 100 +
  '%">' +
  txt +
  '</div>'
const stack = (ids) => '<div class="stack">' + ids.map((i) => avatar(i, 31)).join('') + '</div>'
function dlg(title, text) {
  detail.querySelector('h2').textContent = title
  detail.querySelector('p').textContent = text
  detail.showModal()
  freeze()
}
function size() {
  let s = Math.max(0.55, Math.min(innerWidth / 1600, innerHeight / 1040))
  board.style.transform = 'scale(' + s + ')'
  board.style.left = Math.max(0, (innerWidth - 1600 * s) / 2) + 'px'
  board.style.top = Math.max(0, (innerHeight - 1040 * s) / 2) + 'px'
  $('spacer').style.width = 1600 * s + 'px'
  $('spacer').style.height = 1040 * s + 'px'
}
onresize = size
size()
let page = 0,
  shot = 0,
  idea = 0,
  call = 0
function toggle(step) {
  location.hash = ((page + step + t.length) % t.length) + 1
}
function legend(k, l, n) {
  return '<span class="legend">' + dot(k) + l + ' <b class="num">' + n + '</b></span>'
}
function comments(id, role, at, txt) {
  return (
    '<button class="comment row" data-comment="' +
    id +
    '">' +
    avatar(id, 40) +
    '<div><div class="row between"><span><strong>' +
    names[id] +
    '</strong><small>' +
    role +
    '</small></span><time>' +
    at +
    '</time></div><p>' +
    txt +
    '</p></div></button>'
  )
}
function speak(id, x, y, k, txt, side = false) {
  return (
    '<button data-person="' +
    id +
    '" class="center person ' +
    (side ? 'rev' : '') +
    '" ' +
    xy(x, y, k) +
    '>' +
    avatar(id, 49) +
    '<div><b>' +
    names[id] +
    '</b><small>' +
    txt +
    '</small></div></button>'
  )
}
const action = (name, ic = 'arrow-up-right') =>
  '<button class="action" data-inspect>' + name + icon(ic) + '</button>'
function strip(n, ds) {
  return (
    '<div class="miniStrip">' +
    n.map((v, i) => photo(v, '<span>' + ds[i] + '</span>')).join('') +
    '</div>'
  )
}
let seed
function rand() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
function normal() {
  return (rand() + rand() + rand() + rand() - 2) * 1.7
}

function sky() {
  let a = $('sky').getContext('2d'),
    pi = Math.PI,
    tau = pi * 2
  a.scale(1.5, 1.5)
  seed = 67071 + page
  function glow(x, y, r, col, alpha = 1, ratio = 1, rot = 0) {
    a.save()
    a.translate(x, y)
    a.rotate(rot)
    a.scale(1, ratio)
    a.globalAlpha = alpha
    let g = a.createRadialGradient(0, 0, 0, 0, 0, r)
    g.addColorStop(0, col)
    g.addColorStop(0.45, col + '58')
    g.addColorStop(1, col + '00')
    a.fillStyle = g
    a.fillRect(-r, -r, r * 2, r * 2)
    a.restore()
  }
  function pt(x, y, r, col, op = 1) {
    a.globalAlpha = op
    a.fillStyle = col
    a.beginPath()
    a.arc(x, y, r, 0, tau)
    a.fill()
    a.globalAlpha = 1
  }
  function gem(x, y, r, col) {
    glow(x, y, r * 6, col, 0.32)
    pt(x, y, r, col)
    if (!light) pt(x, y, r * 0.52, '#f7ffff')
    if (r > 2.9) {
      glow(x, y, 17, col, 0.65, 0.065)
      glow(x, y, 11, col, 0.6, 0.065, pi / 2)
    }
  }
  function curve(pts, col, w = 1, op = 0.5) {
    a.strokeStyle = col
    a.globalAlpha = op
    a.lineWidth = w
    a.beginPath()
    a.moveTo(...pts[0])
    for (let p of pts.slice(1)) a.lineTo(...p)
    a.stroke()
    a.globalAlpha = 1
  }
  function ring(x, y, rx, ry, angle, k, op, start = 0, end = tau, width = 0.8) {
    a.beginPath()
    a.ellipse(x, y, rx, ry, angle, start, end)
    a.strokeStyle = c[k]
    a.lineWidth = width
    a.globalAlpha = op
    a.stroke()
    a.globalAlpha = 1
  }
  function field(x, y, w, h, k, density, rot = 0) {
    let pts = [],
      col = c[k]
    glow(x, y, w * 2, col, 0.105, h / w, rot)
    for (let i = 0; i < density; i++) {
      let u = normal() * w,
        v = normal() * h,
        xx = x + u * Math.cos(rot) - v * Math.sin(rot),
        yy = y + u * Math.sin(rot) + v * Math.cos(rot)
      if (i % 8 === 0) {
        let q = pts.filter(([X, Y]) => (X - xx) ** 2 + (Y - yy) ** 2 < 2800)
        for (let z of q.slice(-3)) curve([z, [xx, yy]], col, 0.62, 0.2)
        pts.push([xx, yy])
        gem(xx, yy, 0.8 + rand() ** 3 * 2.8, col)
      } else pt(xx, yy, rand() * 0.92 + 0.2, col, 0.18 + rand() * 0.53)
    }
  }
  function flow(fn, k, w, n = 1400) {
    let col = c[k]
    for (let m = 0; m < 22; m++) {
      let phase = rand() * tau,
        scale = normal() * 0.46,
        pts = []
      for (let i = 0; i <= 130; i++) {
        let t = i / 130,
          [x, y] = fn(t, scale + Math.sin(t * 7 + phase) * 0.25)
        pts.push([x, y])
      }
      curve(pts, col, m === 0 ? 1.3 : 0.55, m === 0 ? 0.74 : rand() * 0.21 + 0.05)
    }
    for (let i = 0; i < n; i++) {
      let t = rand(),
        [x, y] = fn(t, normal() * 0.57)
      x += normal() * w * 0.17
      y += normal() * w * 0.17
      if (i % 50 === 0) gem(x, y, 1 + rand() * 2.1, col)
      else pt(x, y, rand() ** 2 * 1 + 0.25, col, rand() * 0.62 + 0.12)
    }
  }
  a.globalCompositeOperation = light ? 'multiply' : 'lighter'
  if (!light) {
    glow(514, 454, 720, '#113061', 0.67, 0.74, -0.12)
    glow(1246, 149, 620, '#162951', 0.32, 0.87)
    glow(396, 795, 650, '#173464', 0.22, 0.4)
  } else {
    glow(540, 423, 603, '#9ec9fe', 0.21, 0.66)
  }
  for (let i = 0; i < 1950; i++) {
    let x = rand() * 1140,
      y = 90 + rand() * 736
    pt(x, y, rand() ** 2 * 1 + 0.18, light ? '#6893ca' : '#aedaff', rand() * (y < 220 ? 0.21 : 0.45))
  }
  a.save()
  a.beginPath()
  a.rect(0, 87, 1142, 730)
  a.clip()
  if (page === 0) {
    for (let m = 0; m < 5; m++)
      ring(564, 459, 440 + 20 * m, 169 + m * 11, -0.18 + m * 0.09, m, 0.11 + m * 0.045)
    for (let [x, y, k, r] of [
      [192, 358, 0, -0.75],
      [186, 550, 3, 0.45],
      [929, 317, 2, 0.35],
      [952, 545, 1, -0.71],
    ]) {
      field(x, y, 92, 50, k, 680, r)
    }
    for (let j = 0; j < 2; j++)
      flow(
        (t, d) => {
          let r = (t - 0.5) * 2.6
          return [
            570 + (403 + 24 * d) * Math.sin(r),
            463 + (j ? -1 : 1) * (205 + 21 * d) * Math.cos(r) + 41 * Math.sin(r * 3.2),
          ]
        },
        j ? 3 : 0,
        13,
        1250,
      )
  }
  if (page === 1) {
    let x = 559,
      y = 474,
      ang = -pi * 0.53
    for (let [v, k] of [
      [0.29, 1],
      [0.08, 2],
      [0.63, 0],
    ]) {
      let last = ang + tau * v
      ring(x, y, 131, 131, 0, k, 0.98, ang + 0.018, last - 0.018, 5)
      ring(x, y, 143, 143, 0, k, 0.4, ang + 0.018, last - 0.018, 1)
      for (let i = 0; i < Math.round(v * 160); i++) {
        let theta = ang + (i * tau) / 160
        curve(
          [
            [x + Math.cos(theta) * 148, y + Math.sin(theta) * 148],
            [x + Math.cos(theta) * (i % 5 ? 152 : 158), y + Math.sin(theta) * (i % 5 ? 152 : 158)],
          ],
          c[k],
          1,
          0.58,
        )
      }
      ang = last
    }
    ring(x, y, 111, 111, 0, 3, 0.26)
    for (let [k, offset, end, dir] of [
      [0, 1.18, 4.83, 1],
      [1, -1.3, 0.89, -1],
      [2, 0.89, 1.43, -1],
    ]) {
      let n = k === 2 ? 620 : 5100
      flow(
        (t, d) => {
          let r = offset + (end - offset) * t,
            b = Math.sin(t * pi),
            f = 180 + (k === 2 ? 14 : 32) * b + (16 + 43 * b) * d
          return [
            x + (f + (k === 2 ? 45 : 163) * b) * Math.cos(r),
            y + f * Math.sin(r) - 18 * Math.sin(2 * r),
          ]
        },
        k,
        12,
        n,
      )
    }
    field(271, 518, 98, 62, 0, 1300, -0.69)
    field(865, 397, 102, 59, 1, 990, -0.66)
    field(695, 672, 69, 35, 2, 430, -0.4)
    for (let i = 0; i < 7; i++) ring(x, y, 440 + i * 21, 191 + i * 8, -0.31, 3, 0.12, 0.18, 2.86)
    glow(x, y, 179, '#007f99', 0.15)
  }
  if (page === 2 || page === 3) {
    let work = page === 3,
      x = work ? 182 : 200,
      y = work ? 450 : 492
    if (!work) {
      glow(x, y, 180, c[3], 0.19)
      for (let i = 0; i < 15; i++)
        ring(x, y, 100 + rand() * 27, 74 + rand() * 24, rand() * pi, i % 2 ? 0 : 3, 0.14 + rand() * 0.18)
      flow(
        (t, d) => [x + (94 + 14 * d) * Math.cos(t * tau), y + (94 + 14 * d) * Math.sin(t * tau)],
        3,
        10,
        1200,
      )
    } else {
      ring(x, y, 116, 116, 0, 2, 0.34)
      ring(x, y, 136, 136, 0, 2, 0.22)
      field(x, y, 68, 70, 2, 530)
    }
    let ends = work
      ? [
          [577, 332, 0],
          [577, 626, 1],
        ]
      : [
          [662, 304, 0],
          [802, 504, 2],
          [608, 699, 1],
        ]
    ends.forEach(([ex, ey, k], idx) => {
      let n = work ? 72 : 98
      flow(
        (t, d) => {
          let px = x + n - 14 + (ex - x - 2 * n + 48) * t,
            py = y + ((ey - y) * (1 - Math.cos(pi * t))) / 2
          return [px, py + Math.sin(t * pi * 2) * 18 + ((work ? 32 : 47) * Math.sin(t * pi) + 4) * d]
        },
        k,
        8,
        work ? 620 : 1600,
      )
      field(ex, ey, work ? 72 : 92, work ? 48 : 52, k, work ? 480 : 690, idx === 0 ? -0.45 : 0.34)
      if (work) flow((t, d) => [ex + 55 + 146 * t, ey + Math.sin(t * pi) * d * 22], k, 5, 290)
      for (let i = 0; i < 4; i++) ring(ex, ey, 96 + i * 15, 58 + rand() * 32, rand() * pi, k, 0.19)
    })
    if (work) {
      a.setLineDash([3, 6])
      curve(
        [
          [577, 412],
          [577, 560],
        ],
        c[2],
        1.4,
        0.48,
      )
      a.setLineDash([])
    }
  }
  if (page === 4 && reportMode === 'single') surveyStars(ring, glow, gem, curve)
  a.restore()
  if (light) return
  a.globalCompositeOperation = 'source-over'
  let grad = a.createLinearGradient(1020, 0, 1142, 0)
  grad.addColorStop(0, '#060c1900')
  grad.addColorStop(1, '#070e1c')
  a.fillStyle = grad
  a.fillRect(1020, 90, 126, 732)
}
function spark(k, idx) {
  let co = c[k],
    v = 22,
    arr = []
  for (let i = 0; i < 24; i++) {
    v = Math.min(33, Math.max(3, v + (rand() - 0.55) * 15))
    arr.push(i * 4 + ',' + v.toFixed(1))
  }
  let p = arr.join(' ')
  return (
    '<svg width="94" height="36"><defs><linearGradient id="g' +
    idx +
    '" x2="0" y2="1"><stop stop-color="' +
    co +
    '" stop-opacity=".34"/><stop offset="1" stop-color="' +
    co +
    '" stop-opacity="0"/></linearGradient></defs><polygon points="0,36 ' +
    p +
    ' 92,36" fill="url(#g' +
    idx +
    ')"/><polyline fill="none" stroke="' +
    co +
    '" stroke-width="1.6" points="' +
    p +
    '"/></svg>'
  )
}
function metricInfo(i, title, count) {
  if (isOpinion()) return opinionReport()
  const explanations = [
    [
      '按参加本轮评审的人物去重。',
      '包含同一人在不同镜头留下的多条反馈。',
      '按咨询会话计数，只统计次数，不显示私聊正文。',
      '仅包含当前人物有权查阅的材料。',
      '需要确认的三处细节见右侧关键时刻。',
    ],
    [
      '每个人只有一张票。中间的环形比例来自票数，外围星群示意公开观点，不代表个人选票。',
      '同一人的不同发言分别计入，私聊不计入。',
      '按会话计数。公开讨论与私聊分开统计。',
      '只记录查询次数，不展示他人的查询内容。',
      '按同一人物前后两次明确的公开表态比较。仅凭发言顺序无法断定谁说服了谁。',
    ],
    [
      '按至少提出过一条想法的人物去重。',
      '保留合并前的原始想法。点击图中三个方向查看分镜。',
      '只计明确引用了另一条想法的回应。',
      '一次操作可以把多个相似想法归为一组。',
      '每个方向都要满足 8 秒以内、无旁白、不补拍。',
    ],
    [
      '一名编导、两名剪辑师，点击人物查看工作偏好。',
      '只统计项目讨论区的公开回复。',
      '本场四次咨询中，两次发生在剪辑师之间。其余两次向圈外人请教，只允许分享公开梗概。',
      '两名剪辑师查询了镜头清单、收音记录等项目资料。',
      '两份方案使用同一批素材。点击任一版本查看剪辑依据。',
    ],
    [
      '受邀的虚拟人，仅用于原型演示。',
      '三道题都已完成的问卷。',
      '未提交者不计入分布。',
      '每题附加一条简答理由。',
      '完成问卷数除以邀请人数。',
    ],
  ]
  dlg(
    title + '　' + count,
    explanations[page][i] + '\n\n预览数据。底部曲线示意活动变化，并未接入实时服务。',
  )
}
function stats() {
  const rows = [
    [
      ['评审人数', '128', '人'],
      ['反馈总数', '356', '条'],
      ['私下咨询', '42', '次'],
      ['资料查询', '27', '次'],
      ['待核实', '3', '处'],
    ],
    [
      ['参与表决', '1,200', '人'],
      ['公开发言', '3,486', '条'],
      ['私下咨询', '312', '次'],
      ['资料查询', '186', '次'],
      ['改变立场', '94', '人'],
    ],
    [
      ['参与创作', '36', '人'],
      ['提出想法', '48', '条'],
      ['相互启发', '67', '次'],
      ['合并相似项', '15', '次'],
      ['入围方向', '3', '个'],
    ],
    [
      ['协作成员', '3', '人'],
      ['公开讨论', '26', '条'],
      ['私下咨询', '4', '次'],
      ['素材检索', '12', '次'],
      ['待选版本', '2', '版'],
    ],
    [
      ['邀请作答', '260', '人'],
      ['有效回答', '240', '份'],
      ['未作答', '20', '人'],
      ['问卷题目', '3', '道'],
      ['完成率', '92.3', '%'],
    ],
  ]
  return (
    '<footer>' +
    (isOpinion()
      ? [
          ['共同素材', '1', '组'],
          ['独立观点', '6', '条'],
          ['主要主题', '3', '类'],
          ['希望补充画面', '2', '人'],
          ['提醒动机边界', '1', '人'],
        ]
      : rows[page]
    )
      .map(([l, v, u], i) => {
        let k = [0, 3, 2, 4, 1][i]
        return (
          '<button class="metric" data-metric="' +
          i +
          '"  style="--t:' +
          c[k] +
          '"><div><small>' +
          icon(
            (page === 4
              ? ['users', 'circle-check', 'circle', 'list-checks', 'flag']
              : page === 2
                ? ['users', 'messages-square', 'share-2', 'layers', 'flag']
                : ['users', 'messages-square', 'lock-keyhole', 'search', 'flag'])[i],
          ) +
          l +
          '</small><div class="val"><b>' +
          v +
          '</b><span>' +
          u +
          '</span></div></div>' +
          spark(k, i) +
          '</button>'
        )
      })
      .join('') +
    '</footer>'
  )
}
const notes = [
  [7, '00:02', '师傅为什么停手？', '我会想接着看。别急着切走，让这个表情多留半秒。'],
  [2, '00:04', '表针停了，还是镜头静止？', '多给一秒表盘特写，观众才有时间确认秒针没动。'],
  [0, '00:06', '这两个动作有先后关系吗？', '还没有现场记录能证明。先用空镜过渡，避免误导。'],
]
function review() {
  let tm = [2, 4, 6][shot],
    wave = ''
  for (let i = 0; i < 251; i++) {
    let h = (0.2 + 0.8 * rand()) * (10 + 39 * Math.pow(Math.sin(i * 0.044), 2))
    wave +=
      '<rect x="' +
      i * 4 +
      '" y="' +
      (30 - h / 2) +
      '" width="2.5" rx="1.2" height="' +
      h +
      '" fill="' +
      (i < tm * 31.375 ? c[0] : light ? '#a3b6d0' : '#47668a') +
      '"/>'
  }
  for (let i = 1; i <= 3; i++) {
    let x = i * 251
    wave +=
      '<path stroke="' +
      c[[0, 3, 1][i - 1]] +
      '" stroke-width="2" d="M' +
      x +
      ' 4v52"/><circle cx="' +
      x +
      '" cy="6" r="5" fill="' +
      c[[0, 3, 1][i - 1]] +
      '"/>'
  }
  return (
    '<div class="stage" style="top:296px;left:282px">' +
    photo([0, 1, 2][shot]) +
    '<span class="pos glass" style="left:18px;top:18px">初剪版　V1</span><div class="row between video"><div class="row"><button data-play id="play" aria-label="轮播镜头">' +
    icon(paused ? 'play' : 'pause') +
    '</button><span class="num">' +
    notes[shot][1] +
    ' <span class="muted"> / 00:08</span></span></div><span>镜头 ' +
    (shot + 1) +
    ' / 3</span></div></div>' +
    speak(7, 172, 339, 0, '想继续看', true) +
    speak(4, 157, 562, 3, '注意到停顿', true) +
    speak(2, 975, 311, 2, '查阅了素材') +
    speak(0, 987, 556, 1, '提出疑问') +
    '<div class="ruler"><svg width="1004" height="61">' +
    wave +
    '</svg><button aria-label="选择反馈时间点" data-time></button><div class="labels num">' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map((x) => '<span>0' + x + 's</span>').join('') +
    '</div></div>' +
    '<aside><div class="head"><h2>首轮观看反馈</h2>' +
    stack([4, 7, 6, 3]) +
    '</div><div class="row" style="align-items:baseline"><div class="big">75%</div><span class="muted">愿意继续看</span></div>' +
    '<div class="seg"><div style="width:75%;--t:' +
    c[0] +
    '"></div><div style="width:15.625%;--t:' +
    c[2] +
    '"></div><div style="width:9.375%;--t:' +
    c[1] +
    '"></div></div><div class="row between">' +
    legend(0, '继续', 96) +
    legend(2, '犹豫', 20) +
    legend(1, '离开', 12) +
    '</div><div class="split"></div><div class="row between"><h3>关键时刻</h3><small>点击定位镜头</small></div><div style="margin-top:6px">' +
    notes
      .map(
        ([id, at, q, ans], i) =>
          '<button data-pick="' +
          i +
          '" class="note row ' +
          (shot === i ? 'on' : '') +
          '">' +
          avatar(id, 37) +
          '<div style="flex:1"><div class="row between"><strong>' +
          q +
          '</strong><time>' +
          at +
          '</time></div><p>' +
          ans +
          '</p></div></button>',
      )
      .join('') +
    '</div>' +
    action('查看评审摘要', 'file-text') +
    '</aside>'
  )
}
function vote() {
  let bars = [
    ['支持', 756, 63],
    ['反对', 348, 29],
    ['弃权', 96, 8],
  ]
    .map(
      ([s, v, p], i) =>
        '<div class="voteRow" style="--t:' +
        c[i] +
        '">' +
        dot(i) +
        s +
        '<div class="bar"><div style="width:' +
        p +
        '%"></div></div><span class="num">' +
        v +
        ' 票</span><span class="num muted">' +
        p +
        '%</span></div>',
    )
    .join('')
  return (
    '<div class="center voteCenter" ' +
    xy(559, 474) +
    '><span>最终支持率</span><div class="big">63<span>%</span></div><div class="badge">' +
    icon('circle-check') +
    '提案通过</div></div>' +
    speak(7, 182, 435, 0, '支持保留', true) +
    speak(1, 309, 651, 0, '转为支持', true) +
    speak(2, 944, 331, 1, '建议先看表盘') +
    speak(4, 874, 616, 2, '暂不表态') +
    '<div class="center ringKey" ' +
    xy(553, 783) +
    '>' +
    legend(0, '支持', '756') +
    legend(1, '反对', '348') +
    legend(2, '弃权', '96') +
    '</div><aside><div class="head"><h2>表决结果</h2><span class="badge">全员已投票</span></div><div class="row between"><span class="muted">通过门槛</span><strong class="num">601 票</strong></div><div>' +
    bars +
    '</div><div class="split"></div><div class="row between"><h3>讨论回放</h3><small>公开发言摘选</small></div>' +
    comments(2, '剪辑师', '10:08', '先给表盘，观众才能知道师傅面对的是什么问题。') +
    comments(7, '观众', '10:12', '我反而想先看他的手停下来。表坏了很普通，人为什么停下来更吸引我。') +
    comments(1, '剪辑师', '10:15', '听完小林的反馈我改主意了。保留停顿，下一镜再交代表盘。') +
    action('查看决议与少数意见') +
    '</aside>'
  )
}
const ideas = [
  [
    '先给一个停顿',
    '人物动作',
    19,
    [0, 1, 2],
    [1, 7, 0],
    '先让师傅的手停在半空。保留现场底声，再切到没有走动的秒针。',
    '把停顿留给观众，别用字幕解释师傅当时在想什么。',
  ],
  [
    '听见时间消失',
    '声音反差',
    16,
    [0, 3, 1],
    [8, 4, 3],
    '从师傅停手切到店内空镜，让钟声突然停下，再回到表盘。',
    '用店里的钟声做对照。停声只当剪辑手法，别让人以为修表时真的断了声。',
  ],
  [
    '跟着一枚齿轮',
    '细节特写',
    13,
    [0, 2, 3],
    [3, 6, 2],
    '从师傅的视线切到镊子尖上的齿轮，最后拉开到修表店全景。',
    '让第二镜的齿轮成为视线落点，把空间留到最后才揭开。',
  ],
]
function brainstorm() {
  let pts = [
      [662, 304, 0],
      [802, 504, 2],
      [608, 699, 1],
    ],
    v = ideas[idea]
  return (
    '<div class="center brainCenter" ' +
    xy(200, 492) +
    '><div class="big">48</div><div>原始想法</div></div>' +
    pts
      .map(
        ([x, y, k], i) =>
          '<button class="pos idea ' +
          (idea === i ? 'active' : '') +
          '" data-pick="' +
          i +
          '" ' +
          xy(x - 50, y - 54, k) +
          '><div class="orbit">' +
          photo([0, 3, 2][i]) +
          '</div><div><h3>' +
          ideas[i][0] +
          '</h3><p>' +
          ideas[i][1] +
          '　<span class="num">' +
          ideas[i][2] +
          ' 条想法</span></p>' +
          stack(ideas[i][4]) +
          '</div></button>',
      )
      .join('') +
    '<aside><div class="head"><h2>创意分镜</h2><span class="badge">入围方向 ' +
    (idea + 1) +
    ' / 3</span></div>' +
    photo([0, 3, 2][idea], '<b style="font-size:21px">' + v[0] + '</b>', 'filmwide') +
    '<p style="margin:15px 0 17px;color:#c9d9ed;line-height:1.7">' +
    v[5] +
    '</p>' +
    strip(v[3], ['0 – 3 秒', '3 – 6 秒', '6 – 8 秒']) +
    '<div class="split"></div><div class="row between"><h3>补充想法</h3><small>已合并相近观点</small></div>' +
    comments(v[4][0], ['剪辑师', '录音师', '摄影师'][idea], '10:32', v[6]) +
    action('对比三个方向', 'layers') +
    '</aside>'
  )
}
function work() {
  let items = [
    [0, 182, 450, 2, '编导', '核对叙事依据'],
    [1, 577, 332, 0, '剪辑师', '人物优先'],
    [2, 577, 626, 1, '剪辑师', '因果优先'],
  ]
  let brief = [
    '让停顿多留半秒。下一镜给表盘，最后回到修表店的环境。',
    '保留停手的第一镜，立即切到秒针特写，再展示机芯。',
  ]
  return (
    items
      .map(([id, x, y, k, title, method]) => {
        let r = id === 0 ? 126 : 94
        return (
          '<button class="pos actor" data-person="' +
          id +
          '" ' +
          xy(x, y - r / 2, k) +
          '><div class="orbit" style="width:' +
          r +
          'px;height:' +
          r +
          'px">' +
          avatar(id, r) +
          '</div><h3>' +
          names[id] +
          ' <small style="display:inline;color:#b2c8de">' +
          title +
          '</small></h3><p style="font-size:16px">' +
          method +
          '</p></button>'
        )
      })
      .join('') +
    '<span class="pos glass" ' +
    xy(294, 308) +
    '>' +
    icon('send') +
    '交付分镜</span><span class="pos glass" ' +
    xy(306, 631) +
    '>' +
    icon('send') +
    '交付分镜</span>' +
    [0, 1]
      .map(
        (i) =>
          '<button class="shotlist pos ' +
          (i === call ? 'active' : '') +
          '" data-pick="' +
          i +
          '" ' +
          xy(778, i ? 554 : 260, i) +
          '><div class="row between"><strong>' +
          ['A　跟着人物走', 'B　先交代故障'][i] +
          '</strong>' +
          icon(i === call ? 'circle-check' : 'circle') +
          '</div>' +
          strip(i ? [0, 1, 2] : [0, 1, 3], i ? ['2 秒', '3 秒', '3 秒'] : ['4 秒', '2 秒', '2 秒']) +
          '<p>' +
          ['长停顿，保留同期声', '短停顿，强调秒针'][i] +
          '</p></button>',
      )
      .join('') +
    '<div class="pos tasknote" ' +
    xy(450, 496) +
    '>' +
    icon('lock-keyhole') +
    ' 私聊咨询 2 次</div><div class="pos tasknote" ' +
    xy(768, 765) +
    '>' +
    icon('mouse-pointer-2') +
    ' 选择剪辑版本，查看交接依据</div>' +
    '<aside><div class="head"><h2>交接记录</h2><span class="badge">等待编导确认</span></div><div class="row">' +
    avatar(0, 48) +
    icon('arrow-right') +
    avatar(call + 1, 48) +
    '<span style="margin-left:7px">岚姐 交给 ' +
    names[call + 1] +
    '</span></div><div class="split"></div><div class="row between"><h3>方案 ' +
    (call ? 'B' : 'A') +
    ' 的判断依据</h3><small>SOL v1</small></div><p style="margin:13px 0;color:#c9d9ec">' +
    (call
      ? '小周习惯先说明问题，从画面里可核实的事实开始，不推断师傅的动机。'
      : '阿宁剪人物片时，会先看表情和动作。如果观众能读懂停顿，就保留更多现场声。') +
    '</p>' +
    '<div class="tasknote" style="color:#8ae5d9">' +
    icon('book-open') +
    (call ? '回看资料　原始镜头清单' : '回看记忆　上次人物访谈剪辑') +
    '</div><div class="split"></div><h3>工作讨论</h3>' +
    comments(0, '编导', '10:47', '第一镜已经定了。别把两个独立动作剪成因果，第二镜怎么接？') +
    comments(call + 1, '剪辑师', '10:51', brief[call]) +
    action('预览交付清单', 'list-checks') +
    '</aside>'
  )
}
const questions = [
  {
    label: '第一印象',
    q: '看完开头，你最想知道什么？',
    options: ['为何停手', '表坏在哪', '这是谁的表'],
    votes: [132, 72, 36],
    quotes: [
      '他刚要碰到机芯又停了。是发现什么了吗？',
      '想先看一眼秒针，否则不知道为什么要修。',
      '看到这么旧的表，我想知道是谁还舍不得扔。',
    ],
    insight: '55% 的回答关注师傅停手的原因。可以先保留停顿，再让表盘交代故障。',
  },
  {
    label: '信息理解',
    q: '你能判断手表出了什么问题吗？',
    options: ['能看出停走', '只能看出在修', '没有看懂'],
    votes: [108, 96, 36],
    quotes: [
      '我看到秒针不动，知道表停了。',
      '镊子和机芯很好认，但看不出哪儿坏了。',
      '画面太快，只注意到一个人在低头。',
    ],
    insight: '只有 45% 的回答明确识别出停走。下轮可延长秒针特写，检验理解是否改善。',
  },
  {
    label: '分享意愿',
    q: '你愿意把这支短片分享给谁？',
    options: ['家人朋友', '爱好者', '暂不分享'],
    votes: [96, 84, 60],
    quotes: [
      '我爸也留着一块老表，我会发给他。',
      '想发给玩机械表的同学，看看他能不能判断故障。',
      '开头能吸引我，但看完故事我才知道想不想分享。',
    ],
    insight: '四分之一暂不愿分享。愿意继续看和愿意转发需要分开评价。',
  },
]
let question = 0,
  group = 0
let reportMode = 'overall'
const stimulus = '师傅手里的动作忽然停住。镜头转向一块旧表，随后拉远，店里只剩下一盏亮着的灯。'
const opinions = [
  [7, 0, '停手让我想知道发生了什么，开头这一拍我想留着。', '动作打断了预期，先留下疑问更能吸引我。'],
  [2, 1, '我看得出是旧表，看不出它是不是坏了。表盘能再多留一秒吗？', '静帧不足以区分停走和定格。'],
  [0, 2, '文案只写看到的动作就好，不要说他在责怪谁。', '画面没有交代人物动机。'],
  [1, 0, '我也想先看停顿，再让表盘回答一部分问题。', '先建立人物，再补环境信息。'],
  [4, 1, '我只注意到师傅低头，得再看一遍才发现旧表。', '第一遍能否认清物件比剪辑技巧更重要。'],
  [8, 0, '保留停手这个开头，但声音上别用突然静音暗示表停了。', '不能用人为静音冒充现场证据。'],
]
const themes = ['保留停顿', '补足表盘信息', '克制动机推断']
function isOpinion() {
  return page === 4 && reportMode === 'opinion'
}
function reportNav() {
  return (
    '<div class="pos qtabs"><button data-mode="overall" aria-pressed="' +
    (reportMode !== 'opinion') +
    '">多题问卷</button><button data-mode="opinion" aria-pressed="' +
    isOpinion() +
    '">统一素材 · 观点征集</button>' +
    (isOpinion()
      ? ''
      : '<span></span><button data-mode="overall" aria-pressed="' +
        (reportMode === 'overall') +
        '">综合结果</button>' +
        questions
          .map(
            (a, i) =>
              '<button data-q="' +
              i +
              '" aria-pressed="' +
              (reportMode === 'single' && i === question) +
              '">0' +
              (i + 1) +
              '　' +
              a.label +
              '</button>',
          )
          .join('')) +
    '</div>'
  )
}
function overall() {
  return (
    reportNav() +
    '<div class="reportGrid"><div class="wrapReport"><div class="row between"><h2>三道题放在一起看</h2>' +
    stack([...new Set(surveyActors.flat())]) +
    '</div><p>停手吸引了注意，但故障交代得不够清楚。把第二镜留给表盘，再验证观众是否看懂。</p>' +
    questions
      .map(
        (v, i) =>
          '<button data-q="' +
          i +
          '" class="qSummary"><div class="row between"><b>0' +
          (i + 1) +
          '　' +
          v.q +
          '</b><small>查看单题　↗</small></div><div class="qBar">' +
          v.votes
            .map((n, j) => '<i style="width:' + n / 2.4 + '%;background:' + c[j] + '"></i>')
            .join('') +
          '</div><div class="row between">' +
          v.options
            .map(
              (o, j) =>
                '<span>' +
                dot(j) +
                o +
                '　' +
                v.votes[j] +
                ' 人 · ' +
                Math.round(v.votes[j] / 2.4) +
                '%</span>',
            )
            .join('') +
          '</div></button>',
      )
      .join('') +
    '</div><div class="takeaways"><h2>结论与下一步</h2><h3>01　开场值得保留</h3><p>132 人最关心为什么停手。另有 72 人想先弄清故障，下一镜需要给出线索。</p><h3>02　理解有缺口</h3><p>108 人看出停走。其余 132 人只知道在修表，或没看懂。延长表盘特写一秒，对比两版的识别率。</p><h3>03　分享对象有差异</h3><p>96 人选亲友，84 人选爱好者，60 人暂不分享。下一轮分别测试人物故事和维修过程两种文案。</p><small>同一批 240 份模拟答卷。各题分开统计，不能认定两组 132 人是同一批人。</small>' +
    action('查看逐题数据', 'file-text') +
    '</div></div>'
  )
}
function opinionBoard() {
  return (
    reportNav() +
    '<div class="reportGrid opinionGrid"><div class="wrapReport"><div class="row between"><h2>共同材料</h2><small>静帧分镜 · 00:08 · 无声</small></div><video poster="./cover.jpg" src="./preview.mp4" controls playsinline preload="metadata" aria-label="修表店八秒分镜"></video><p>' +
    stimulus +
    '</p><small>每个人看相同的视频和文字，独立回答，不可见他人的观点。</small></div><div class="takeaways"><div class="row between"><h2>观点整理　<small>6 人独立表达</small></h2>' +
    stack(opinions.map((r) => r[0])) +
    '</div><p>3 人主张保留停顿，2 人希望更早看清表盘。还有 1 人提醒，文案不能替师傅解释动机。</p>' +
    themes
      .map((label, i) => {
        const group = opinions.filter((x) => x[1] === i),
          r = group[0]
        return (
          '<button class="themeQuote" data-opinion="' +
          opinions.indexOf(r) +
          '"><div class="row between"><b style="color:' +
          c[i] +
          '">' +
          label +
          '　' +
          group.length +
          ' 人</b><small>查看原话 ↗</small></div><div class="row">' +
          avatar(r[0], 32) +
          '<span>' +
          names[r[0]] +
          '　' +
          r[2] +
          '</span></div></button>'
        )
      })
      .join('') +
    '<p><b>建议</b>　保留停手，补一秒连续表盘画面。旁白只描述动作，不暗示停手的原因。</p>' +
    action('查看全部观点与分歧', 'messages-square') +
    '</div></div>'
  )
}
function opinionReport() {
  dlg(
    '统一素材 · 观点分析',
    '同一段分镜及配文，6 人独立作答，按主要诉求各归入一组。\n\n共同关切是让观众看懂第一个动作。分歧在于先留悬念还是先交代故障。不要把停手解读为责怪徒弟，也不要用静音冒充表停了。\n\n' +
      themes
        .map(
          (label, i) =>
            label +
            '\n' +
            opinions
              .filter((v) => v[1] === i)
              .map((v) => names[v[0]] + '　' + v[2])
              .join('\n'),
        )
        .join('\n\n') +
      '\n\n下一轮只改变表盘时长，比较识别故障与愿意继续观看的人数。',
  )
}

function survey() {
  const v = questions[question]
  if (reportMode === 'opinion') return opinionBoard()
  if (reportMode === 'overall') return overall()
  let html = reportNav()
  html += v.options
    .map(
      (o, i) =>
        '<button class="center population" data-group="' +
        i +
        '" aria-pressed="' +
        (i === group) +
        '" ' +
        xy(...pop[i], i) +
        '><b class="big">' +
        (v.votes[i] / 2.4).toFixed(0) +
        '%</b><strong>' +
        o +
        '</strong><span>' +
        v.votes[i] +
        ' 人</span></button>',
    )
    .join('')
  html +=
    '<div class="pos qlegend">' + icon('users') + '每颗亮点代表 1 份回答　 ·　 点击人群查看观点</div>'
  const ids = surveyActors[question]
  return (
    html +
    '<aside><div class="head"><h2>单题分析</h2><span class="badge">第 ' +
    (question + 1) +
    ' 题 / 3</span></div><p class="insight">' +
    v.insight +
    '</p><div class="split"></div><h3>各组回答摘选</h3><div class="voices">' +
    v.options
      .map(
        (o, i) =>
          '<button class="voice" data-group="' +
          i +
          '" style="--t:' +
          c[i] +
          '" aria-pressed="' +
          (i === group) +
          '">' +
          avatar(ids[i]) +
          '<div><div class="row between"><strong>' +
          o +
          '</strong><small>' +
          v.votes[i] +
          ' 人</small></div><p>' +
          v.quotes[i] +
          '</p></div></button>',
      )
      .join('') +
    '</div>' +
    action('返回问卷综合结果', 'file-text') +
    '</aside>'
  )
}
const pop = [
  [281, 525],
  [687, 412],
  [895, 640],
]
function surveyStars(ring, glow, gem, curve) {
  const v = questions[question]
  for (let k = 0; k < 3; k++) {
    let [x, y] = pop[k],
      n = v.votes[k],
      col = c[k],
      sz = 107 + n * 0.52
    glow(x, y, sz * 1.5, col, group === k ? 0.19 : 0.1)
    for (let j = 0; j < 4; j++) ring(x, y, sz + j * 7, sz * 0.64 + j * 10, j * 0.95, k, 0.22)
    ring(x, y, 90, 90, 0, k, group === k ? 0.95 : 0.36, 0, Math.PI * 2, group === k ? 2 : 1)
    let pool = []
    for (let i = 0; i < n; i++) {
      const angle = i * 2.39996,
        r = 105 + (sz - 88) * Math.sqrt((i + 0.3) / n) + normal() * 4
      const p = [x + r * Math.cos(angle), y + r * Math.sin(angle)]
      for (let u of pool) if (Math.hypot(p[0] - u[0], p[1] - u[1]) < 40) curve([u, p], col, 0.75, 0.26)
      pool.push(p)
      gem(...p, 1.8 + rand() * 2.4, col)
    }
  }
}
function surveyReport() {
  dlg(
    '调研观点报告',
    '模拟样本 240 份，三题均为单选。结果只描述这组虚拟人。\n\n' +
      questions
        .map(
          (v) =>
            v.q + '\n' + v.options.map((x, i) => x + ' ' + v.votes[i]).join('　') + '\n' + v.insight,
        )
        .join('\n\n'),
  )
}

function inspect() {
  if (isOpinion()) return opinionReport()
  if (page === 4 && reportMode === 'single') {
    reportMode = 'overall'
    startTurn(0, true)
    return
  }
  if (page === 4) return surveyReport()
  dlg(
    ['评审摘要', '决议与少数意见', '三个入围方向', '交付清单'][page],
    [
      '128 人中有 96 人愿意继续看。\n\n修改建议\n保留人物停顿，延长表盘特写。对时间关系尚未核实的动作，用店内空镜过渡。\n\n下一轮只改变停顿时长，比较理解与继续观看意愿。',
      '全体 1,200 人已提交，支持 756 票，达到 601 票门槛。\n\n决议\n首镜保留师傅停手，第二镜交代手表故障。\n\n少数意见\n348 票反对。部分发言者担心观众无法快速识别故障，建议缩短开场停顿。',
      ideas.map((v, i) => v[0] + '　' + v[2] + ' 条想法\n' + v[5]).join('\n\n'),
      '剪辑方案 ' +
        (call ? 'B' : 'A') +
        '　' +
        names[call + 1] +
        ' → 岚姐\n\n' +
        (call
          ? '0–2 秒　停手\n2–5 秒　秒针\n5–8 秒　机芯'
          : '0–4 秒　停手\n4–6 秒　秒针\n6–8 秒　修表店全景') +
        '\n\n交接前需核对素材出处与声画时序。此处只预览分镜，不生成视频。',
    ][page],
  )
}
// Fictional identities. Changes to a judgement rule create versions; events stay separate.
const identities = [
  [
    'lan',
    '35 岁 · 杭州',
    '纪录片编导',
    '跟家人吃晚饭时常听长辈讲老手艺。大学在校报做过口述史，工作后仍会把采访原话念给当事人听。',
    '让被拍的人认得出自己的故事。',
    '采访、叙事结构和事实核对。未经确认不替当事人解释动机。',
    '先问当事人，再对时间码。会议上直接指出缺口，允许保留分歧。',
    '原始采访 > 现场记录 > 同事转述',
    '不以热度证明动机。找不到原话时保留问句。',
    '家人谈手艺，校报记者帮查背景。向阿宁问素材，向小周核对时序。',
    '2025-01-10',
    '采访时师傅解释停手是去换工具，团队原先猜他不信任徒弟。',
    '人物采访',
    '做手艺人口述史时，保留了受访者纠正前提的片段。',
  ],
  [
    'ning',
    '29 岁 · 杭州',
    '纪录片剪辑师',
    '小时候在修理铺写作业，长大后常在夜里戴耳机粗剪。周末和同学看短片，习惯先听一遍，再看画面。',
    '让观众有时间观察人物。',
    '人像剪辑、环境声和节奏。没有证据时不拼接因果。',
    '先留动作和呼吸，再交代情境。意见冲突时剪两个版本试放。',
    '现场同期声 > 原始素材 > 观众反馈',
    '观众看不懂时提早交代事实。不会用配乐暗示未经证实的心情。',
    '家人宁妈妈熟悉修理铺。校影像社同学小禾提供观感。编导岚姐核对素材边界。',
    '2011-07-10',
    '在长辈的修理铺，她常凭工具停下的声音判断大人何时有空说话。',
    '短片试映',
    '学校影像社放映时，小禾记得停顿，却没看懂为何停下。',
  ],
  [
    'zhou',
    '31 岁 · 上海',
    '剪辑师',
    '习惯在通勤时看拆解视频。大学拍实验课，家里修东西前先录一段故障现象。',
    '让没接触过这门手艺的人也能复述过程。',
    '流程剪辑和声音衔接。不能把不同天的素材当作连续操作。',
    '先找问题，再看步骤。会上倾向先给可复验的反例。',
    '连续镜头 > 维修记录 > 测评短片',
    '时序不明确就保留未知。首镜已定时优先用下一镜补足证据。',
    '同学能解释工艺，朋友小禾会问哪里坏了，同事岚姐能确认叙事。',
    '2024-11-02',
    '放映后小禾问，最后修好的东西一开始坏在哪里。',
    '工序片复盘',
    '把故障前置后，岚姐能准确复述修理步骤。',
  ],
  [
    'cheng',
    '34 岁 · 南京',
    '摄影师',
    '学生时代在暗房练构图，周末带孩子扫街。喜欢看未调色的长镜头。',
    '观众能知道视线落在哪里。',
    '光位、景别、焦点。不能用镜头位置推断人际关系。',
    '先看光线、视线和可拍性，用草图说明。',
    '现场样片 > 镜头参数 > 风格参考',
    '只做概念提案时可以先讲氛围。素材不足则保留空镜。',
    '家人试看片子，摄影群比较器材。同学做灯光，工作时向岚姐核对拍摄许可。',
    '2023-03-11',
    '给工匠拍手部时，镜面反光挡住了零件。',
    '展馆拍摄',
    '试拍发现一个过肩镜头就能说明工匠在看什么。',
  ],
  [
    'he',
    '28 岁 · 宁波',
    '观影小组成员',
    '大学加入影像社。周末组织朋友放映，和家人看电视时喜欢边看边问。',
    '第一遍就能理解故事，愿意听完再表态。',
    '能记录普通观众的观看感受，不代表所有观众。',
    '第一遍先看懂，再问为什么。群体压力大时会私下提问。',
    '完整片段 > 同伴的具体描述 > 热门评论',
    '独立评审前不看他人结论。没有对照时愿意暂缓投票。',
    '和阿宁是校友，在周末观影组认识小周。家人提供不同年龄段的看法。',
    '2019-03-20',
    '校影像社试映，记住了人物停手，却没明白原因。',
    '开头理解调研',
    '第二次放映提前交代故障后，才理解第一次看到的动作。',
  ],
  [
    'mother',
    '56 岁 · 杭州',
    '家庭体验观察者',
    '家里曾开过修理铺。年轻时在夜校学记账，喜欢和邻里聊老物件和维修经验。',
    '愿意把有用、说得清的生活经验留给家人。',
    '可核对生活动作，不能鉴定机芯。',
    '先看像不像日常操作，有疑问会找熟人核实。',
    '亲历 > 老师傅示范 > 网帖',
    '只对见过的做法有把握。不同铺子的习惯可能不同。',
    '女儿阿宁问生活细节。老顾客和夜校同学能补充不同年代的使用经验。',
    '2012 年',
    '修理铺每天收工都要把工具逐件归位。',
    '社区旧物访问',
    '提醒拍摄团队把接件与修理分开记录。',
  ],
  [
    'linshu',
    '46 岁 · 苏州',
    '机械表爱好者',
    '中学参加科技组，习惯周末陪家人逛旧货市场。会整理维修说明书。',
    '弄清异常现象和判断的边界。',
    '能辨识零件，不凭一帧画面给出维修诊断。',
    '先认机芯，再看症状，拿不准就说明缺什么。',
    '厂商资料 > 连续实拍 > 表友口述',
    '复古改装表需要实物确认，型号相似不足以判断。',
    '家人收藏旧表，科技组校友常分享手册，表友群可以帮忙比对型号。',
    '2022-06-03',
    '两块外观相近的表，内部结构不同。',
    '旧表展览',
    '建议展签只写可观测的现象，保留故障原因。',
  ],
  [
    'agent-01',
    '27 岁 · 上海',
    '产品设计师',
    '独居，正在布置租房。晚上刷家居实拍，常组织朋友看球。买大件先量尺寸，再比较售后。',
    '朋友来时能围坐，独处时也能顺利走到窗边。',
    '懂信息层级和空间试摆。不能认证声学性能，不能代替朋友购买。',
    '先看场景和限制，再核对证据。个人可以凭喜好，替团队发言要有依据。',
    '实物试摆 > 原始记录 > 朋友经验 > 热门评论',
    '低成本且可撤销时可以凭直觉。熟悉品牌不等于会推荐具体型号。',
    '家人提醒维修渠道；同学阿禾一起试摆；陈姐核对主张；球友小齐关注打扰；邻里提醒退租复原。',
    '大学课程',
    '阿禾用胶带标出展台边界，两人站进去就挡住入口。小林走了一遍后改图。',
    '客厅布局咨询',
    '建议阿禾用纸箱试摆。收到照片确认换了方向，是否购买未知。',
  ],
  [
    'qi-sound',
    '32 岁 · 成都',
    '现场录音师',
    '读书时做校园电台，每周收集街巷声音。父亲喜欢收老收音机。',
    '让空间听起来可信。',
    '底噪、声场与同期录音。不把后加音效当作现场证据。',
    '先听环境底声，再核对声画同步。争议时比较两条音轨。',
    '原始分轨 > 收音日志 > 转码样片',
    '素材缺失时用留白，拟音必须明确标记。',
    '向电台校友借鉴收音习惯，听家人回忆旧物声音，与阿宁对齐剪辑点。',
    '2020-09-13',
    '一次降噪把摆钟的滴答一起消掉了。',
    '街巷采声',
    '保留十秒环境底声后，切镜听起来更连贯。',
  ],
]
const extras = {
  7: [
    ['上学时', '家庭', '家里修电扇跑错门店，后来先查维修渠道。'],
    ['入职后', '工作', '陈姐问“更快找到入口”的证据。小林把结论改成“入口移到首页”。'],
    ['上次观赛', '朋友', '听小齐提醒后调低音量，大家按她的建议挪近座位。'],
    ['搬家后', '社区', '邻居说退租时补过墙洞。她决定先确认自己的合同。'],
    ['上周', '反例', '小幅插画成本低、容易转送，当场买下，没比价。'],
  ],
  1: [['2025-05-02', '工作', '岚姐提示不同机位的时间关系需要先核对。']],
}
let owner = 7,
  tab = 0
const pages = ['人物画像', 'SOL', '记忆库', '项目与调研', '工具与关系']
function escapeText(value) {
  const node = document.createElement('span')
  node.textContent = String(value)
  return node.innerHTML
}
function saved(id) {
  try {
    return JSON.parse(localStorage.getItem('persona.events.' + identities[id][0]) || '[]').filter(
      (e) => typeof e.text === 'string' && typeof e.title === 'string' && typeof e.date === 'string',
    )
  } catch {
    return []
  }
}
function historyFor(id) {
  const p = identities[id]
  const list = [{ title: p[12], date: '本项目前', text: p[13], kind: '过往项目' }]
  replay.forEach((r, i) => {
    const n = players[i].indexOf(id)
    if (n >= 0)
      list.push({ title: '修表店短片', kind: t[i], date: '2026-06-' + (20 + i), text: r[n], scene: i })
  })
  surveyActors.forEach((ids, i) => {
    const a = ids.indexOf(id),
      q = questions[i]
    if (a >= 0)
      list.push({
        title: '短片试映问卷',
        kind: '独立作答',
        date: '2026-06-24',
        text: q.q + '　' + q.options[a] + '。' + q.quotes[a],
        scene: 4,
        q: i,
      })
  })
  const response = opinions.find((item) => item[0] === id)
  if (response)
    list.push({
      title: '修表店 · 统一素材',
      kind: '独立观点',
      date: '2026-06-24',
      text: response[2],
      scene: 4,
      q: 3,
    })
  return [...saved(id), ...list.reverse()]
}
function memoriesFor(id) {
  const p = identities[id]
  return [
    ...historyFor(id),
    ...[...(extras[id] || []), [p[10], '成长', p[11]]].map(([date, kind, text]) => ({
      date,
      kind,
      text,
      title: '个人经历',
    })),
  ]
}
function fact(label, val) {
  return '<section class="fact"><h3>' + label + '</h3><p>' + escapeText(val) + '</p></section>'
}
// Local SOL revisions are independent of the scripted replay.
const samples = [
  ['原始采访', '师傅说“等一下”，没有说明在等什么。'],
  ['现场同期声', '停手时能听见工具碰到桌面，钟声仍在。'],
  ['连续镜头', '原片里师傅先低头，再放下工具，下一镜来自另一机位。'],
  ['现场样片', '台灯反光挡住了秒针，首镜无法判断走时。'],
  ['完整片段', '看完全片，有人记得停手，却复述不出原因。'],
  ['亲历', '店主家属说，收工前师傅也常停下来清点零件。'],
  ['厂商资料', '说明书提示，不同机芯的停秒条件可能不同。'],
  ['实物试摆', '在客厅模拟观影距离，第一遍看不到表盘细节。'],
  ['原始分轨', '单听录音，停手前后都有滴答声。'],
]
function versions(id) {
  const p = identities[id]
  let local = []
  try {
    local = JSON.parse(localStorage.getItem('persona.sol.' + p[0]) || '[]').filter((v) =>
      [v.rule, v.rank, v.exception, v.basis].every((s) => typeof s === 'string'),
    )
  } catch {}
  return [{ rule: p[6], rank: p[7], exception: p[8], basis: p[11] }, ...local]
}
function ordering(v) {
  const order = v.rank.split('>').map((s) => s.trim())
  const score = ([source]) => (order.includes(source) ? order.indexOf(source) : 99)
  return samples.slice().sort((a, b) => score(a) - score(b))
}
function solView(id) {
  const all = versions(id),
    v = all.at(-1)
  return (
    '<div class="row between"><h3>判断准则　v' +
    all.length +
    '</h3><button class="editRule" data-rule>修订 SOL</button></div>' +
    fact('判断与表达', v.rule) +
    fact('信息筛选顺序', v.rank) +
    fact('例外与改口条件', v.exception) +
    fact('依据', v.basis) +
    fact('长期目标', identities[id][4]) +
    '<details><summary>历史版本（' +
    (all.length - 1) +
    '）</summary>' +
    all
      .slice(0, -1)
      .map((r, i) => fact('v' + (i + 1), [r.rule, r.rank, r.exception, r.basis].join('\n')))
      .join('') +
    '</details>'
  )
}
function revise(id, n) {
  const all = versions(id),
    v = all.at(-1),
    basis = memoriesFor(id)[n]
  const root = dossier.querySelector('.bioScroll')
  root.innerHTML =
    '<form id="carry"><h3>修订 SOL　v' +
    all.length +
    ' → v' +
    (all.length + 1) +
    '</h3><label>判断与表达<textarea name="rule" maxlength="400" required></textarea></label><label>优先查阅<select name="first">' +
    samples.map(([source]) => '<option>' + source + '</option>').join('') +
    '</select></label><label>例外与改口条件<textarea name="exception" maxlength="400" required></textarea></label><label>经历依据与本次修订理由<textarea name="basis" maxlength="1200" required></textarea></label><small>新版本只影响此浏览器的资料排序和后续引用。历史回放保留原稿。</small><button class="action">确认新版本</button><p role="alert"></p></form>'
  root.scrollTop = 0
  const form = $('carry')
  form.elements.rule.value = v.rule
  form.elements.first.value = ordering(v)[0][0]
  form.elements.exception.value = v.exception
  form.elements.basis.value = basis ? basis.title + ' · ' + basis.text : ''
  form.onsubmit = (e) => {
    e.preventDefault()
    const { first, ...record } = Object.fromEntries(new FormData(form))
    if (Object.values(record).some((x) => !x.trim())) {
      form.querySelector('[role]').textContent = '请填写完整。'
      return
    }
    record.rank = [
      first,
      ...v.rank
        .split('>')
        .map((x) => x.trim())
        .filter((s) => s !== first),
    ].join(' > ')
    try {
      localStorage.setItem('persona.sol.' + identities[id][0], JSON.stringify([...all.slice(1), record]))
      profile(id, 1)
    } catch {
      form.querySelector('[role]').textContent = '无法保存，请检查存储空间。'
    }
  }
}
function sources(id) {
  const v = versions(id).at(-1)
  return (
    fact('可请教的人与议题', identities[id][9]) +
    fact('搜索与浏览 · 修表店试映', v.rank) +
    '<small>同一批模拟资料，按个人偏好排序。优先阅读不代表事实更可信。</small>' +
    ordering(v)
      .map(
        ([source, text], n) =>
          '<details ' +
          (n ? '' : 'open') +
          '><summary>' +
          (n + 1) +
          '　' +
          source +
          '</summary><p>' +
          text +
          '</p></details>',
      )
      .join('') +
    fact('筛选与核实', v.exception) +
    fact('可见范围', '只带入本人的经历与获准引用的内容。此处不执行外部请求。')
  )
}

function journal(id, items) {
  return items
    .map(
      (e, n) =>
        '<article class="event"><small>' +
        escapeText(e.date) +
        '　' +
        escapeText(e.kind) +
        '</small><h3>' +
        escapeText(e.title) +
        '</h3><p>' +
        escapeText(e.text) +
        '</p>' +
        (e.basis ? '<small>引用经历　' + escapeText(e.basis) + '</small>' : '') +
        '<div class="row">' +
        (Number.isInteger(e.scene) && [0, 1, 2, 3, 4].includes(e.scene) && Number.isInteger(e.q ?? 0)
          ? '<button data-origin="' +
            e.scene +
            '" data-q="' +
            (e.q ?? 0) +
            '">发言上下文</button><button data-revisit="' +
            e.scene +
            '" data-question="' +
            (e.q ?? 0) +
            '">回看场景</button>'
          : '') +
        '<button data-rule="' +
        n +
        '">作为 SOL 依据</button><button data-continue="' +
        n +
        '">带入下一轮</button></div></article>',
    )
    .join('')
}
function profile(id, section = 0) {
  owner = id
  tab = section
  const p = identities[id],
    items = memoriesFor(id)
  const info = [
    fact('我的日常', p[3]) +
      fact('长期目标和取舍', p[4]) +
      fact('职责、能力与边界', p[5]) +
      fact('学校、家庭与社会圈层', p[9]) +
      fact('来源与用途', '虚构设定和脚本演练。仅用于体验，不代表本人或真实消费者。'),
    solView(id),
    '<div class="row between"><h3>个人记忆　' +
      items.length +
      '</h3><small>本人视角 · 模拟记录</small></div>' +
      journal(id, items),
    '<h3>参与记录</h3>' + journal(id, historyFor(id)),
    sources(id),
  ]
  const sheet = $('dossier')
  sheet.innerHTML =
    '<div class="roster"><h3>虚拟人</h3>' +
    identities
      .map(
        (r, i) =>
          '<button data-owner="' +
          i +
          '" aria-pressed="' +
          (i === id) +
          '">' +
          avatar(i, 33) +
          names[i] +
          '</button>',
      )
      .join('') +
    '</div><div class="bioMain"><div class="row">' +
    avatar(id, 64) +
    '<div><h2>' +
    names[id] +
    '　<small>' +
    p[2] +
    '</small></h2><small>' +
    p[1] +
    '　 /　' +
    p[0] +
    '</small></div><button class="closeProfile" aria-label="关闭人物档案" data-close>×</button></div><nav>' +
    pages
      .map(
        (label, n) =>
          '<button data-section="' + n + '" aria-pressed="' + (tab === n) + '">' + label + '</button>',
      )
      .join('') +
    '<button data-mine>个人发言</button></nav><div class="bioScroll">' +
    info[tab] +
    '</div><button class="action" data-section="2">从记忆库继续项目</button></div>'
  if (!sheet.open) sheet.showModal()
  freeze()
}

const dossier = document.getElementById('dossier')
dossier.addEventListener('close', () => freeze())
dossier.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if ('mine' in d) discussRecords(null, null, 0, owner)
  if ('owner' in d) profile(+d.owner, tab)
  if ('section' in d) profile(owner, +d.section)
  if ('close' in d) dossier.close()
  if ('origin' in d) {
    const actors =
      +d.origin === 4
        ? +d.q === 3
          ? opinions.map((o) => o[0])
          : surveyActors[+d.q]
        : players[+d.origin]
    if (actors?.includes(owner)) discussRecords(+d.origin, actors.indexOf(owner), +d.q)
  }
  if ('revisit' in d) {
    const dest = +d.revisit
    dossier.close()
    if (dest === 4) {
      reportMode = +d.question === 3 ? 'opinion' : 'single'
      question = +d.question === 3 ? 0 : +d.question
    }
    if (page !== dest) location.hash = dest + 1
    else update()
  }
  if ('rule' in d) revise(owner, d.rule === '' ? -1 : +d.rule)
  if ('continue' in d) {
    const prev = memoriesFor(owner)[+d.continue],
      p = identities[owner]
    const box = dossier.querySelector('.bioScroll')
    box.innerHTML =
      '<form id="carry">' +
      fact('带入的经历', prev.text) +
      fact('本人的判断准则', versions(owner).at(-1).rule) +
      '<label>后续项目<input name="title" required maxlength="60" /></label><label>参与方式<select name="kind">' +
      t.map((a) => '<option>' + a + '</option>').join('') +
      '</select></label><label>本人在这一轮的回答或行动<textarea name="text" required rows="3" maxlength="900" placeholder="仅填写虚构内容"></textarea></label><small>只存在此浏览器。不会自动修改 SOL 或调用模型。</small><button class="action">保存到 ' +
      names[owner] +
      ' 的记忆</button><p role="alert"></p></form>'
    box.scrollTop = 0
    const form = $('carry')
    form.elements.title.value = prev.title
    form.elements.kind.value = t[page]
    form.onsubmit = (ev) => {
      ev.preventDefault()
      const entry = Object.fromEntries(new FormData(form))
      if (!entry.title.trim() || !entry.text.trim()) {
        form.querySelector('p[role]').textContent = '请填写项目和内容。'
        return
      }
      try {
        const record = {
          ...entry,
          basis: prev.title + ' · ' + prev.text,
          date: new Date().toLocaleDateString('zh-CN'),
        }
        localStorage.setItem('persona.events.' + p[0], JSON.stringify([record, ...saved(owner)]))
        profile(owner, 2)
      } catch {
        form.querySelector('p[role]').textContent = '无法保存，请检查浏览器存储空间。'
      }
    }
  }
})

// Scripted replays. One record per named participant and action, not per animation frame.
const players = [
  [7, 4, 2, 0],
  [2, 7, 1, 4],
  [1, 7, 0, 8, 4, 3, 6, 2],
  [0, 1, 2],
]
const surveyActors = [
  [7, 6, 4],
  [2, 4, 7],
  [1, 3, 8],
]
const replay = [
  [
    '我会想接着看。别急着切走，让这个表情多留半秒。',
    '我先看到他停手，还不知道他在修什么。',
    '多给一秒表盘特写，观众才有时间确认秒针没动。',
    '还没有现场记录能证明。先用空镜过渡，避免误导。',
  ],
  [
    '先给表盘，观众才能知道师傅面对的是什么问题。',
    '我反而想先看他的手停下来。表坏了很普通，人为什么停下来更吸引我。',
    '听完小林的反馈我改主意了。保留停顿，下一镜再交代表盘。',
    '我还想看两个版本放在一起的效果，暂不表态。',
  ],
  [
    '把停顿留给观众，别用字幕解释师傅当时在想什么。',
    '我会想看清他手里的东西。',
    '留住问题，别把他剪成在责怪徒弟。',
    '用店里的钟声做对照。停声只当剪辑手法，别让人以为修表时真的断了声。',
    '我更想听到店里原本的声音。',
    '让第二镜的齿轮成为视线落点，把空间留到最后才揭开。',
    '放大机芯可以，但别把它当成故障诊断。',
    '先把零件和表盘的先后关系理清。',
  ],
  [
    '第一镜已经定了。别把两个独立动作剪成因果，第二镜怎么接？',
    '让停顿多留半秒。下一镜给表盘，最后回到修表店的环境。',
    '保留停手的第一镜，立即切到秒针特写，再展示机芯。',
  ],
]
// These are fictional annotations for the replay, never live provider activity.
const topics = [
  '开头 8 秒，观众看懂了吗？',
  '第一镜要保留师傅停手的画面吗？',
  '怎样让观众多停留几秒？',
  '同一份分镜，两种剪法',
]
const annotations = [
  [
    [
      '09:12',
      '第一遍就注意到停手，想知道原因。先多留半秒试映，暂不把个人好奇心当成所有观众的反应。',
      ['记忆检索', '上次试摆 · 观看距离', '客厅距离下，第一遍看不清表盘。'],
      ['联网搜索', '纪录短片 开场 停顿 观众注意力', '通用建议没有这段样片的观看数据，只作为对照。'],
      ['素材浏览', '初剪版 V1 · 00:02', '人物的手已停住，表情还在变化。采纳这条观察。'],
    ],
    ['09:13', '只看到了动作，尚未看清物件，先报告自己看懂的部分。'],
    [
      '09:15',
      '静帧和停走的秒针容易混淆。延长连续画面，观众才有机会比较。',
      ['素材检索', '表盘 连续镜头 秒针', '找到镜头 02，可以保留完整一秒。'],
    ],
    [
      '09:17',
      '停手和徒弟拿工具来自不同机位，顺序未经确认，避免暗示两人发生冲突。',
      ['项目检索', '场记 停手 徒弟 时间码', '两个机位未对时，无法证明先后关系。'],
    ],
  ],
  [
    [
      '10:08',
      '先交代可核实的故障，降低理解成本。是否有助于留住观众还需要试映。',
      ['素材检索', '秒针 停走 近景', '表盘特写能看出秒针未动。'],
    ],
    [
      '10:12',
      '对我来说，修表是预料之中的事。停手打断了这个预期，值得等一个解释。',
      ['素材浏览', '开头 00:00–00:03', '只看到停顿，无法判断师傅的动机。'],
    ],
    [
      '10:15',
      '小林想知道为什么停手，小周担心观众看不懂故障。保留第一个动作，把表盘放到第二镜，两种诉求都能照顾到。',
      ['记忆检索', '影像社 试映 停顿', '上次试映有人记住了停顿，却没看懂原因。'],
      ['素材浏览', '镜头 01 → 镜头 02', '表盘特写可以接在停手后，不必在两者之间二选一。'],
    ],
    ['10:18', '两种剪法都说得通。没有看到完整对照前，先不选边。'],
  ],
  [
    [
      '10:30',
      '把疑问留给观众，可以避免旁白替人物作解释。',
      ['音轨浏览', '同期声 · 00:01–00:04', '停手时有轻微的工具碰桌声，可保留。'],
    ],
    ['10:31', '最想看清拿在手里的物件，特写比字幕更直接。'],
    [
      '10:32',
      '剪辑会暗示人物关系，不能用相邻画面替代因果证据。',
      ['项目检索', '采访 师傅 徒弟', '采访没有提到责怪徒弟。'],
    ],
    [
      '10:33',
      '用声音反差表现时间感，必须让观众知道这是创作处理。',
      ['音轨浏览', '原始分轨 滴答声', '原声并未停止，需要把静音标成设计效果。'],
    ],
    ['10:34', '店内环境声能让我辨认场景。希望保留一些原声作为参照。'],
    [
      '10:35',
      '让视线引导镜头移动，可以先呈现细节再交代空间。',
      ['素材检索', '师傅视线 齿轮 过肩', '过肩镜头的视线方向与齿轮一致。'],
    ],
    [
      '10:36',
      '近景能展示结构，但单帧不能诊断故障。',
      ['联网搜索', '机械表 停秒 机芯 型号差异', '不同型号机制不同，片中型号未知，未引用故障结论。'],
    ],
    [
      '10:37',
      '零件画面缺少步骤说明。先核对时间，再决定镜头顺序。',
      ['项目检索', '镜头清单 表盘 机芯', '素材编号不等于拍摄时序。'],
    ],
  ],
  [
    [
      '10:47',
      '首镜已定，下一镜要补信息，又不能虚构因果。请剪辑各做一版。',
      ['项目检索', '交付约束 时长 首镜', '仅用现有素材，8 秒以内。'],
    ],
    [
      '10:51',
      '人物表情需要一点时间，最后返回店铺全景，让观众看懂空间。',
      ['记忆检索', '人物访谈 剪辑 留白', '过早切走曾丢失人物的犹豫。'],
      ['素材浏览', 'A 版 · 0–4 / 4–6 / 6–8 秒', '按停手、表盘、店内全景排列。'],
    ],
    [
      '10:52',
      '开头已经留下悬念，第二镜优先交代问题，再呈现结构。',
      ['项目检索', '镜头清单 秒针 机芯', 'B 版可在第 2 秒切表盘，第 5 秒切机芯。'],
    ],
  ],
]
const answerReasons = [
  [
    '停手这个动作最突兀，想先弄清它发生的原因。',
    '需要看到表盘，才能判断维修针对什么现象。',
    '表看起来很旧，物主和它的关系比故障更吸引我。',
  ],
  [
    '只确认看到了停走，不能据此推断原因。',
    '认出了工具和维修场景，没有足够信息判断故障。',
    '人物动作吸引了注意力，第一遍错过了表盘细节。',
  ],
  [
    '老物件让我想到家人的收藏，愿意分享给他。',
    '想请懂行的同学评价，分享不代表认同故障判断。',
    '被开头吸引不足以决定转发，还要看完整故事。',
  ],
]
function discussRecords(scene, idx, q = 0, person) {
  const items = []
  function add(s, n, id, quote, topic, annotation, k = 0) {
    const [time, why, ...tools] = annotation
    items.push({
      scene: s,
      n,
      q: k,
      person: id,
      face: id,
      name: names[id],
      role: identities[id][2],
      label: t[s],
      time: '06/' + (20 + s) + '　' + time,
      text: quote,
      topic,
      why,
      rule: identities[id][6],
      version: 'v1',
      independent: s === 4,
      tools: tools.map(([kind, query, result]) => ({ kind, query, result })),
    })
  }
  players.forEach((ids, s) =>
    ids.forEach((id, n) => add(s, n, id, replay[s][n], topics[s], annotations[s][n])),
  )
  surveyActors.forEach((ids, k) =>
    ids.forEach((id, n) =>
      add(
        4,
        n,
        id,
        questions[k].quotes[n],
        questions[k].q + ' · ' + questions[k].options[n],
        ['11:0' + (3 * k + n), answerReasons[k][n]],
        k,
      ),
    ),
  )
  opinions.forEach(([id, theme, text, reason], i) =>
    add(4, i, id, text, '修表店 · 共同分镜与配文 / ' + themes[theme], ['12:0' + i, reason], 3),
  )
  const index =
    scene == null ? undefined : items.findIndex((r) => r.scene === scene && r.n === idx && r.q === q)
  window.openRecords(items, {
    index,
    person,
    personName: names[person],
    demo: true,
    closed: freeze,
    locate(r) {
      if (dossier.open) dossier.close()
      page = r.scene
      if (page === 4) reportMode = r.q === 3 ? 'opinion' : 'single'
      question = r.q === 3 ? 0 : r.q
      history.replaceState(null, '', '#' + (page + 1))
      paused = true
      startTurn(r.n, true)
    },
  })
  freeze()
}

const focus = [
  [0, 0, 1, 2],
  [1, 0, 0, 2],
  [0, 0, 0, 1, 1, 2, 2, 2],
  [0, 0, 1],
]
const intentions = [
  '核对镜头前后的证据',
  '回想人物的动作与声音',
  '检查事件的先后顺序',
  '比较视角和光线',
  '回想第一次观看的感受',
  '核对生活细节',
  '回想手表的机械结构',
  '从实际使用情境出发',
  '辨别环境声与剪辑点',
]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let paused = reduced.matches,
  turn = 0,
  speaking = false,
  tick
function cast() {
  if (isOpinion()) return opinions.map((v) => v[0])
  return page === 4 ? surveyActors[question] : players[page]
}
function nowActor() {
  return cast()[turn] ?? cast()[0]
}
function dialogue() {
  if (isOpinion()) return opinions[turn][2]
  return page === 4 ? questions[question].quotes[turn] : replay[page][turn]
}
function freeze() {
  const stop = paused || document.hidden || detail.open || dossier.open || !!$('recordBook')
  clearTimeout(tick)
  board.classList.toggle('frozen', stop)
  const control = $('run')
  if (!control) return
  control.innerHTML = icon(paused ? 'play' : 'pause')
  control.setAttribute('aria-label', paused ? '继续演示' : '暂停演示')
  if (!stop)
    tick = setTimeout(
      () => {
        if (speaking) startTurn(turn + 1)
        else {
          speaking = true
          pulse()
        }
      },
      speaking
        ? Math.max(3400, dialogue().length * 155)
        : [1750, 1550, 2200, 1700, 1320, 1640, 1970, 1450, 1880][nowActor()],
    )
}
function startTurn(n, instant = false) {
  turn = (n + cast().length) % cast().length
  speaking = instant || reduced.matches
  const at = page === 4 ? turn : focus[page][turn]
  if (page === 0) shot = at
  if (page === 2) idea = at
  if (page === 3) call = at
  if (page === 4) group = at
  render()
}
function chooseTarget(i) {
  const next = page === 4 ? i : focus[page].indexOf(i)
  startTurn(next, true)
}
function transport() {
  return (
    '<section class="transport"><button id="speaker" data-person="' +
    nowActor() +
    '"></button><button id="transcript" data-context></button><button data-context class="traceLink">发言上下文 ↗</button><div class="row playback"><span class="num muted">' +
    (turn + 1) +
    ' / ' +
    cast().length +
    '</span><button data-back aria-label="上一位">' +
    icon('chevron-left') +
    '</button><button id="run" data-run></button><button data-forward aria-label="下一位">' +
    icon('chevron-right') +
    '</button></div></section>'
  )
}
function pulse() {
  const id = nowActor(),
    idx = page === 4 ? turn : focus[page][turn]
  const tint =
    c[
      [
        [0, 3, 2, 1],
        [1, 0, 0, 2],
        [0, 0, 0, 2, 2, 1, 1, 1],
        [2, 0, 1],
        isOpinion() ? opinions.map((v) => v[1]) : [0, 1, 2],
      ][page][turn]
    ]
  board.style.setProperty('--signal', tint)
  board.style.setProperty('--cadence', [0.52, 0.68, 0.42, 0.47, 0.6, 0.59, 0.72, 0.55, 0.38][id] + 's')
  board.dataset.scene = page
  board.dataset.phase = speaking ? 'speak' : 'think'
  board.dataset.target = idx
  const state = speaking ? (page === 4 ? '作答中' : '发言中') : '思考中'
  const bars = '<span class="sound" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'
  $('speaker').innerHTML =
    avatar(id, 41) + '<b>' + names[id] + '</b>' + bars + '<span>' + state + '</span>'
  $('transcript').textContent = speaking ? dialogue() : intentions[id] + '…'
  board.querySelectorAll('[data-face]').forEach((el) => {
    if (+el.dataset.face !== id || el.closest('#speaker')) return
    el.classList.add('lit')
    const primary = el.closest('.person,.actor,.voice,.idea')
    if (primary) {
      let mark = primary.querySelector('.signal')
      if (!mark) {
        mark = document.createElement('span')
        mark.className = 'signal'
        primary.append(mark)
      }
      mark.innerHTML = bars + state
    }
  })
  const route = [
    [
      'M220 340 Q264 332 327 412',
      'M206 560 Q258 590 325 544',
      'M928 310 Q886 327 801 414',
      'M950 560 Q890 568 806 508',
    ],
    [
      'M892 334 Q788 306 673 405',
      'M221 432 Q330 372 428 446',
      'M335 643 Q376 596 465 565',
      'M835 614 Q746 660 646 580',
    ],
    [
      'M285 490 C390 464 492 314 603 305',
      'M285 492 C490 482 636 506 747 506',
      'M285 492 C370 577 442 694 553 699',
    ],
    [
      'M246 450 C369 449 402 330 515 332 M246 450 C380 449 424 624 515 626',
      'M625 332 Q727 309 779 332',
      'M625 626 Q728 650 778 626',
    ],
  ]
  let path = page === 4 ? '' : route[page][page === 2 ? idx : turn]
  $('movement').innerHTML = path ? '<path d="' + path + '"/>' : ''
  freeze()
}
document.addEventListener('visibilitychange', freeze)
detail.addEventListener('close', freeze)
reduced.addEventListener('change', () => {
  paused = reduced.matches
  freeze()
})

function render() {
  seed = 22984 + page
  light = document.documentElement.dataset.theme === 'light'
  c = light ? ['#067c78', '#ba4a16', '#7548ba', '#185ba6', '#885a07'] : night
  let title = [
    '开头 8 秒，观众看懂了吗？',
    '第一镜要保留师傅停手的画面吗？',
    '怎样让观众多停留几秒？',
    '同一份分镜，两种剪法',
    questions[question].q,
  ][page]
  let sub = [
    '只评开头 8 秒<i></i>找出让观众困惑或误解的镜头',
    '一人一票<i></i>全员提交后，支持票超过半数即通过',
    '提出三种开场<i></i>8 秒以内<i></i>只用现有素材<i></i>无旁白',
    '编导与剪辑协作<i></i>保留首镜<i></i>交付两版 8 秒开场',
    '短片试映问卷<i></i>虚拟人独立作答<i></i>单选题<i></i>已完成',
  ][page]
  if (page === 4 && reportMode !== 'single') {
    title = isOpinion() ? '看完这段开场，你最想保留或改变什么？' : '修表店试映 · 问卷综合结果'
    sub = isOpinion()
      ? '同一段视频和文字<i></i>6 人独立作答<i></i>按主要诉求归类'
      : '邀请 260 人<i></i>240 份有效答卷<i></i>3 道单选题<i></i>模拟数据'
  }
  let logo =
    '<svg width="39" height="39" viewBox="-22 -22 44 44"><g fill="none" stroke-width="1.6"><ellipse rx="20" ry="8" stroke="#9df8e9" transform="rotate(-35)"/><ellipse rx="20" ry="8" stroke="#a1baff" transform="rotate(35)"/></g><path d="M0-9 Q1-1 9 0Q1 1 0 9Q-1 1-9 0Q-1-1 0-9" fill="white"/><circle cx="14" cy="-13" r="2.5" fill="#c8fff4"/></svg>'
  board.innerHTML =
    '<svg id="movement" aria-hidden="true" viewBox="0 0 1600 960"></svg><canvas id="sky" width="2400" height="1440"></canvas><header><a class="brand" href="../#works" title="返回 Happy OS 作品集" aria-label="返回 Happy OS 作品集"><div class="logo">' +
    logo +
    ' Persona<span>OS</span></div></a><nav class="sceneNav" aria-label="切换场景">' +
    t
      .map(
        (label, i) =>
          '<a href="#' +
          (i + 1) +
          '" ' +
          (i === page ? 'aria-current="page"' : '') +
          '>' +
          label +
          '</a>',
      )
      .join('') +
    '</nav><div class="row preview"><button class="libraryLog" data-records>' +
    icon('messages-square') +
    '讨论记录</button><a href="./intake/">25 问建档</a><button class="library" data-library>' +
    icon('users') +
    '人物与记忆</button><button class="toLight" data-toggle-theme aria-label="明亮主题">' +
    icon('sun') +
    '</button><button class="toDark" data-toggle-theme aria-label="暗夜主题">' +
    icon('moon') +
    '</button></div></header><div class="zone"><h1>' +
    title +
    '</h1><p>' +
    sub +
    '</p></div>' +
    [review, vote, brainstorm, work, survey][page]() +
    transport() +
    stats()
  const video = board.querySelector('video')
  if (video)
    video.onplay = () => {
      paused = true
      freeze()
    }
  sky()
  pulse()
}
function update() {
  clearTimeout(tick)
  page = Math.max(0, Math.min(t.length - 1, (parseInt(location.hash.slice(1)) || 1) - 1))
  startTurn(0)
}

board.addEventListener('click', (e) => {
  const face = e.target.closest('[data-face]')
  if (face) {
    profile(+face.dataset.face)
    return
  }
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if ('records' in d) discussRecords()
  if ('context' in d) discussRecords(page, turn, isOpinion() ? 3 : page === 4 ? question : 0)
  if ('comment' in d) discussRecords(page, players[page].indexOf(+d.comment))
  if ('library' in d) profile(owner, 0)
  if ('back' in d) startTurn(turn - 1, paused)
  if ('forward' in d) startTurn(turn + 1, paused)
  if ('run' in d || 'play' in d) {
    paused = !paused
    freeze()
    if ($('play')) $('play').innerHTML = icon(paused ? 'play' : 'pause')
  }
  if ('inspect' in d) inspect()

  if ('person' in d) profile(+d.person)
  if ('pick' in d) chooseTarget(+d.pick)
  if ('time' in d) chooseTarget(Math.max(0, Math.min(2, Math.round(e.offsetX / 251) - 1)))
  if ('metric' in d)
    metricInfo(+d.metric, b.querySelector('small').textContent, b.querySelector('.val').textContent)
  if ('q' in d) {
    reportMode = 'single'
    question = +d.q
    startTurn(0, paused)
  }
  if ('mode' in d) {
    reportMode = d.mode
    question = 0
    startTurn(0, true)
  }
  if ('opinion' in d) discussRecords(4, +d.opinion, 3)
  if ('group' in d) {
    startTurn(+d.group, true)
  }
})
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
})
onhashchange = update
onkeydown = (e) => {
  if (!detail.open && !dossier.open && !$('recordBook') && ['ArrowLeft', 'ArrowRight'].includes(e.key))
    toggle(e.key === 'ArrowLeft' ? -1 : 1)
}
update()
