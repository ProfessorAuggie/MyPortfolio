#!/usr/bin/env bash
# Simple image optimization/resizing helper for the portfolio
# Usage: ./scripts/optimize-images.sh assets/images/Vaibhav.jpeg

set -euo pipefail

INFILE="$1"
OUTDIR="$(dirname "$INFILE")"

if ! command -v convert >/dev/null 2>&1; then
  echo "Error: ImageMagick 'convert' is required but not found. Install with 'sudo apt install imagemagick'" >&2
  exit 2
fi

SIZES=(320 640 1280)

echo "Optimizing $INFILE -> $OUTDIR"

for s in "${SIZES[@]}"; do
  out_jpg="$OUTDIR/$(basename "$INFILE" | sed -E 's/\.[^.]+$//')-${s}.jpg"
  echo " - creating $out_jpg"
  convert "$INFILE" -resize ${s}x${s}\> -strip -interlace Plane -quality 85 "$out_jpg"

  if command -v cwebp >/dev/null 2>&1; then
    out_webp="$OUTDIR/$(basename "$INFILE" | sed -E 's/\.[^.]+$//')-${s}.webp"
    echo " - creating $out_webp"
    cwebp -q 85 "$out_jpg" -o "$out_webp" >/dev/null
  else
    echo "   (cwebp not found; skipping WebP for size $s)"
  fi
done

echo "Done. You can now commit the generated files in $OUTDIR and they will be used by the responsive <picture> markup." 
