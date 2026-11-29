from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pathlib import Path

ROOT = Path(r"C:\클로드 코딩\스킬 퀴즈 게임")
OUT = ROOT / "모둠 스킬 퀴즈 설명서.pptx"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

NAVY = RGBColor(15, 18, 46)
GOLD = RGBColor(255, 205, 92)
WHITE = RGBColor(255, 255, 255)
TEXT = RGBColor(38, 42, 72)
GRAY = RGBColor(213, 216, 232)


def add_bg(slide, color=NAVY):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
    shape.fill.solid(); shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def textbox(slide, text, x, y, w, h, size=28, color=WHITE, bold=False, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.clear(); tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.alignment = align
    p.font.name = "Malgun Gothic"
    p.font.size = Pt(size)
    p.font.bold = bold
    p.font.color.rgb = color
    return box


def title(slide, text, subtitle=None):
    textbox(slide, text, 0.65, 0.42, 12.0, 0.55, 30, GOLD, True)
    if subtitle:
        textbox(slide, subtitle, 0.68, 0.98, 11.8, 0.38, 14, WHITE)


def skill_card(slide, name, icon_text, effect, rule, color):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.65), Inches(1.55), Inches(12.0), Inches(4.85))
    card.fill.solid(); card.fill.fore_color.rgb = RGBColor(31, 35, 73)
    card.line.color.rgb = GOLD
    card.line.width = Pt(2)

    badge = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(0.95), Inches(1.85), Inches(1.5), Inches(1.5))
    badge.fill.solid(); badge.fill.fore_color.rgb = color
    badge.line.color.rgb = WHITE
    textbox(slide, icon_text, 0.95, 1.99, 1.5, 0.95, 38, WHITE, True, PP_ALIGN.CENTER)

    textbox(slide, name, 2.75, 1.78, 9.35, 0.65, 36, GOLD, True)
    textbox(slide, "효과", 2.75, 2.62, 1.2, 0.40, 16, GRAY, True)
    textbox(slide, effect, 2.75, 3.02, 9.15, 1.05, 23, WHITE, True)
    textbox(slide, "발동 규칙", 2.75, 4.28, 1.6, 0.40, 16, GRAY, True)
    textbox(slide, rule, 2.75, 4.68, 9.15, 1.15, 20, WHITE)

# 1 표지
slide = prs.slides.add_slide(prs.slide_layouts[6]); add_bg(slide)
textbox(slide, "모둠 스킬 퀴즈", 0.8, 1.15, 11.7, 1.0, 46, GOLD, True, PP_ALIGN.CENTER)
textbox(slide, "6개 스킬 설명서", 0.8, 2.15, 11.7, 0.65, 30, WHITE, True, PP_ALIGN.CENTER)
img = ROOT / "캐릭터6종.png"
if img.exists():
    slide.shapes.add_picture(str(img), Inches(2.15), Inches(3.15), width=Inches(9.0), height=Inches(3.4))
textbox(slide, "4라운드 · 모둠 대항 · 각 라운드 스킬 선택", 1.0, 6.82, 11.3, 0.35, 15, GRAY, False, PP_ALIGN.CENTER)

# 2 기본 진행
slide = prs.slides.add_slide(prs.slide_layouts[6]); add_bg(slide)
title(slide, "기본 진행 방식", "라운드마다 스킬과 퀴즈를 선택합니다")
steps = [
    ("01", "스킬 선택", "라운드 시작 전 모둠별 스킬 1개 선택"),
    ("02", "문제 선택", "환경·과학·학교 중 문제 번호 선택"),
    ("03", "비밀 효과", "저격·흡수 대상은 다른 모둠에 비공개"),
    ("04", "채점·합산", "라운드 종료 후 정답·오답과 스킬 효과 공개"),
]
for i,(n,h,b) in enumerate(steps):
    x = 0.65 + i*3.08
    c = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(2.05), Inches(2.7), Inches(3.45))
    c.fill.solid(); c.fill.fore_color.rgb = RGBColor(32,36,75); c.line.color.rgb = GOLD
    textbox(slide,n,x+0.2,2.25,0.7,0.55,26,GOLD,True)
    textbox(slide,h,x+0.2,3.05,2.3,0.55,20,WHITE,True)
    textbox(slide,b,x+0.2,3.72,2.3,1.25,16,GRAY)
textbox(slide,"정답  +10점   /   오답  −5점",0.65,6.15,12.0,0.55,24,GOLD,True,PP_ALIGN.CENTER)

# 스킬 슬라이드
skills = [
    ("저격", "저격", "+10점 + 상대 −10점", "내 퀴즈를 맞히면 지정한 상대 모둠의 점수에서 10점을 차감합니다. 상대가 무적이면 효과가 무효화됩니다.", RGBColor(186,73,73)),
    ("흡수", "흡수", "+10점 + 상대 −5점 +5점 획득", "내 퀴즈를 맞히면 지정한 상대 모둠의 점수에서 5점을 가져옵니다. 상대가 무적이면 효과가 무효화됩니다.", RGBColor(134,73,186)),
    ("힐러", "치유", "오답해도 감점 없음", "내 퀴즈를 틀려도 오답 감점 −5점을 받지 않습니다. 다른 모둠의 점수에는 영향을 주지 않습니다.", RGBColor(67,160,118)),
    ("무적", "무적", "저격·흡수을 한 번 막음", "저격 또는 흡수이 나를 대상으로 지정했을 때 해당 효과를 무효화합니다. 전 라운드 효과는 다음 라운드에 초기화됩니다.", RGBColor(76,120,205)),
    ("폭주", "폭주", "정답 시 20점", "내 퀴즈를 맞히면 기본 정답 점수 10점이 아니라 20점을 받습니다. 틀리면 기본 오답 점수 −5점은 그대로 적용됩니다.", RGBColor(220,115,52)),
    ("현자의 속삭임", "힌트", "초성 등 힌트 제공", "선택한 퀴즈에 초성 힌트 또는 짧은 힌트를 받을 수 있습니다. 문제의 난이도를 낮추는 보조 스킬입니다.", RGBColor(194,169,63)),
]
for name,icon,effect,rule,color in skills:
    slide = prs.slides.add_slide(prs.slide_layouts[6]); add_bg(slide)
    title(slide, name, "라운드 스킬 카드")
    skill_card(slide,name,icon,effect,rule,color)

# 마무리
slide = prs.slides.add_slide(prs.slide_layouts[6]); add_bg(slide)
title(slide, "라운드 운영 요약")
summary = [
    "1 라운드마다 스킬을 새로 선택",
    "2 카드와 대상 모둠은 비공개",
    "3 맞히면 정답 점수와 스킬 효과 적용",
    "4 라운드 종료 후 점수 공개",
    "5 4라운드 후 누적 점수 최고 모둠 우승",
]
textbox(slide,"\n".join(summary),1.25,1.75,10.8,4.6,28,WHITE,True)
textbox(slide,"정답은 10점, 오답은 −5점",1.25,6.25,10.8,0.5,22,GOLD,True,PP_ALIGN.CENTER)

prs.save(OUT)
print(OUT)
