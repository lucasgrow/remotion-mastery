# Fase 2 — Storyboard

Gera roteiro cena-a-cena baseado no brief. Output: storyboard aprovado.

## Processo

### 1. Calcular estrutura

Com base na duração total e tipo de vídeo:

| Duração | Cenas típicas |
|---------|---------------|
| 5s | 1-2 cenas |
| 10s | 2-3 cenas |
| 15s | 3-4 cenas |
| 30s | 5-7 cenas |
| 60s | 8-12 cenas |

### 2. Gerar storyboard

Usar o template em `templates/storyboard.md`. Pra cada cena definir:

- **Número e nome** — ex: "Cena 1: Hook"
- **Duração** — em segundos e frames (fps * segundos)
- **Visual** — o que aparece na tela (texto, imagem, forma, dados)
- **Animação** — como entra, se move, sai (fade, spring, slide, scale)
- **Texto** — conteúdo exato que aparece
- **Transição** — como conecta com a próxima cena (fade, wipe, slide, cut)
- **Audio** — música, efeito sonoro, silêncio

### 3. Validar com timing

Somar duração de todas as cenas. Deve bater com duração do brief.
Considerar overlap de transições (~0.5s cada).

### 4. Apresentar e iterar

Mostrar storyboard completo pro aluno. Usar AskUserQuestion:
"Esse é o plano cena-a-cena. Quer ajustar algo? (mudar ordem, trocar animação, adicionar/remover cena)"

Iterar até aprovação.

## Regras

1. **Cenas curtas > cenas longas.** Máximo 5s por cena pra manter dinâmico.
2. **Primeira cena = hook.** Tem que prender atenção em <1s.
3. **Última cena = CTA ou resolução.** Sempre fechar com algo.
4. **Transições consistentes.** Não misturar 5 tipos diferentes. Escolher 1-2 e manter.
5. **Audio definido por cena.** Cada cena do storyboard DEVE especificar quais das 6 categorias de som se aplicam (ambient, riser, impact, whoosh, tick, typing). Ver `rules/06-sound-design.md` pra taxonomia completa e regras de combinação. Isso não é "depois" — é agora.

## Referências de animação

Ao descrever animações, mapear pra conceitos Remotion (remotion-video-toolkit):
- "fade in" → `interpolate(frame, [0, fps], [0, 1])` — ver `rules/animations.md`
- "spring/bounce" → `spring({ frame, fps })` — ver `rules/timing.md`
- "slide da esquerda" → `interpolate` no translateX — ver `rules/animations.md`
- "typewriter" → ver `rules/text-animations.md`
- "transição fade" → `TransitionSeries` + `fade()` — ver `rules/transitions.md`

## Próximo passo

Storyboard aprovado → Fase 3 (Scene Builder).
