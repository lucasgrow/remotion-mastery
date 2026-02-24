# Sound Design — Referência e Workflow

Audio é 50% da experiência de um vídeo. Não é "extra" — é estrutural.

## Taxonomia: 6 categorias de som pra Motion Graphics

| Categoria | O que é | Quando usar | Características | Volume típico |
|-----------|---------|-------------|-----------------|---------------|
| **Ambient/Pad** | Tom sustentado, clima de fundo | Full duration, background contínuo | Suave, reverb, sem ritmo, "colchão sonoro" | 10-25% |
| **Riser** | Build-up crescente | 1-2s ANTES de um reveal/momento-chave | Freq sobe, volume sobe, gera tensão | 15→60% (crescendo) |
| **Impact/Hit** | Batida punchy | Exato frame do reveal (texto aparece, bounce, scale-in) | Curto (<0.5s), low-end, transiente forte | 40-60% |
| **Whoosh/Swish** | Sweep direcional | Transições entre cenas (slide, wipe, pan) | Segue direção do visual, ~0.3s | 30-50% |
| **UI Tick/Click** | Click sutil | Elementos menores aparecendo (cards, ícones, bullets) | Muito curto (<0.05s), high-freq, percussivo | 15-25% |
| **Typing** | Tecla mecânica | Efeito typewriter, digitação | Ataque sharp, body curto, ~0.025s | 15-25% |

### Regras de combinação

1. **Ambient SEMPRE presente** — é o "chão" do vídeo. Sem ele, os outros sons ficam soltos.
2. **Riser + Impact = par inseparável.** Riser cria expectativa, Impact entrega. Nunca Impact sem Riser (fica abrupto).
3. **Whoosh sincroniza com movimento.** Se a transição é slide-right, o whoosh "vai pra direita".
4. **Ticks são sutis.** Se o user percebe conscientemente os ticks, estão altos demais.
5. **Typing casa com velocidade visual.** Se typewriter é 2 frames/char, o click toca a cada 2 frames.
6. **Menos é mais.** Não precisa de som em TUDO. Silêncio relativo (só ambient) tem poder.

### Mapeamento cena → audio

Ao montar o storyboard, cada cena deve ter audio definido:

```
Cena com texto grande entrando (spring/bounce)
  → Riser (antes) + Impact (no frame do spring) + Ambient (background)

Cena com grid de cards aparecendo (stagger)
  → Tick em cada card + Ambient

Cena com typewriter
  → Typing a cada caractere + Ambient

Transição entre cenas
  → Whoosh sincronizado com a transição visual

Cena final (CTA)
  → Impact suave no título + Ambient com fade-out
```

## Geração: Script de síntese

O vídeo pode usar audio de 2 formas:
1. **Arquivos prontos** — royalty-free de Pixabay, Mixkit, YouTube Audio Library
2. **Gerados por código** — script Node.js que sintetiza WAV puro (zero deps)

### Quando gerar por código

- Projeto sem assets externos (proof-of-concept, demo)
- Controle preciso de parâmetros (freq, duração, envelope)
- Demonstração didática (o curso mostra que até audio é código)
- Iteração rápida (muda parâmetro, roda de novo)

### O gerador: `generate-audio.mjs`

Criar na raiz do projeto Remotion. Estrutura:

```javascript
// DSP utils: encodeWav, lpf, hpf, reverb, adsr, noise, normalize
// 6 geradores: generateAmbient, generateRiser, generateImpact, generateWhoosh, generateTick, generateTyping
// Cada um retorna Float64Array com samples
// Output: public/*.wav
```

**Parâmetros-chave por categoria:**

| Categoria | Parâmetros ajustáveis | Efeito no som |
|-----------|----------------------|---------------|
| Ambient | `freqs[]` (chord), `durationSec`, `lfoRate`, `lpfCutoff` | Muda tom/clima/duração |
| Riser | `startFreq`, `endFreq`, `durationSec` | Mais/menos tensão, mais/menos longo |
| Impact | `baseFreq`, `pitchDrop`, `decayRate` | Mais grave/agudo, mais/menos punchy |
| Whoosh | `freqRange`, `peakPosition`, `durationSec` | Direção/velocidade do sweep |
| Tick | `freq`, `durationSec` | Mais agudo/grave, mais/menos audível |
| Typing | `attackRate`, `bodyFreq`, `thudFreq` | Mais mecânico/suave |

## Workflow: Loop iterativo com humano

**CRÍTICO: Audio é subjetivo. O agente NUNCA assume que o som ficou bom.**

### Fluxo obrigatório

```
1. Gerar todos os 6 arquivos WAV
2. Integrar no IntroVideo.tsx com volumes/timing da tabela
3. Render rápido (--crf 28 pra ser rápido)
4. Abrir pro user ouvir
5. PERGUNTAR: "Ouve e me diz:"
   - Ambient: "O clima tá bom? Quer mais grave/agudo/etéreo?"
   - Riser: "A tensão antes do reveal funciona? Mais longo/curto?"
   - Impact: "O hit tá punchy? Mais grave? Mais suave?"
   - Whoosh: "As transições combinam com o visual?"
   - Ticks: "Volume ok? Ouviu ou nem percebeu?"
   - Typing: "Mecânico demais? Suave demais?"
   - Geral: "Algum som irritante? Falta algo? Volume geral?"
6. Ajustar parâmetros do generate-audio.mjs conforme feedback
7. Regenerar WAVs → re-render → re-ouvir
8. Repetir até aprovação
```

### Vocabulário do user → Parâmetros

Quando o user pede ajustes, traduzir pra parâmetros:

| O user diz | Categoria afetada | O que mudar |
|------------|-------------------|-------------|
| "mais grave" | Qualquer | Diminuir frequências base |
| "mais agudo" | Qualquer | Aumentar frequências base |
| "mais suave" | Qualquer | Aumentar decay, diminuir volume |
| "mais punchy" | Impact | Diminuir decay, aumentar transiente |
| "mais tensão" | Riser | Aumentar range de freq, mais longo |
| "irritante" | Tick/Typing | Diminuir freq (soa "duro" quando muito agudo) |
| "não ouço" | Tick/Typing | Aumentar volume, subir freq |
| "genérico/feio" | Ambient | Trocar chord (menor pra drama, maior pra upbeat) |
| "muito barulho" | Geral | Abaixar volumes, remover ticks redundantes |
| "vazio" | Geral | Adicionar mais ticks, aumentar ambient |
| "robótico" | Typing | Adicionar variação random no pitch/timing |
| "metal" | Impact | Mais high-freq no transiente |
| "abafado" | Qualquer | Subir cutoff do lowpass filter |

### Preview rápido vs render final

- **Iteração de audio:** usar `--crf 28` (render rápido, ~5s)
- **Render final (audio aprovado):** usar `--crf 18` (qualidade alta)

O loop de audio pode ter 3-5 iterações — é normal. NÃO pular pro render final sem aprovação explícita.

## Integração no Remotion

### Estrutura do audio layer

```tsx
<AbsoluteFill>
  {/* Visual layer */}
  <TransitionSeries>...</TransitionSeries>

  {/* Audio layer */}
  {/* 1. Ambient — full duration */}
  <Audio src={staticFile("ambient.wav")} volume={volumeCurve} />

  {/* 2. Riser — antes do reveal */}
  <Sequence from={revealFrame - riserDuration} durationInFrames={riserDuration}>
    <Audio src={staticFile("riser.wav")} volume={riserCurve} />
  </Sequence>

  {/* 3. Impact — no frame exato */}
  <Sequence from={revealFrame} durationInFrames={impactDuration}>
    <Audio src={staticFile("impact.wav")} volume={0.5} />
  </Sequence>

  {/* 4. Whoosh — em cada transição */}
  {transitionFrames.map(f => (
    <Sequence key={f} from={f} durationInFrames={whooshDuration}>
      <Audio src={staticFile("whoosh.wav")} volume={0.4} />
    </Sequence>
  ))}

  {/* 5. Ticks — em elementos UI */}
  {tickFrames.map(f => (
    <Sequence key={f} from={f} durationInFrames={3}>
      <Audio src={staticFile("tick.wav")} volume={0.2} />
    </Sequence>
  ))}

  {/* 6. Typing — sincronizado com typewriter */}
  {typingFrames.map(f => (
    <Sequence key={f} from={f} durationInFrames={2}>
      <Audio src={staticFile("typing.wav")} volume={0.2} />
    </Sequence>
  ))}
</AbsoluteFill>
```

### Volume curves

**Ambient** deve SEMPRE ter fade-in (2-3s) e fade-out (2-3s):
```tsx
volume={(f) => {
  const fadeIn = interpolate(f, [0, 2*fps], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(f, [total - 3*fps, total], [1, 0], { extrapolateLeft: "clamp" });
  return fadeIn * fadeOut * 0.25;
}}
```

**Riser** deve ter crescendo (volume sobe junto com frequência):
```tsx
volume={(f) => interpolate(f, [0, riserDuration], [0.15, 0.6], { extrapolateRight: "clamp" })}
```
