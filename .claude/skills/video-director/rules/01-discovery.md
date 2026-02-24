# Fase 1 — Discovery

Conversa estruturada pra entender o que o aluno quer fazer. Output: brief markdown.

**Regra de ouro: UMA pergunta por vez.** Não fazer dump de 10 perguntas. Esperar resposta antes de prosseguir.

## Perguntas (sequenciais)

### 1. Tipo de vídeo
"Que tipo de vídeo quer fazer?"
- Title card / intro
- Promo / explainer
- Social clip (stories, reels, TikTok)
- Data visualization
- Outro (descrever)

### 2. Referência visual
"Tem algum vídeo ou imagem de referência?"
- Se sim → perguntar se quer analisar com script-analyzer
- Se tem API keys (Gemini/Groq) → rodar `playbook-generator` pra extrair frames
- Se não tem keys → pedir pra descrever o estilo em palavras

### 3. Duração e formato
"Quanto tempo e que formato?"
- Duração: 5s, 10s, 15s, 30s, 60s
- Formato: 1920x1080 (landscape), 1080x1920 (stories/reels), 1080x1080 (square)
- FPS: 30 (padrão) ou 60

### 4. Conteúdo
"Que texto/dados aparecem no vídeo?"
- Título, subtítulo
- Lista de pontos
- Dados/números
- Call-to-action

### 5. Assets próprios
"Tem assets próprios pra usar?"
- Logo (caminho do arquivo)
- Imagens/fotos pra incluir
- Vídeo de fundo ou clip pra embutir
- Música de fundo (caminho ou "gerar por código")
- Fontes específicas (nome da Google Font ou arquivo)
- Cores da marca (hex codes)

### 6. Estilo visual (DETALHADO)

**CRÍTICO: Não assumir defaults visuais. Perguntar cada decisão.**

#### 6a. Fundo
"Como quer o fundo de cada cena?"
- Cor sólida (qual? escuro, claro, colorido?)
- Gradiente (linear, radial? cores?)
- Padrão/textura (grid quadriculado, dots, linhas, noise?)
- Imagem de fundo
- Vídeo de fundo
- Transparente (pra overlay)

Mostrar opções concretas:
```
A) Fundo escuro sólido (#0a0a0a) — minimalista
B) Gradiente escuro com textura (grid sutil) — tech/moderno
C) Fundo claro (#ffffff ou #f5f5f5) — clean/corporate
D) Gradiente colorido — vibrante/criativo
E) Tem uma imagem/vídeo que quer usar
```

#### 6b. Estilo dos elementos
"Como quer que os elementos (cards, blocos de texto, ícones) apareçam?"
- Com sombra (box-shadow, drop-shadow?)
- Com borda (sólida, gradient border?)
- Com blur/glassmorphism (fundo translúcido com backdrop-filter?)
- Flat (sem sombra, sem borda)
- Com glow/neon (brilho colorido ao redor)

#### 6c. Tipografia

**CRÍTICO: Vídeos profissionais usam 2 fontes — uma pra títulos, outra pra corpo. Sempre perguntar.**

"Que fontes quer usar? (normalmente se escolhe uma pra títulos e outra pra textos menores)"

Sugerir **combinações** prontas baseadas no estilo:

| Estilo | Título (heading) | Corpo (body) | Vibe |
|--------|-------------------|--------------|------|
| Tech/Moderno | **Inter** (black/800) | **Inter** (regular/400) | Clean, SaaS |
| Bold/Marketing | **Montserrat** (black/900) | **Inter** (regular/400) | Impactante |
| Elegante/Premium | **Playfair Display** (bold/700) | **Lato** (regular/400) | Sofisticado |
| Futurista | **Space Grotesk** (bold/700) | **Space Grotesk** (light/300) | Geométrico |
| Criativo/Fun | **Poppins** (bold/700) | **Nunito** (regular/400) | Amigável |
| Editorial | **DM Serif Display** (regular/400) | **DM Sans** (regular/400) | Jornalístico |
| Código/Dev | **JetBrains Mono** (bold/700) | **Inter** (regular/400) | Developer |

Se o aluno quer fonte única: OK, mas perguntar quais pesos.

##### Pesos disponíveis (perguntar)

Mostrar opções concretas:
```
Pesos que você quer usar?
A) Regular (400) + Bold (700) — padrão, funciona sempre
B) Light (300) + Bold (700) — contraste elegante
C) Regular (400) + Black (900) — contraste máximo, impactante
D) Thin (100) + Bold (700) — ultra fino + grosso, moderno
```

##### Itálico
"Vai precisar de itálico em algum texto?"
- Se sim → carregar variante italic da fonte
- Se não → pular

##### Cor do texto
- Branco em fundo escuro
- Escuro em fundo claro
- Gradiente (texto com gradient via `-webkit-background-clip`)
- Cor de accent pra destaques

##### Tamanho relativo
- Título grande (60-100px) + corpo menor (24-36px) — impacto
- Tudo médio (36-48px) — equilibrado
- Título enorme (120px+) + corpo pequeno (18-24px) — dramático

#### 6d. Animações de entrada
"Como os elementos entram na tela?"
- Fade in (suave, simples)
- Spring/bounce (entra com "quique", dinâmico)
- Slide (vem da esquerda? direita? baixo? cima?)
- Scale (começa pequeno e cresce)
- Typewriter (texto aparece letra por letra)
- Stagger (elementos aparecem um após outro com delay)

Pra cada tipo, perguntar: "Rápido ou devagar?"

#### 6e. Animações de saída
"E como saem?"
- Fade out
- Slide out (pra que direção?)
- Scale down (encolhe)
- Sem saída (corte direto pra próxima cena via transição)

#### 6f. Efeitos especiais
"Quer algum efeito especial?"
- Particles/confetti flutuando
- Glow pulsante atrás do texto
- Grid pattern animado no fundo
- Gradient que rotaciona
- Noise/grain overlay
- Nenhum — manter simples

### 7. Estilo de animação geral
"Qual o feeling geral do movimento?"
- Minimalista / clean (pouco movimento, transições suaves)
- Dinâmico / energético (muitas animações, rápido)
- Elegante / slow (animações lentas, sofisticadas)
- Divertido / bouncy (springs, overshoots)

### 8. Audio
"E o audio?"
- Tem música própria → pedir caminho
- Quer royalty-free → sugerir fontes (Pixabay, Mixkit, YouTube Audio Library)
- Quer gerar por código (sintetizado) → mostrar que é possível
- Sem audio por enquanto
- Ver categorias de SFX: `rules/06-sound-design.md`

## Output: Brief

Gerar markdown com este formato:

```markdown
## Brief do Vídeo

**Tipo:** [tipo]
**Duração:** [X]s
**Formato:** [WxH] @ [fps]fps
**Referência:** [link ou descrição]

### Conteúdo
- Título: [...]
- Subtítulo: [...]
- CTA: [...]

### Assets
- Logo: [caminho ou "não tem"]
- Imagens: [caminhos ou "não tem"]
- Vídeo: [caminho ou "não tem"]
- Música: [caminho / "gerar" / "royalty-free" / "sem"]
- Cores: [hex codes]

### Tipografia
- Fonte título: [nome da Google Font] — peso [400-900]
- Fonte corpo: [nome da Google Font] — peso [300-700]
- Itálico: [sim/não — em quais elementos]
- Cor do texto: [branco / escuro / gradiente / accent]
- Escala: [título Xpx, corpo Ypx]

### Visual
- Fundo: [tipo + detalhes]
- Elementos: [estilo — shadow, border, glass, flat, glow]
- Efeitos: [particles, glow, grid, nenhum]

### Animações
- Entrada: [tipo — fade, spring, slide, scale, typewriter, stagger]
- Saída: [tipo — fade, slide, scale, corte]
- Velocidade: [rápido / médio / devagar]
- Feeling: [minimalista / dinâmico / elegante / bouncy]

### Audio
- Background: [descrição]
- SFX: [quais categorias — riser, impact, whoosh, tick, typing]

### Notas
[qualquer observação relevante]
```

## Próximo passo

Apresentar o brief pro aluno. Confirmar: "Esse brief tá correto? Quer mudar algo?"

Se OK → seguir pra Fase 2 (Storyboard).
