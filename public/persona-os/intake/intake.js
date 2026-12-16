const app = document.querySelector('#app'),
  error = document.querySelector('#error')
const api = window.intakeAPI
const safe = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  )
const mark = '<div class="space" aria-hidden="true"><i></i><i></i><i></i><b>✦</b></div>'
let version,
  questions,
  answers,
  step,
  alias = '',
  consent = false,
  ai = false,
  busy = false
function display(html, wide = false) {
  document.body.classList.toggle('wide', wide)
  app.innerHTML = html
  error.textContent = ''
  window.scrollTo(0, 0)
}
async function start() {
  try {
    const data = api
      ? await api()
      : { version: 1, questions: await (await fetch('./questions.json')).json() }
    questions = data.questions
    version = data.version
    if (api && location.hash === '#manage') {
      await manage()
      return
    }
    answers = questions.map(() => '')
    step = -1
    alias = api ? '' : '体验者'
    consent = ai = false
    renderInterview()
  } catch (e) {
    error.textContent = e.message
  }
}
function renderInterview() {
  const count = answers.filter((v) => v.trim()).length
  if (step < 0) {
    display(
      '<div class="line"><small>个人访谈　 /　 25 问</small><small>v' +
        version +
        '</small></div>' +
        mark +
        '<h1>从一天的生活，<br>认识你做选择的方式。</h1><p>说说最近发生的一件事。可以跳题、返回修改，或提前结束。没有标准答案。</p><p class="tip">' +
        (api
          ? '个人工作区 · 提交后由管理员保管，保留至管理员删除。只用代号，避免填写隐私、亲友姓名和工作机密。AI 分析需单独授权。'
          : '公开体验 · 请虚构回答。回答只保留在当前页面，刷新后清空，不会发送给服务器或模型。') +
        '</p><label>你的代号<input maxlength="36" id="alias" placeholder="例如 星星 07"></label><button class="main" data-do="begin">开始访谈　→</button>',
    )
    app.querySelector('input').value = alias
  } else if (step === questions.length) {
    display(
      '<small>提交前核对　 /　 v' +
        version +
        '</small><h1>已回答 ' +
        count +
        ' 题</h1><p>点任意一题，可以返回修改。空白题按跳过处理。</p><section class="review">' +
        questions
          .map(
            (q, i) =>
              '<button data-id="' +
              i +
              '"><small>Q' +
              (i + 1) +
              '　' +
              safe(q.text) +
              '</small><br>' +
              safe(answers[i].trim() || '已跳过') +
              '</button>',
          )
          .join('') +
        '</section>' +
        (api
          ? '<label><input type="checkbox" id="consent" ' +
            (consent ? 'checked' : '') +
            '>同意按代号保存本次原始问答，供管理员查看与删除。</label><label><input type="checkbox" id="ai" ' +
            (ai ? 'checked' : '') +
            '>可选 · 同意管理员将已答题目和原文发送给 DeepSeek 生成待复核建议。</label>'
          : '<p>演示结束后可在当前页面回看。</p>') +
        '<button class="main" data-do="submit">' +
        (api ? '确认留档' : '完成体验') +
        '</button><button class="back" data-do="prev">返回</button>',
    )
  } else {
    const q = questions[step]
    display(
      '<div class="line"><button data-do="prev">← 返回</button><button data-do="finish">核对回答</button></div><progress max="25" value="' +
        (step + 1) +
        '"></progress><div class="line"><b class="accent">' +
        safe(q.group) +
        '</b><small>' +
        (step + 1) +
        ' / 25</small></div><h1>' +
        safe(q.text) +
        '</h1><p>还记得当时的情景吗？讲一个小细节就好。</p><textarea aria-label="你的回答" maxlength="900" rows="7" placeholder="我记得那一次…">' +
        safe(answers[step]) +
        '</textarea><small id="counter">' +
        answers[step].length +
        ' / 900</small><button class="main" data-do="next">' +
        (step === 24 ? '核对回答' : '下一题　→') +
        '</button><button class="back" data-do="skip">跳过此题</button>',
    )
  }
}
app.addEventListener('input', (e) => {
  const el = e.target
  if (el.id === 'alias') alias = el.value.trim()
  if (el.id === 'consent') consent = el.checked
  if (el.id === 'ai') ai = el.checked
  if (el.matches('textarea') && !document.body.classList.contains('wide')) {
    answers[step] = el.value
    document.querySelector('#counter').textContent = el.value.length + ' / 900'
  }
})
app.addEventListener('click', async (e) => {
  const b = e.target.closest('button')
  if (!b || busy || document.body.classList.contains('wide')) return
  const d = b.dataset
  if (d.id != null) step = Number(d.id)
  switch (d.do) {
    case 'begin':
      if (!alias) {
        error.textContent = '请先填写代号。'
        return
      }
      step = 0
      break
    case 'prev':
      step--
      break
    case 'skip':
      answers[step] = ''
      step++
      break
    case 'next':
      step++
      break
    case 'finish':
      step = 25
      break
    case 'restart':
      await start()
      return
    case 'submit':
      if (!answers.some((a) => a.trim())) {
        error.textContent = '至少回答一道题才可完成。'
        return
      }
      if (api && !consent) {
        error.textContent = '同意留档后才能提交。'
        return
      }
      busy = b.disabled = true
      try {
        if (api) await api({ action: 'submit', alias, version, answers, consent, ai })
        display(
          mark +
            '<h1>' +
            (api ? '已保存本次访谈' : '体验完成') +
            '</h1><p>' +
            safe(alias) +
            ' · 共回答 ' +
            answers.filter((v) => v.trim()).length +
            ' 题。' +
            (api ? '管理员可以在问答档案中回看。' : '回答没有上传。') +
            '</p><details><summary>回看我的回答</summary>' +
            answers
              .map((a, i) => (a.trim() ? '<p>' + safe(questions[i].text) + '</p>' + safe(a) : ''))
              .join('') +
            '</details><button class="main" data-do="restart">重新开始</button>',
        )
      } catch (e) {
        error.textContent = e.message
      } finally {
        busy = b.disabled = false
      }
      return
  }
  renderInterview()
})
start()
