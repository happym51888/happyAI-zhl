// Both clients pass a chronological snapshot. Filters must not change a turn's original context.
window.openRecords = function (items, options = {}) {
  const dialog = document.createElement('dialog')
  dialog.id = 'recordBook'
  dialog.setAttribute('aria-label', '讨论记录与发言上下文')
  const esc = (x) =>
    String(x ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const at = (sel) => dialog.querySelector(sel)
  const row = (a, b) => '<div class="rbLine">' + a + b + '</div>'
  const portrait = (r) =>
    '<span class="rbFace" aria-hidden="true" style="--pos:' +
    Number(r.face % 3) * 50 +
    '% ' +
    Math.floor(Number(r.face) / 3) * 50 +
    '%"></span>'
  const menu = (key, label, field) => {
    const entries = new Map(items.map((r) => [r[key], r[field]]))
    return (
      '<select aria-label="' +
      label +
      '" data-filter="' +
      key +
      '"><option value="">' +
      label +
      '</option>' +
      [...entries].map(([k, v]) => '<option value="' + esc(k) + '">' + esc(v) + '</option>').join('') +
      '</select>'
    )
  }
  dialog.innerHTML =
    '<div class="rbTop">' +
    row(
      '<h2>讨论记录</h2><small>' +
        (options.demo
          ? '模拟回放 · 仅收录有原文的记录，统计样本不逐条展开'
          : '个人工作区 · 公开发言与调研答卷，不含私聊') +
        '</small>',
      '<button class="rbClose" aria-label="关闭讨论记录" data-close>×</button>',
    ) +
    '<div class="rbFilters">' +
    menu('scene', '全部场景', 'label') +
    menu('person', '全部人物', 'name') +
    '<input type="search" aria-label="搜索发言和工具" placeholder="搜发言、判断依据、工具或关键词"><button data-reset>重置</button></div></div>' +
    '<div class="rbBody"><div class="rbRail"><div class="rbCount" role="status"></div><div class="rbFeed"></div></div><div class="rbDetail" tabindex="-1"></div></div>'
  document.body.append(dialog)
  const scene = at('[data-filter=scene]'),
    person = at('[data-filter=person]'),
    search = at('input'),
    feed = at('.rbFeed'),
    detail = at('.rbDetail')
  const index = items.map((r, i) => i)
  let current = options.index ?? 0
  if (options.person != null) {
    const key = String(options.person)
    if (!items.some((r) => String(r.person) === key))
      person.add(new Option(options.personName || '该人物', key))
    person.value = key
  }
  function snippet(label, i) {
    if (i == null) return ''
    const r = items[i]
    return (
      '<button class="rbNear" data-near="' +
      i +
      '"><small>' +
      label +
      '　' +
      esc(r.name) +
      '</small><span>' +
      esc(r.text) +
      '</span></button>'
    )
  }
  function inspect(i, show = false) {
    current = i
    const r = items[i]
    for (const b of feed.querySelectorAll('[data-record]'))
      b.setAttribute('aria-pressed', +b.dataset.record === i)
    if (!r) {
      detail.innerHTML = '<p>请选择一条记录。</p>'
      return
    }
    const thread = index.filter(
      (j) => items[j].scene === r.scene && !items[j].independent && !items[j].legacy,
    )
    const pos = thread.indexOf(i)
    const context =
      pos < 0 ? '' : snippet('上一条', thread[pos - 1]) + snippet('下一条', thread[pos + 1])
    detail.innerHTML =
      '<button class="rbBack" data-list>← 发言列表</button>' +
      row(
        '<strong>发言上下文</strong>',
        options.locate ? '<button data-locate>定位回放 ↗</button>' : '',
      ) +
      '<div class="rbAuthor">' +
      portrait(r) +
      '<div><b>' +
      esc(r.name) +
      '</b>　<small>' +
      esc(r.role) +
      '</small><br><small>' +
      esc(r.label) +
      '　·　' +
      esc(r.time) +
      '</small></div><button data-only>只看此人</button></div>' +
      '<div class="rbQuote"><small>' +
      esc(r.topic) +
      '</small><p>' +
      esc(r.text) +
      '</p></div>' +
      '<h3>判断摘要</h3><p>' +
      esc(r.why || '当时未记录判断依据。') +
      '</p>' +
      (r.rule
        ? '<div class="rbRule"><small>SOL ' +
          esc(r.version) +
          '　·　发言时的准则</small><p>' +
          esc(r.rule) +
          '</p></div>'
        : '') +
      '<h3>工具与搜索　<small>' +
      r.tools.length +
      ' 次' +
      (options.demo ? ' · 情境模拟' : '') +
      '</small></h3>' +
      (r.tools.length
        ? r.tools
            .map(
              (v, n) =>
                '<div class="rbTool"><span>' +
                (n + 1) +
                '</span><div><b>' +
                esc(v.kind) +
                '</b><p>' +
                esc(v.query) +
                '</p><small>' +
                esc(v.result) +
                '</small></div></div>',
            )
            .join('')
        : '<p class="rbMuted">' +
          (r.legacy
            ? '旧记录没有工具明细。'
            : options.demo
              ? '这次没有使用工具。'
              : '本条未附工具记录。') +
          '</p>') +
      '<h3>前后发言</h3>' +
      (context ||
        '<p class="rbMuted">' +
          (r.independent
            ? '独立作答，未向答题人展示其他人的回答。'
            : r.legacy
              ? '旧记录没有可靠的顺序信息。'
              : '这场讨论还没有其他发言。') +
          '</p>')
    detail.scrollTop = 0
    if (show) {
      dialog.classList.add('rbReading')
      detail.focus({ preventScroll: true })
    }
  }
  function render(preferred) {
    const q = search.value.trim().toLowerCase()
    const found = index.filter((i) => {
      const r = items[i]
      return (
        (!scene.value || String(r.scene) === scene.value) &&
        (!person.value || String(r.person) === person.value) &&
        (!q ||
          [
            r.name,
            r.text,
            r.topic,
            r.why,
            r.rule,
            ...r.tools.flatMap((v) => [v.kind, v.query, v.result]),
          ]
            .join(' ')
            .toLowerCase()
            .includes(q))
      )
    })
    at('.rbCount').textContent =
      found.length + ' 条记录　 ·　' + new Set(found.map((i) => items[i].person)).size + ' 位发言人'
    feed.innerHTML =
      found
        .map((i, k) => {
          const r = items[i]
          return (
            (k === 0 || items[found[k - 1]].scene !== r.scene
              ? '<div class="rbGroup">' + esc(r.label) + '</div>'
              : '') +
            '<button data-record="' +
            i +
            '">' +
            portrait(r) +
            '<div>' +
            row('<b>' + esc(r.name) + '</b>', '<small>' + esc(r.time) + '</small>') +
            '<p>' +
            esc(r.text) +
            '</p>' +
            (r.tools.length
              ? '<small class="rbTrace">' +
                esc([...new Set(r.tools.map((v) => v.kind))].join(' · ')) +
                '</small>'
              : '') +
            '</div></button>'
          )
        })
        .join('') ||
      '<div class="rbEmpty">' +
        (items.length ? '没有匹配记录，请调整筛选条件。' : '还没有公开发言或答卷。') +
        '</div>'
    dialog.classList.remove('rbReading')
    inspect(found.includes(preferred) ? preferred : found[0])
    feed.scrollTop = 0
    if (found.includes(preferred)) at('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' })
  }
  function reset(i) {
    person.value = scene.value = search.value = ''
    render(i)
  }
  dialog.addEventListener('input', () => render())
  dialog.addEventListener('click', (event) => {
    const d = event.target.closest('button')?.dataset
    if (!d) return
    if ('record' in d) inspect(+d.record, true)
    if ('reset' in d) reset()
    if ('near' in d) {
      reset(+d.near)
      inspect(+d.near, true)
    }
    if ('only' in d) {
      person.value = String(items[current].person)
      search.value = scene.value = ''
      render(current)
    }
    if ('list' in d) {
      dialog.classList.remove('rbReading')
      at('[aria-pressed=true]')?.focus()
    }
    if ('close' in d) dialog.close()
    if ('locate' in d) {
      dialog.close()
      options.locate(items[current])
    }
  })
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove()
      options.closed?.()
    },
    { once: true },
  )
  dialog.showModal()
  render(current)
  if (options.index != null && items[current]) inspect(current, true)
}
