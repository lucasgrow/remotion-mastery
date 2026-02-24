# Fase 3 — Scene Builder

Gera código Remotion cena-a-cena. Output: componentes React funcionais.

## Pré-requisitos

### Projeto existe?

Se NÃO existe projeto Remotion na máquina do aluno, criar manualmente:
1. `mkdir -p meu-video/src meu-video/public`
2. Gerar `package.json` com remotion + dependências
3. Gerar `tsconfig.json`
4. `npm install`

**NÃO usar `npx create-video@latest`** — é interativo e não funciona em automação.

Se JÁ existe: usar o projeto existente.

### Verificar dependências extras

Baseado no storyboard, instalar o que precisar:
- Transições: `npm i @remotion/transitions`
- Fontes Google: `npm i @remotion/google-fonts`
- Tailwind: `npm i @remotion/tailwind`
- 3D: `npm i @remotion/three @react-three/fiber`
- Lottie: `npm i @remotion/lottie`
- Captions: `npm i @remotion/captions`

### Configurar fontes (OBRIGATÓRIO)

Criar um arquivo `src/fonts.ts` que centraliza TODAS as fontes do projeto. Cada cena importa deste arquivo.

**Regra: todo vídeo usa no mínimo 2 fontes** — uma pra títulos (heading), outra pra corpo (body). Se o brief definiu só uma, usar a mesma com pesos diferentes.

#### Pattern: `src/fonts.ts`

```tsx
// src/fonts.ts — configuração central de fontes
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfairDisplay } from "@remotion/google-fonts/PlayfairDisplay";

// Fonte pra títulos — peso pesado
export const { fontFamily: headingFont } = loadInter("normal", {
  weights: ["800", "900"],
  subsets: ["latin"],
});

// Fonte pra corpo — peso leve/regular
export const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["300", "400"],
  subsets: ["latin"],
});

// Fonte display/accent (se definida no brief)
export const { fontFamily: accentFont } = loadPlayfairDisplay("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

// Se precisa de itálico
export const { fontFamily: bodyItalicFont } = loadInter("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

// Se precisa de monospace (blocos de código)
// import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
// export const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
//   weights: ["400", "700"],
//   subsets: ["latin"],
// });
```

#### Usar nas cenas

```tsx
import { headingFont, bodyFont } from "./fonts";

// Título
<div style={{ fontFamily: headingFont, fontWeight: 800, fontSize: 72 }}>
  Título Principal
</div>

// Subtítulo ou corpo
<div style={{ fontFamily: bodyFont, fontWeight: 400, fontSize: 28 }}>
  Texto secundário
</div>
```

#### Combinações comuns (ref: brief 6c)

| Combinação | heading import | body import |
|------------|----------------|-------------|
| Tech/Moderno | `Inter` weight 800 | `Inter` weight 400 |
| Bold/Marketing | `Montserrat` weight 900 | `Inter` weight 400 |
| Elegante | `PlayfairDisplay` weight 700 | `Lato` weight 400 |
| Futurista | `SpaceGrotesk` weight 700 | `SpaceGrotesk` weight 300 |
| Criativo | `Poppins` weight 700 | `Nunito` weight 400 |
| Editorial | `DMSerifDisplay` weight 400 | `DMSans` weight 400 |
| Dev/Código | `JetBrainsMono` weight 700 | `Inter` weight 400 |

**IMPORTANTE:** O nome do import é PascalCase sem espaços (`PlayfairDisplay`, não `Playfair Display`). Ver lista completa em `@remotion/google-fonts`.

#### Peso → visual

| Peso | CSS `fontWeight` | Visual |
|------|------------------|--------|
| Thin | 100 | Ultra fino, delicado |
| Light | 300 | Leve, elegante |
| Regular | 400 | Normal, corpo de texto |
| Medium | 500 | Levemente mais grosso |
| SemiBold | 600 | Destaque sutil |
| Bold | 700 | Títulos, ênfase |
| ExtraBold | 800 | Impacto forte |
| Black | 900 | Máximo impacto, headlines |

## Checklist visual por cena (OBRIGATÓRIO)

**ANTES de escrever qualquer código**, confirmar com o aluno cada decisão visual da cena. Usar AskUserQuestion com opções concretas.

### Para cada cena, validar:

#### 1. Fundo
Perguntar: "Cena [N] — que fundo?"

| Opção | Código gerado |
|-------|---------------|
| Cor sólida escura | `backgroundColor: "#0a0a0a"` |
| Cor sólida clara | `backgroundColor: "#ffffff"` |
| Gradiente escuro | `background: "linear-gradient(160deg, #0a0a0a, #1a1a2e)"` |
| Gradiente colorido | `background: "linear-gradient(135deg, #667eea, #764ba2)"` |
| Com grid pattern | `backgroundImage: "linear-gradient(rgba(...) 1px, transparent 1px), ..."` |
| Com dots pattern | `backgroundImage: "radial-gradient(circle, rgba(...) 1px, transparent 1px)"` |
| Imagem de fundo | `<Img src={staticFile("bg.png")} />` fullscreen |
| Vídeo de fundo | `<OffthreadVideo src={staticFile("bg.mp4")} />` |

Se o brief já definiu: confirmar rapidamente. Se não: perguntar.

#### 2. Estilo dos elementos (cards, blocos, containers)
Perguntar: "Os elementos visuais — que estilo?"

| Opção | CSS |
|-------|-----|
| Flat (nada) | Sem sombra/borda |
| Com sombra suave | `boxShadow: "0 8px 32px rgba(0,0,0,0.3)"` |
| Com sombra forte | `boxShadow: "0 25px 60px rgba(0,0,0,0.5)"` |
| Com borda sólida | `border: "2px solid #color"` |
| Com borda glow | `border: "2px solid #color40"` + `boxShadow: "0 0 20px #color30"` |
| Glassmorphism | `background: "rgba(255,255,255,0.1)"`, `backdropFilter: "blur(10px)"` |
| Com brilho neon | `filter: "drop-shadow(0 0 20px #color80)"` |

#### 3. Animação de entrada
Perguntar: "Como [elemento] entra na cena?"

| Opção | Implementação |
|-------|---------------|
| Fade in | `interpolate(frame, [0, fps], [0, 1])` → opacity |
| Spring bounce | `spring({ frame, fps, config: { damping: 10 } })` → scale |
| Spring smooth | `spring({ frame, fps, config: { damping: 200 } })` → scale |
| Slide da esquerda | `interpolate` → translateX negativo → 0 |
| Slide da direita | `interpolate` → translateX positivo → 0 |
| Slide de baixo | `interpolate` → translateY positivo → 0 |
| Scale up | `spring` → scale 0.3 → 1 |
| Typewriter | `text.slice(0, Math.floor(frame / charFrames))` |
| Stagger (grupo) | `spring({ delay: i * N })` pra cada item |
| Rotate in | `interpolate` → rotate + scale |

Se o storyboard já definiu: gerar direto. Se não: perguntar.

#### 4. Velocidade
Se não está claro do storyboard:
- "Rápido (0.3-0.5s)" → 9-15 frames
- "Médio (0.5-1s)" → 15-30 frames (padrão)
- "Devagar (1-2s)" → 30-60 frames

#### 5. Efeitos especiais
Se o brief mencionou efeitos, confirmar quais nesta cena:
- Particles flutuantes → divs com `Math.sin`/`Math.cos` + fade
- Glow pulsante → `filter: drop-shadow` com amplitude variável
- Grid animado → `backgroundImage` com grid lines sutis
- Gradiente rotativo → `linear-gradient(${angle}deg, ...)` com angle animado
- Shimmer overlay → div com gradient que translada sobre o elemento

### Decisões que NÃO precisam de confirmação

Se o brief/storyboard já cobriu, gerar sem perguntar:
- Texto exato (já definido no storyboard)
- Cores (já definidas no brief)
- Fonte (já escolhida no discovery)
- Duração da cena (já no storyboard)

**A regra: perguntar o que é visual/subjetivo, não perguntar o que já foi decidido.**

## Processo: Uma cena por vez

### Para cada cena do storyboard:

1. **Confirmar visuais** — checklist acima (pular itens já definidos)

2. **Criar componente** — um arquivo `.tsx` por cena
   - Usar template `templates/scene-component.tsx` como base
   - Seguir patterns da `/remotion-video-toolkit` (OBRIGATÓRIO)
   - Consultar rules específicas conforme a cena exige
   - **Gerar código COMPLETO e funcional** — o aluno não edita JSX

3. **Registrar no Root.tsx** — adicionar `<Composition>` pra cena individual
   - Permite preview isolado no Studio

4. **Pedir preview** — "Roda `npm start` e vê a Cena [N] no browser. Tá como esperava?"

5. **Iterar se necessário** — "Quer mudar algo?"
   - Cor, timing, posição, efeito, velocidade
   - Re-gerar componente com ajustes

6. **Só então ir pra próxima cena**

### Após todas as cenas:

7. **Criar composição principal** — componente que monta todas as cenas em `<Sequence>`
8. **Registrar composição principal no Root.tsx**

## Rules da remotion-video-toolkit a consultar

| Precisa de... | Consultar |
|---------------|-----------|
| Fade, scale, rotate, slide | `rules/animations.md` |
| Spring, easing, curvas | `rules/timing.md` |
| Encadear cenas | `rules/sequencing.md` |
| Texto animado (typewriter, reveal) | `rules/text-animations.md` |
| Fontes Google | `rules/fonts.md` |
| Imagens | `rules/images.md` |
| Audio | `rules/audio.md` |
| Vídeo embutido | `rules/videos.md` |
| Assets estáticos | `rules/assets.md` |
| Gráficos/charts | `rules/charts.md` |
| Tailwind styling | `rules/tailwind.md` |
| Compositions e props | `rules/compositions.md` |

## Regras de código

1. **TypeScript sempre.** Usar `type` pra props, não `interface`.
2. **Frame-based only.** Toda animação via `useCurrentFrame()` + `interpolate()`/`spring()`. NUNCA CSS transitions.
3. **Componente puro.** Cada cena é um componente React que recebe props tipadas.
4. **Sem state mutável.** Sem `useState`, `useEffect` com side-effects, `setTimeout`.
5. **staticFile() pra assets.** Tudo em `public/`, referenciado com `staticFile('nome.png')`.
6. **Código completo.** O aluno não edita JSX. Gerar arquivo pronto pra funcionar.
7. **Nomes descritivos.** `TitleScene.tsx`, `FeaturesScene.tsx`, não `Scene1.tsx`.

## Exemplo: Estrutura de projeto após build

```
src/
  Root.tsx                    # todas as Compositions registradas
  TitleScene.tsx              # cena 1
  FeaturesScene.tsx           # cena 2
  CTAScene.tsx                # cena 3
  MainVideo.tsx               # composição principal (Sequence de cenas)
public/
  logo.png                    # assets estáticos
  ambient.wav                 # audio gerado ou importado
  whoosh.wav
  impact.wav
generate-audio.mjs            # script de síntese de audio (se aplicável)
```

## Próximo passo

Todas as cenas funcionando individualmente + composição principal OK → Fase 4 (Sound Design).
