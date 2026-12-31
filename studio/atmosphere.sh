#!/bin/bash
set -euo pipefail
g++ -O3 -fopenmp -ffast-math -std=c++17 sky.cpp -o /tmp/marlin-sky
OMP_NUM_THREADS=4 /tmp/marlin-sky > /tmp/marlin.ppm
node_modules/@ffmpeg-installer/linux-x64/ffmpeg -loglevel error -i /tmp/marlin.ppm -q:v 2 -y atmosphere.jpg
