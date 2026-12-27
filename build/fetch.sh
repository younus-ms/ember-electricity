#!/usr/bin/env bash
# Re-download Ember's yearly electricity data and check it is the same file the
# snapshot was built from. Ember publishes this file under CC BY 4.0.
#
#   bash build/fetch.sh
#
set -euo pipefail
cd "$(dirname "$0")/.."

CSV_URL="https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_yearly_global.csv"
PDF_URL="https://files.ember-energy.org/public-downloads/ember_electricity_data_methodology.pdf"
EXPECTED_SHA="130295933e12e7918c64a998b71aef07e7c139d470b1c0f520a937a1767b3f81"

mkdir -p data
echo "Fetching $CSV_URL"
curl -sS -L --max-time 300 "$CSV_URL" -o data/release_generation_yearly_global.csv
echo "Fetching $PDF_URL"
curl -sS -L --max-time 120 "$PDF_URL" -o data/ember_electricity_data_methodology.pdf

GOT_SHA="$(sha256sum data/release_generation_yearly_global.csv | cut -d' ' -f1)"
echo "sha256: $GOT_SHA"
if [ "$GOT_SHA" = "$EXPECTED_SHA" ]; then
  echo "Fingerprint matches the snapshot in this package."
else
  echo "WARNING: Ember has published a newer file. The snapshot here was built from:"
  echo "  $EXPECTED_SHA"
  echo "Rebuild with build/snapshot.py if you want the newer data, then re-run build/verify.py."
fi
