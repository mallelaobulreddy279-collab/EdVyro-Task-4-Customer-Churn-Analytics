#!/usr/bin/env bash
# Rebuilds every number, chart and the dashboard, then checks the headline figures.
set -e
python3 src/analysis.py > /dev/null
python3 src/build_dashboard.py
python3 tests/test_numbers.py
echo "Done. Open index.html. (To rebuild the slides: node src/build_deck.js)"
