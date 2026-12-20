"""Generate the project architecture diagrams in src/assets/projects as SVG (original artwork).
Usage: python3 scripts/project-diagrams.py src/assets/projects
Each diagram is drawn only from facts stated in that project's README."""
import sys, os
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

W, H = 800, 450
BG = '#0f0f12'; NODE = '#17171c'; LINE = 'rgba(255,255,255,0.14)'
INK = '#f2f2f3'; MUTED = '#9a9aa3'; ACCENT = '#3b9bff'
SANS = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
NW, NH = 168, 66

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

class D:
    def __init__(self, title):
        self.parts = []; self.title = title; self.nodes = {}
    def node(self, key, x, y, label, sub='', accent=False, w=NW, h=NH):
        self.nodes[key] = (x, y, w, h)
        stroke = ACCENT if accent else LINE
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{NODE}" stroke="{stroke}" stroke-width="{1.5 if accent else 1}"/>')
        ty = y + (h/2 - 6 if sub else h/2 + 5)
        self.parts.append(f'<text x="{x+w/2}" y="{ty}" text-anchor="middle" font-family="{SANS}" font-size="16" font-weight="600" fill="{INK}">{esc(label)}</text>')
        if sub:
            self.parts.append(f'<text x="{x+w/2}" y="{y+h/2+16}" text-anchor="middle" font-family="{MONO}" font-size="12" fill="{MUTED}">{esc(sub)}</text>')
    def edge(self, a, b, label='', side='h', dashed=False):
        ax, ay, aw, ah = self.nodes[a]; bx, by, bw, bh = self.nodes[b]
        if side == 'h':
            if bx > ax: x1, x2 = ax + aw, bx
            else: x1, x2 = ax, bx + bw
            y1 = ay + ah/2; y2 = by + bh/2
            d = f'M{x1},{y1} C{(x1+x2)/2},{y1} {(x1+x2)/2},{y2} {x2 - (6 if x2 > x1 else -6)},{y2}'
            lx, ly = (x1+x2)/2, min(y1, y2) - 10 if y1 == y2 else (y1+y2)/2 - 8
        else:
            x1 = ax + aw/2; x2 = bx + bw/2
            if by > ay: y1, y2 = ay + ah, by - 6
            else: y1, y2 = ay, by + bh + 6
            d = f'M{x1},{y1} C{x1},{(y1+y2)/2} {x2},{(y1+y2)/2} {x2},{y2}'
            lx, ly = max(x1, x2) + 10, (y1+y2)/2 + 4
        dash = ' stroke-dasharray="4 5"' if dashed else ''
        self.parts.append(f'<path d="{d}" fill="none" stroke="{ACCENT}" stroke-width="1.6"{dash} marker-end="url(#arrow)"/>')
        if label:
            anchor = 'middle' if side == 'h' else 'start'
            self.parts.append(f'<text x="{lx}" y="{ly}" text-anchor="{anchor}" font-family="{MONO}" font-size="12" fill="{MUTED}">{esc(label)}</text>')
    def chip(self, x, y, text):
        w = 14 + len(text) * 7.4
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="26" rx="13" fill="none" stroke="{LINE}"/>')
        self.parts.append(f'<text x="{x+w/2}" y="{y+17}" text-anchor="middle" font-family="{MONO}" font-size="12" fill="{MUTED}">{esc(text)}</text>')
        return w
    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img">'
                f'<title>{esc(self.title)}</title>'
                f'<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
                f'<path d="M0,0 L10,5 L0,10 z" fill="{ACCENT}"/></marker>'
                f'<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1" fill="rgba(255,255,255,0.07)"/></pattern></defs>'
                f'<rect width="{W}" height="{H}" fill="{BG}"/><rect width="{W}" height="{H}" fill="url(#dots)"/>' + ''.join(self.parts) + '</svg>\n')

def save(name, d):
    with open(os.path.join(OUT, f'{name}.svg'), 'w') as f: f.write(d.svg())

# extracto: README "Architecture" diagram
d = D('extracto architecture: scheduler, fetch API, Redis queue, Playwright workers, storage service, MongoDB')
d.node('sch', 32, 120, 'Scheduler', 'cron', w=140)
d.node('api', 231, 120, 'Fetch API', w=140)
d.node('q', 429, 120, 'Redis', 'BullMQ', accent=True, w=140)
d.node('w', 628, 120, 'Spider worker', 'Playwright', w=140)
d.node('st', 628, 272, 'Storage', 'service', w=140)
d.node('db', 330, 272, 'MongoDB', 'products · listings', w=200)
d.edge('sch', 'api', 'plan'); d.edge('api', 'q', 'enqueue'); d.edge('q', 'w', 'consume')
d.edge('w', 'st', 'result', side='v'); d.edge('st', 'db', 'upsert')
save('extracto', d)

# wits: image-hunter/main.go wiring (CLIP client, Qdrant, MinIO) and README of vectorizeme (CLIP embeddings via FastAPI)
d = D('wits architecture: web frontend, Go search service, Python CLIP vector service, Qdrant and MinIO')
d.node('fe', 32, 192, 'Web app', 'React')
d.node('go', 272, 192, 'image-hunter', 'Go', accent=True)
d.node('py', 560, 64, 'vectorizeme', 'Python · CLIP')
d.node('es', 560, 192, 'Qdrant', 'vector search')
d.node('mi', 560, 320, 'MinIO', 'image storage')
d.edge('fe', 'go', 'search')
d.edge('go', 'py', 'embed'); d.edge('go', 'es', 'query'); d.edge('go', 'mi', 'store')
save('wits', d)

# rio: README quick start
d = D('rio: reads OpenAPI documents and sends their operations to an HTTP API, from a terminal UI or scriptable commands')
d.node('doc', 32, 150, 'openapi.yaml', 'OpenAPI 3 · Swagger 2')
d.node('rio', 316, 150, 'rio', 'Go', accent=True)
d.node('api', 600, 150, 'HTTP API', 'your service')
d.edge('doc', 'rio', 'list'); d.edge('rio', 'api', 'send')
d.node('tui', 232, 290, 'TUI', 'interactive', w=150, h=58)
d.node('cli', 418, 290, 'CLI', '--json', w=150, h=58)
d.edge('rio', 'tui', '', side='v'); d.edge('rio', 'cli', '', side='v')
save('rio', d)

# toktop: README intro (local data from three harnesses -> dashboard and CLI)
d = D('toktop: reads local usage data from Claude Code, Antigravity and OpenCode and shows tokens, cost and quota in a terminal dashboard and CLI')
d.node('cc', 32, 72, 'Claude Code', 'local data')
d.node('ag', 32, 192, 'Antigravity', 'local data')
d.node('oc', 32, 312, 'OpenCode', 'local data')
d.node('tt', 316, 192, 'toktop', 'Rust', accent=True)
d.node('db', 600, 120, 'Dashboard', 'tokens · cost · quota')
d.node('cli', 600, 264, 'CLI', 'summary --json')
for k in ['cc', 'ag', 'oc']: d.edge(k, 'tt')
d.edge('tt', 'db'); d.edge('tt', 'cli')
save('toktop', d)

# inquilink: README stack and domain
d = D('inquilink stack: Next.js app with Clerk sign-in, Prisma and a Turso libSQL database, tracking buildings, tenants and payments')
d.node('clerk', 32, 84, 'Clerk', 'sign-in')
d.node('next', 32, 192, 'Next.js', 'Server Actions · Zod', accent=True, w=200)
d.node('prisma', 316, 192, 'Prisma', 'ORM')
d.node('db', 600, 192, 'Turso', 'libSQL')
d.edge('clerk', 'next', 'session', side='v'); d.edge('next', 'prisma'); d.edge('prisma', 'db')
x = 330
for i, c in enumerate(['buildings', 'tenants', 'payments']):
    w = d.chip(x, 316, c)
    if i < 2:
        d.parts.append(f'<text x="{x + w + 10}" y="{333}" font-family="{MONO}" font-size="12" fill="{MUTED}">→</text>')
    x += w + 30
save('inquilink', d)

# dotagents: README "What's in here" and the install table (rulesync writes each tool's folders)
d = D('dotagents: subagents, skills and rules written once in .rulesync and generated by rulesync into Claude Code, GitHub Copilot CLI and OpenCode')
d.node('src', 32, 192, '.rulesync/', 'agents · skills · rules', w=200)
d.node('rs', 316, 192, 'rulesync', 'global mode', accent=True)
d.node('cc', 600, 72, 'Claude Code', '~/.claude')
d.node('cp', 600, 192, 'Copilot CLI', '~/.copilot')
d.node('oc', 600, 312, 'OpenCode', '~/.config/opencode')
d.edge('src', 'rs', 'generate')
for k in ['cc', 'cp', 'oc']: d.edge('rs', k)
x = 40
for c in ['planner', 'developer', 'reviewer']:
    x += d.chip(x, 300, c) + 8
save('dotagents', d)

# specflow: README "How it works" (OpenSpec plan -> orchestrator tick -> GitHub issues -> Copilot workers -> reviewed PRs)
d = D('specflow: OpenSpec changes become GitHub issues; an orchestrator assigns them to Copilot worker agents, which open PRs that another worker reviews and merges')
d.node('spec', 32, 110, 'OpenSpec', 'changes · tasks')
d.node('orch', 316, 110, 'Orchestrator', 'tick · 30s', accent=True)
d.node('gh', 600, 110, 'GitHub', 'issues · board')
d.node('w', 600, 280, 'Workers', 'Copilot · N per team')
d.node('main', 316, 280, 'main', 'reviewed PRs')
d.edge('spec', 'orch', 'sync'); d.edge('orch', 'gh', 'assign')
d.edge('gh', 'w', 'work', side='v'); d.edge('w', 'main', 'review · merge')
save('specflow', d)
print('ok')
