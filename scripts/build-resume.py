"""Generate the downloadable, text-based resume from verified local profile data."""
from pathlib import Path
import json
import sys
from html import escape

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'work' / 'pdfdeps'))
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable
from pypdf import PdfReader

profile = json.loads((ROOT / 'source' / 'profile.json').read_text(encoding='utf-8-sig'))
OUTPUT = ROOT / 'public' / 'resume' / 'Aniruddha-Mandal-Resume.pdf'
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
styles = getSampleStyleSheet()
ink = colors.HexColor('#1c2517')
green = colors.HexColor('#3f5d2b')
body = ParagraphStyle('Body', fontName='Helvetica', fontSize=9, leading=12, textColor=ink, spaceAfter=3)
small = ParagraphStyle('SmallText', parent=body, fontSize=8, leading=11, textColor=colors.HexColor('#4e5a45'))
title = ParagraphStyle('ResumeName', parent=body, fontName='Helvetica-Bold', fontSize=25, leading=28, spaceAfter=5)
section = ParagraphStyle('SectionTitle', parent=body, fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=green, spaceBefore=11, spaceAfter=5)
job = ParagraphStyle('JobTitle', parent=body, fontName='Helvetica-Bold', fontSize=10, leading=13, spaceAfter=2)

story = []
def p(text, style=body):
    return Paragraph(text, style)
def heading(text):
    story.append(p(text.upper(), section))
def date(value):
    if value is None:
        return 'Present'
    from datetime import datetime
    return datetime.strptime(value, '%Y-%m').strftime('%b %Y')

story += [p('ANIRUDDHA MANDAL', title), p('Full-stack Developer &amp; AI Application Developer', job)]
story += [p('Kolkata, West Bengal, India | 6 years of software development experience', small)]
story += [p('<link href="mailto:aniruddhamandal540@gmail.com">aniruddhamandal540@gmail.com</link> | <link href="https://github.com/itzruddha">github.com/itzruddha</link>', small)]
story += [p('<link href="https://www.linkedin.com/in/aniruddhamandal01/">linkedin.com/in/aniruddhamandal01</link>', small), Spacer(1, 8), HRFlowable(width='100%', thickness=1.2, color=green)]

heading('Profile')
story.append(p('Full-stack developer with six years of software industry experience. Background in Laravel, PHP, Vue.js, JavaScript, Node.js, databases and cloud systems. Current focus includes Next.js, Python, PostgreSQL and AI-enabled web applications.'))

heading('Technical skills')
for label, items in [
    ('Interfaces', 'Next.js, Vue.js, JavaScript'),
    ('Backend &amp; APIs', 'Laravel, PHP, PHP Frameworks, Node.js, Python, REST APIs'),
    ('Data', 'PostgreSQL, MySQL, MongoDB, phpMyAdmin'),
    ('Cloud &amp; systems', 'AWS EC2, Ubuntu, CentOS, Cloud Applications'),
    ('AI applications', 'AI-enabled web application development'),
]:
    story.append(p(f'<b>{label}:</b> {items}'))

heading('Professional experience')
for entry in reversed(profile['experience']):
    block = [p(escape(entry['company']) + ' | ' + date(entry['start']) + ' - ' + date(entry['end']), job), p(escape(entry['title']) + ' | Full-time | ' + escape(entry['workMode']), small)]
    if entry['description']:
        block.append(p(escape(entry['description'])))
    else:
        block.append(p('Web Developer at Cybergys Technologies, Kolkata.'))
    block.append(Spacer(1, 6))
    story.append(KeepTogether(block))

heading('Selected projects')
story.append(p('<b>Relaydesk</b> | AI and human customer support', body))
story.append(p('Knowledge-base answers, a team inbox and human handoff. <link href="https://multi-chatbot.vercel.app/">multi-chatbot.vercel.app</link>', small))
story.append(Spacer(1, 4))
story.append(p('<b>GlamSheet</b> | Platform for salons, spas and beauty businesses', body))
story.append(p('A dedicated business workspace for beauty businesses. <link href="https://dev.glamsheet.com/">dev.glamsheet.com</link>', small))

heading('Additional website projects')
for name, url in [
    ('Hindustan Planet', 'https://www.hindustanplanet.com/'),
    ('QuackQuack', 'https://quackquack.com/'),
    ('Bestpicksfor', 'https://bestpicksfor.com/'),
    ('Nicobar', 'https://www.nicobar.com/'),
]:
    story.append(p(f'<b>{name}</b> | <link href="{url}">{url}</link>', small))

heading('Education')
story.append(p('<b>Brainware University</b> | BCA, Computer Science', body))
story.append(p('Jun 2017 - Jul 2020 | Grade: A+', small))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=36, bottomMargin=35, title='Aniruddha Mandal - Resume', author='Aniruddha Mandal')
doc.build(story)
reader = PdfReader(OUTPUT)
text = '\n'.join(page.extract_text() for page in reader.pages)
assert len(reader.pages) == 1, f'Expected one page, got {len(reader.pages)}'
for required in ['ANIRUDDHA MANDAL', 'Cybergys Technologies', 'Fusion TechLab', 'Ebox Technologies', 'Esyacode Software', 'aniruddhamandal540@gmail.com', 'github.com/itzruddha', 'PostgreSQL']:
    assert required in text, f'Missing resume content: {required}'
assert 'freelance' not in text.lower()
print(f'Created and text-verified {OUTPUT} ({len(reader.pages)} page, {OUTPUT.stat().st_size} bytes)')
