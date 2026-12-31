#!/usr/bin/env bash
set -e
mkdir -p public/models
base="https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models"
for f in hi-mr-ur.tzf.gz en-ru-uk.tzf.gz silero_vad.onnx.gz tinypar.tpar.gz tinylid.bin.gz; do
  if [ ! -s "public/models/$f" ]; then curl -L --fail -o "public/models/$f" "$base/$f"; fi
done
ls -lh public/models
for f in tinyasr.wasm tinyasr-mt.wasm tinyasr-relaxed.wasm tinyasr-mt-relaxed.wasm; do
  if [ ! -s "public/$f" ]; then curl -L --fail -o "public/$f" "https://dkaraush.github.io/tinyasr/web/$f" || curl -L --fail -o "public/$f" "https://raw.githubusercontent.com/dkaraush/tinyasr/main/web/$f"; fi
done
