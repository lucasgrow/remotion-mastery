# Fase 5 — Render

Renderiza o vídeo final. Output: .mp4 pronto.

## Render básico

Consultar remotion-video-toolkit `rules/rendering.md`.

```bash
npx remotion render src/index.ts MainVideo out/video.mp4
```

### Opções comuns

```bash
# Qualidade alta (mais lento)
npx remotion render src/index.ts MainVideo out/video.mp4 --codec h264 --crf 18

# Qualidade padrão (bom balanço)
npx remotion render src/index.ts MainVideo out/video.mp4 --codec h264 --crf 23

# Rápido pra testar
npx remotion render src/index.ts MainVideo out/video.mp4 --codec h264 --crf 28 --concurrency 50%
```

### Formatos

| Formato | Flag | Uso |
|---------|------|-----|
| MP4 (H.264) | `--codec h264` | Padrão, compatível com tudo |
| WebM (VP8) | `--codec vp8` | Web |
| ProRes | `--codec prores` | Pós-produção |
| GIF | `--codec gif` | Social, preview |

## Variações com --props

O poder real: renderizar variações sem mudar código.

```bash
# Versão com texto diferente
npx remotion render src/index.ts MainVideo out/v1.mp4 \
  --props '{"title": "Versão A", "color": "#FF6B6B"}'

# Versão com outra cor
npx remotion render src/index.ts MainVideo out/v2.mp4 \
  --props '{"title": "Versão B", "color": "#4ECDC4"}'

# Versão stories (vertical)
npx remotion render src/index.ts MainVideoVertical out/stories.mp4
```

### Sugerir variações

Após render principal, propor ao aluno:
1. **Trocar texto** — outro título, outro CTA
2. **Trocar cores** — versão dark/light, cores da marca
3. **Trocar formato** — landscape → stories → square
4. **Trocar duração** — versão 15s e versão 30s

## Render de stills (thumbnail)

```bash
npx remotion still src/index.ts MainVideo out/thumbnail.png --frame 0
```

Útil pra gerar thumbnail do vídeo.

## Troubleshooting

| Problema | Solução |
|----------|---------|
| Render lento | `--concurrency 50%` ou diminuir resolução pra teste |
| Sem audio no MP4 | Verificar se o codec suporta (h264 sim) |
| Fonte não carrega | Verificar `waitForFont()` ou `ensureFont()` |
| Asset not found | Verificar se tá em `public/` e usando `staticFile()` |
| Out of memory | `--concurrency 25%` ou render por partes |

## Entrega

1. Confirmar que o .mp4 tá ok: "Abre o arquivo e assiste. Tudo certo?"
2. Se sim → parabéns, vídeo pronto!
3. Se não → voltar pra fase relevante (polish, scene builder)

## Bonus: automatizar pra escala

Se o aluno quiser gerar vídeos em lote:
```bash
# Loop com props diferentes
for i in 1 2 3; do
  npx remotion render src/index.ts MainVideo "out/video-$i.mp4" \
    --props "{\"variant\": $i}"
done
```

Pra produção real → ver remotion-video-toolkit `rules/rendering.md` (Node.js API, Lambda, Cloud Run).
