# Fase 4 — Polish

Adiciona transições entre cenas, audio, e ajusta timing global. Output: composição final polida.

## 1. Transições entre cenas

Substituir `<Sequence>` chain por `<TransitionSeries>` (ver remotion-video-toolkit `rules/transitions.md`).

### Tipos disponíveis

```tsx
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
```

### Padrão recomendado

- **Entre cenas normais:** `fade()` com 15 frames (~0.5s a 30fps)
- **Entre seções temáticas:** `slide({ direction: "from-right" })`
- **Momento dramático:** `wipe()`
- **Consistência:** máximo 2 tipos de transição por vídeo

### Estrutura

```tsx
<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={90}>
    <TitleScene />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: 15 })}
  />
  <TransitionSeries.Sequence durationInFrames={120}>
    <FeaturesScene />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

## 2. Audio

**Se a Fase 4 (Sound Design) já foi feita:** o audio já está integrado e aprovado. Aqui só verificar sincronização final com as transições.

**Se pulou Sound Design:** consultar `rules/06-sound-design.md` e executar o workflow completo agora. Audio NÃO é opcional — é 50% da experiência.

### Verificação de sincronia

Após adicionar TransitionSeries, recalcular os frames de cada transição (overlaps mudam timing) e atualizar os `<Sequence from={}>` do audio layer. Frames errados = audio fora de sincronia.

### Fontes de audio

1. **Gerado por código** — `generate-audio.mjs` (ver `rules/06-sound-design.md`)
2. **Royalty-free** — Pixabay, Mixkit, YouTube Audio Library
3. **Ambos** — gerar SFX por código + background music royalty-free

## 3. Timing global

### Checklist

- [ ] Duração total bate com o brief?
- [ ] Nenhuma cena rápida demais (< 1s sem propósito)?
- [ ] Nenhuma cena lenta demais (> 5s sem movimento)?
- [ ] Transições não comem tempo útil das cenas?
- [ ] Texto legível (mínimo 2s na tela)?
- [ ] Audio sincronizado com momentos-chave?

### Ajustes comuns

- **Cena rápida demais:** aumentar `durationInFrames`
- **Transição brusca:** adicionar 15-30 frames de "respiro" (hold estático)
- **Texto some rápido:** aumentar extrapolate range do opacity

## 4. Preview final

Pedir pro aluno ver a composição principal completa:
"Roda `npm start`, seleciona a composição principal, e assiste do início ao fim. Algo precisa ajustar?"

## Próximo passo

Composição polida e aprovada → Fase 5 (Render).
