const fields = [
  { id: 'environment', name: '환경', card: `${import.meta.env.BASE_URL}assets/card-1.png`, accent: '#4fb44f' },
  { id: 'science', name: '과학', card: `${import.meta.env.BASE_URL}assets/card-2.png`, accent: '#4aa4df' },
  { id: 'school', name: '학교', card: `${import.meta.env.BASE_URL}assets/card-3.png`, accent: '#d49a3a' },
]

const questions = {
  environment: [
    ['플라스틱을 사용하는 대신 가장 먼저 실천할 수 있는 것은?', ['일회용품 줄이기', '쓰레기 늘리기', '자주 교체하기', '버리는 습관'], 0],
    ['분리배출의 목적은 무엇인가?', ['쓰레기 숨기기', '재활용 자원 회수', '쓰레기 무게 늘리기', '매립장 확대'], 1],
    ['지구온난화의 원인으로 거론되는 기체는?', ['산소', '질소', '이산화탄소', '수소'], 2],
    ['전기를 아끼는 행동이 아닌 것은?', ['사용하지 않는 불 끄기', '대기전력 줄이기', '문을 열고 난방하기', '절전형 LED 사용'], 2],
    ['도시의 열을 높이는 가장 큰 원인은?', ['건물과 아스팔트', '푸른 나무', '공원', '연못'], 0],
    ['음식물 쓰레기를 줄이는 방법은?', ['필요한 만큼 구매', '많이 보관', '유통기한 무시', '한 번에 모두 버리기'], 0],
    ['빗물을 재사용할 수 있는 방법은?', ['빗물 저금통', '바다에 버리기', '하수구 막기', '난방수 사용'], 0],
    ['자원의 순환을 뜻하는 단어는?', ['분리배출', '난개발', '개발', '소비'], 0],
    ['햇빛을 이용해 전기를 만드는 기술은?', ['태양광 발전', '조력 발전', '풍력 발전', '지열 발전'], 0],
    ['가장 오래도록 재사용할 수 있는 물건은?', ['일회용컵', '휴대용 텀블러', '비닐봉지', '종이접시'], 1],
    ['대기오염을 줄이는 대표적인 방법은?', ['대중교통 이용', '불필요한 운전', '쓰레기 소각', '난방기 증설'], 0],
    ['생물 다양성을 보호하는 곳은?', ['보호구역', '쓰레기장', '공장 부지', '주차장'], 0],
    ['물을 아끼는 행동은?', ['양치할 때 컵 사용', '양치하며 수도 틀기', '세탁물 조금씩 여러 번', '샤워 오래 하기'], 0],
    ['친환경 이동수단은?', ['자전거', '경주용 자동차', '이륙용 헬리콥터', '개인 제트기'], 0],
    ['숲이 주는 대표적인 도움은?', ['산소 제공', '지구 빙하 증가', '강수량 완전 차단', '토양 파괴'], 0],
    ['쓰레기 감량의 올바른 순서는?', ['줄이기·재사용·재활용', '버리기·소각·매립', '재활용·소각·방치', '소비·방치·불태우기'], 0]
  ],
  science: [
    ['식물이 광합성을 하는 곳은?', ['뿌리', '잎', '꽃', '열매'], 1],
    ['물의 어는점은 섭씨 몇 도인가?', ['0도', '10도', '50도', '100도'], 0],
    ['태양계에서 가장 큰 행성은?', ['지구', '토성', '목성', '화성'], 2],
    ['전기가 흐르는 잘 알려진 물질은?', ['플라스틱', '구리', '나무', '유리'], 1],
    ['소리가 전달될 수 없는 곳은?', ['물속', '공기', '진공', '금속'], 2],
    ['인체의 산소 운반 세포는?', ['백혈구', '혈소판', '적혈구', '근육세포'], 2],
    ['날씨를 관측하는 기상 기구가 아닌 것은?', ['온도계', '비계', '자석', '풍향계'], 2],
    ['지구 자전의 가장 큰 결과는?', ['계절 변화', '낮과 밤', '달의 위상', '조석 현상'], 1],
    ['물에 뜨는 물체의 기본 원리는?', ['부력', '중력', '자기력', '마찰력'], 0],
    ['식물의 뿌리에서 흡수하는 것은?', ['물과 무기양분', '햇빛', '산소만', '꽃가루'], 0],
    ['빛을 세 갈래로 나누는 도구는?', ['프리즘', '자석', '저울', '온도계'], 0],
    ['마그마가 식어 만들어지는 암석은?', ['화성암', '퇴적암', '변성암', '빙하암'], 0],
    ['속도가 방향까지 포함된 양은?', ['속도', '시간', '질량', '부피'], 0],
    ['반사 법칙은 빛이 어떤 곳에서 적용되나?', ['거울 표면', '어두운 방 안', '진공 중의 별', '종이 심지'], 0],
    ['생물이 살아가는 환경은?', ['서식지', '광합성', '관찰법', '실험도구'], 0],
    ['전구에 전류를 흐르게 하는 회로는?', ['폐쇄 회로', '닫힌 책상', '고정 자석', '연결되지 않은 전선'], 0]
  ],
  school: [
    ['학교에서 친구를 배려하는 행동은?', ['괴롭히기', '도와주기', '무시하기', '몰래 카메라 사용'], 1],
    ['수업 중 발표를 할 때 올바른 자세는?', ['다른 친구 방해하기', '듣는 사람을 바라보기', '중간에 소리 지르기', '휴대전화 보기'], 1],
    ['학교 규칙을 지키는 이유는?', ['질서 유지', '규칙 없애기', '혼나기 위해', '친구 괴롭히기'], 0],
    ['진로 상담을 받을 수 있는 곳은?', ['진로상담실', '경비실', '식당', '체육창고'], 0],
    ['책을 공공장소에 오래 두면 안 되는 이유는?', ['다른 사람이 못 읽기 때문', '책이 튼튼해지기 때문', '공간이 넓어지기 때문', '무조건 예외 없음'], 0],
    ['청소년이 바른 생활 습관을 기르는 방법은?', ['규칙적인 수면', '늦은 밤 스마트폰', '아침 식사 거르기', '운동 피하기'], 0],
    ['협동 과제에서 중요한 역할은?', ['각자 책임 분담', '한 명이 전부 하기', '일부러 방해하기', '과제 버리기'], 0],
    ['학교 쓰레기통을 잘 사용하는 방법은?', ['분리배출 표시 확인', '모두 섞어 버리기', '바닥에 버리기', '다른 곳에 숨기기'], 0],
    ['학교 도서관에서 지켜야 할 행동은?', ['조용히 대화하기', '큰 소리로 뛰기', '책 찢기', '음식 흘리기'], 0],
    ['동아리 활동의 장점은?', ['공통 관심사 공유', '의무 숙제 증가', '학교 규칙 위반', '친구 고립'], 0],
    ['수업에서 모둠 역할을 나누는 목적은?', ['협력과 책임 분담', '한 사람에게만 부담', '시간 낭비', '규칙 무시'], 0],
    ['급식실에서 배려해야 할 대상은?', ['모든 사람', '나 혼자', '교실 안 친구만', '아무도 없음'], 0],
    ['분실물을 발견하면 어떻게 해야 하나?', ['담당 장소에 제출', '가져가기', '버리기', '숨기기'], 0],
    ['학교 행사에서 안전을 지키는 방법은?', ['질서 있게 이동', '밀치고 달리기', '운동장 난입', '혼자 행동'], 0],
    ['시간을 잘 관리하는 방법은?', ['할 일을 계획하기', '계획 없이 미루기', '모든 일을 한꺼번에', '준비 안 하기'], 0],
    ['친구와 의견이 다르면?', ['서로의 의견을 존중', '무시하고 떠들기', '고함치기', '싸움 걸기'], 0]
  ],
}

let teamCount = 6
let round = 1
let currentTeamIndex = 0
let selectionsInTeam = 0
const used = new Set()
const scores = Array(teamCount).fill(0)
const skillsUsed = new Set()
const teamSkills = Array(teamCount).fill('선택 안함')
const skillTargets = Array(teamCount).fill('')
let skillDecided = false
let lastResult = null
let activeQuestionKey = null
let judgeTeamIndex = 0
let teacherPanelOpen = false
let undoHistory = []

function teamOrder() {
  if (round % 2 === 1) return Array.from({ length: teamCount }, (_, i) => i)
  return Array.from({ length: teamCount }, (_, i) => teamCount - 1 - i)
}

function currentTeam() {
  const order = teamOrder()
  return order[Math.min(currentTeamIndex, order.length - 1)]
}

function setTeamCount(count) {
  teamCount = count
  for (let index = 0; index < teamCount; index += 1) {
    scores[index] = scoreArchive[index] ?? 0
    teamSkills[index] = skillArchive[index] ?? '선택 안함'
    skillTargets[index] = targetArchive[index] ?? ''
  }
  judgeTeamIndex = Math.min(judgeTeamIndex, count - 1)
  teacherPanelOpen = true
  renderSelection()
}

function showTeamSetup() {
  app.innerHTML = `
    <main class="setup-screen">
      <section class="setup-card">
        <p>모둠 대항 퀴즈</p>
        <h1>모둠 수를 선택하세요</h1>
        <div class="team-options">
          ${Array.from({ length: 6 }, (_, index) => `<button data-count="${index + 1}">${index + 1}모둠</button>`).join('')}
        </div>
      </section>
    </main>
  `
  document.querySelectorAll('[data-count]').forEach((button) => {
    button.addEventListener('click', () => {
      teamCount = Number(button.dataset.count)
      renderSelection()
    })
  })
}

function renderSelection() {
  const order = teamOrder()
  const team = currentTeam()
  app.innerHTML = `
    <main class="selection-only">
      <section class="selection-board-art" aria-label="퀴즈선택창">
        ${fields.map((field) => `
          <div class="field-number-list field-${field.id}-numbers">
            ${Array.from({ length: 16 }, (_, i) => i + 1).map((number) => {
              const key = `${field.id}-${number}`
              return `<button class="plain-number ${used.has(key) ? 'used' : ''}" data-key="${key}" ${used.has(key) ? 'disabled' : ''}>${number}</button>`
            }).join('')}
          </div>
        `).join('')}
      </section>

      <button class="teacher-toggle" type="button">교사용 점수판</button>
      <aside class="teacher-panel" aria-label="교사용 점수판">
        <div class="teacher-head">
          <strong>교사용 점수판</strong>
          <div>
            <button class="reset-class" type="button">새 반 시작</button>
            <button class="teacher-close" type="button">닫기</button>
          </div>
        </div>

        <div class="round-control">
          <button data-round="-1" type="button">이전 라운드</button>
          <b><span id="round-label">${round}</span>라운드</b>
          <button data-round="1" type="button">다음 라운드</button>
        </div>

        <div class="team-count-control">
          <span>모둠 수</span>
          ${[1,2,3,4,5,6].map((count) => `<button class="team-count ${teamCount === count ? 'active' : ''}" data-team-count="${count}" type="button">${count}</button>`).join('')}
        </div>

        <div class="teacher-team-list">
          ${Array.from({ length: teamCount }, (_, index) => `
            <section class="teacher-team ${index === currentTeam() ? 'current' : ''}">
              <div class="team-title"><b>${index + 1}조</b><strong>${scores[index]}점</strong></div>
              <label>스킬
                <select class="team-skill" data-team="${index}">
                  ${['선택 안함','저격','흡혈','힐러','충격파','폭주','현자의 속삭임'].map((skill) => `<option ${teamSkills[index] === skill ? 'selected' : ''}>${skill}</option>`).join('')}
                </select>
              </label>
              ${['저격','흡혈'].includes(teamSkills[index]) ? `
                <label>대상
                  <select class="skill-target" data-team="${index}">
                    ${Array.from({ length: teamCount }, (_, target) => `<option value="${target}" ${skillTargets[index] === String(target) ? 'selected' : ''}>${target + 1}조</option>`).join('')}
                  </select>
                </label>` : ''}
            </section>`).join('')}
        </div>

        <div class="judge-box">
          <div class="judge-title">
            <b>판정 모둠</b>
            <select class="judge-team-select" aria-label="판정 모둠">
              ${Array.from({ length: teamCount }, (_, index) => `<option value="${index}" ${index === judgeTeamIndex ? 'selected' : ''}>${index + 1}조 판정</option>`).join('')}
            </select>
          </div>
          <button class="judge correct" data-result="correct" type="button">정답 +스킬</button>
          <button class="judge wrong" data-result="wrong" type="button">오답</button>
          <button class="judge undo" data-result="undo" type="button">↩ 되돌리기</button>
        </div>

      </aside>
    </main>
  `
  document.querySelectorAll('.plain-number').forEach((button) => {
    button.addEventListener('click', () => openQuestion(button.dataset.key))
  })

  document.querySelector('.teacher-toggle').addEventListener('click', () => {
    teacherPanelOpen = true
    document.querySelector('.teacher-panel').classList.add('open')
  })
  document.querySelector('.teacher-close').addEventListener('click', () => {
    teacherPanelOpen = false
    document.querySelector('.teacher-panel').classList.remove('open')
  })

  document.querySelectorAll('[data-team-count]').forEach((button) => {
    button.addEventListener('click', () => setTeamCount(Number(button.dataset.teamCount)))
  })

  document.querySelectorAll('[data-round]').forEach((button) => {
    button.addEventListener('click', () => {
      round = Math.max(1, Math.min(4, round + Number(button.dataset.round)))
      skillsUsed.clear()
      currentTeamIndex = 0
      selectionsInTeam = 0
      renderSelection()
    })
  })

  if (teacherPanelOpen) {
    document.querySelector('.teacher-panel').classList.add('open')
  }

  document.querySelectorAll('.team-skill').forEach((select) => {
    select.addEventListener('change', () => {
      const index = Number(select.dataset.team)
      teamSkills[index] = select.value
      skillTargets[index] = ''
      syncJudgeTeam(index)
      teacherPanelOpen = true
      renderSelection()
    })
  })

  document.querySelectorAll('.skill-target').forEach((select) => {
    select.addEventListener('change', () => {
      skillTargets[Number(select.dataset.team)] = select.value
    })
  })

  document.querySelectorAll('[data-result]').forEach((button) => {
    button.addEventListener('click', () => applyTeacherResult(button.dataset.result))
  })

  document.querySelector('.judge-team-select').addEventListener('change', (event) => {
    judgeTeamIndex = Number(event.target.value)
  })

  document.querySelectorAll('.judge-team-select').forEach((select) => {
    select.addEventListener('change', () => {
      judgeTeamIndex = Number(select.value)
      document.querySelectorAll('.teacher-team').forEach((card, index) => {
        card.classList.toggle('current', index === judgeTeamIndex)
      })
    })
  })

  document.querySelector('.reset-class').addEventListener('click', resetForNewClass)

  document.querySelectorAll('.teacher-team').forEach((card, index) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('.team-skill, .skill-target')) return
      syncJudgeTeam(index)
      teacherPanelOpen = true
    })
  })
}

let openQuestion = (key) => {
  activeQuestionKey = key
  const [fieldId, numberText] = key.split('-')
  const number = Number(numberText)
  const field = fields.find((item) => item.id === fieldId)
  const [question, options, answerIndex] = questions[fieldId][number - 1]

  const overlay = document.createElement('div')
  overlay.className = 'quiz-overlay'
  overlay.innerHTML = `
    <article class="quiz-card" style="--accent:${field.accent}">
      <img class="card-art" src="${field.card}" alt="${field.name} 퀴즈 카드">
      <div class="quiz-content">
        <div class="quiz-meta"><span>${field.name}</span><b>${number}번 문제</b></div>
        <h1>${question}</h1>
        <div class="answer-grid">
          ${options.map((option, index) => `<button class="answer-button" data-answer="${index}">${index + 1}. ${option}</button>`).join('')}
        </div>
        <button class="close-button" type="button">뒤로 가기</button>
      </div>
    </article>
  `
  document.body.appendChild(overlay)

  overlay.querySelectorAll('.answer-button').forEach((button) => {
    button.addEventListener('click', () => {
      if (overlay.dataset.answered) return
      overlay.dataset.answered = 'true'
      const selected = Number(button.dataset.answer)
      const correct = selected === answerIndex

      overlay.querySelectorAll('.answer-button').forEach((item) => item.classList.add('locked'))
      overlay.querySelector(`[data-answer="${answerIndex}"]`).classList.add('correct')
      if (!correct) button.classList.add('wrong')

      used.add(key)
      const closeButton = overlay.querySelector('.close-button')
      closeButton.textContent = correct ? '정답 · 뒤로 가기' : '오답 · 뒤로 가기'
      closeButton.className = `close-button ${correct ? 'success' : 'failure'}`
    })
  })

  overlay.querySelector('.close-button').addEventListener('click', () => {
    overlay.remove()
    selectionsInTeam += 1

    if (selectionsInTeam >= 2) {
      selectionsInTeam = 0
      currentTeamIndex += 1

      if (currentTeamIndex >= teamCount) {
        currentTeamIndex = 0
        round += 1
        skillsUsed.clear()

        if (round > 4) {
          round = 4
          showFinal()
          return
        }
      }
    }

    renderSelection()
  })
}

function judgeAnswer(result) {
  const current = currentTeam()
  const teamElement = document.querySelector(`.teacher-team.current`)
  const judgeBox = document.querySelector('.judge-box')

  if (result === 'correct') {
    scores[current] += 1
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `다음 문제로 넘어갑니다`
  } else if (result === 'wrong') {
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `오답입니다. 다시 시도하세요`
  } else if (result === 'undo') {
    scores[current] = Math.max(0, scores[current] - 1)
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정 취소`
    judgeBox.querySelector('.judge-title span').textContent = `최근 판정을 취소했습니다`
  }

  teamElement.querySelector('strong').textContent = `${scores[current]}점`

  setTimeout(() => {
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `${selectionsInTeam + 1}/2번 문제`
  }, 2000)
}

function showFinal() {
  app.innerHTML = `
    <main class="selection-only final-state">
      <section class="final-card">
        <p>모둠 대항 퀴즈 종료</p>
        <h1>최종 점수</h1>
        ${scores.map((score, index) => `<div><b>${index + 1}조</b><strong>${score}점</strong></div>`).join('')}
        <button class="restart-button" type="button">처음부터 다시 하기</button>
      </section>
    </main>
  `
  document.querySelector('.restart-button').addEventListener('click', () => {
    round = 1
    currentTeamIndex = 0
    selectionsInTeam = 0
    used.clear()
    skillsUsed.clear()
    scores.fill(0)
    renderSelection()
  })
}

function applyTeacherResult(result) {
  const team = judgeTeamIndex

  if (result === 'undo') {
    if (undoHistory.length === 0) return
    const previous = undoHistory.pop()
    scores.splice(0, scores.length, ...previous.scores)
    skillsUsed.clear()
    previous.skillsUsed.forEach((index) => skillsUsed.add(index))
    judgeTeamIndex = previous.judgeTeamIndex
    teacherPanelOpen = true
    renderSelection()
    return
  }

  undoHistory.push({
    scores: [...scores],
    skillsUsed: [...skillsUsed],
    judgeTeamIndex,
  })

  const scoresBefore = [...scores]
  const skillUsedTeams = new Set(skillsUsed)

  if (result === 'correct') {
    let gained = 10
    const skill = teamSkills[team]

    if (skill === '폭주') gained = 20

    if (skillsUsed.has(team)) {
      scores[team] += gained
    } else {
      if (skill === '저격') {
        const target = Number(skillTargets[team])
        if (!Number.isNaN(target) && target >= 0) scores[target] -= 10
      }
      if (skill === '흡혈') {
        const target = Number(skillTargets[team])
        if (!Number.isNaN(target) && target >= 0) {
          scores[target] -= 5
          gained += 5
        }
      }
      if (skill === '충격파') {
        for (let index = 0; index < teamCount; index += 1) {
          if (index !== team) scores[index] -= 2
        }
      }
      scores[team] += gained
      skillsUsed.add(team)
    }
  } else {
    const skill = teamSkills[team]
    if (skill === '힐러') {
      // 힐러 오답은 감점 없음
    } else if (skill === '폭주' && !skillsUsed.has(team)) {
      scores[team] -= 10
      skillsUsed.add(team)
    } else {
      // 저격·흡혈을 포함한 일반 오답은 기본 -5점
      scores[team] -= 5
    }
  }

  undoHistory.push({ scoresBefore, skillUsedTeams })
  renderSelection()
}

function resetForNewClass() {
  if (!window.confirm('모든 점수와 문제 선택 기록을 초기화하고 새 반을 시작할까요?')) return

  teamCount = 6
  round = 1
  currentTeamIndex = 0
  selectionsInTeam = 0
  judgeTeamIndex = 0
  skillDecided = false
  lastResult = null
  activeQuestionKey = null
  undoHistory = []
  used.clear()
  skillsUsed.clear()
  scores.length = 6
  scores.fill(0)
  teamSkills.length = 6
  teamSkills.fill('선택 안함')
  skillTargets.length = 6
  skillTargets.fill('')
  teacherPanelOpen = true
  renderSelection()
}

function syncJudgeTeam(index) {
  judgeTeamIndex = index
  const judgeSelect = document.querySelector('.judge-team-select')
  if (judgeSelect) judgeSelect.value = String(index)
  document.querySelectorAll('.teacher-team').forEach((card, cardIndex) => {
    card.classList.toggle('current', cardIndex === index)
  })
}

teamCount = 6
renderSelection()
