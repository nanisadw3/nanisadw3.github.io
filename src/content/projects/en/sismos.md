---
title: How Mexico Shakes
summary: A neural network I trained from scratch listens live to a seismometer in Mexico City from a Raspberry Pi. A 3D map shows each earthquake at its real depth and lets you hear it.
order: 3.5
featured: true
caseStudy: true
image: ../../../assets/projects/sismos.jpg
imageAlt: 3D map of Mexico with the past year's earthquakes at their real depth, filters and a list of recent earthquakes
tags: [PyTorch, Live signals, Raspberry Pi, three.js]
metric: 63 of 64 earthquakes within 500 km recognized
liveSite:
  url: https://sismos.inakisobera.me/
  label: sismos.inakisobera.me
  text: "The live page (in Spanish), with real data. It is not an earthquake alert: in an earthquake, follow official warnings."
links:
  github: https://github.com/nanisadw3/asi-tiembla-mexico
  video: https://youtu.be/20wAMk9Y5WI
repo: asi-tiembla-mexico
---

## Problem

The ground shakes every day in Mexico, but most of what we see is a list of magnitudes. Some
seismometers share their signal online, and hardly anyone has seen or heard it. I wanted to bring it
to everyone and answer a question along the way: how much can a small AI recognize with a single
station, running on a Raspberry Pi?

## Solution

A page (in Spanish) where you can:

- **See** earthquakes on a 3D map at their real depth, filtered by city, period, depth and magnitude.
- **Hear** how each one reached the seismometer in Ciudad Universitaria, Mexico City, from its signal.
- **Follow the live signal**, several seconds behind real time, and the AI's verdict every five seconds.
- **Compare** what the AI recognized with what the seismic catalogs report, mistakes included.

## Architecture

- **Signal:** station UNM of the GEOSCOPE network, 20 samples per second in three directions,
  received over SeedLink.
- **Model:** three convolutional networks of about 70 thousand parameters each, averaged. They check
  the last two minutes of signal and decide whether it looks like an earthquake.
- **Server:** FastAPI on a Raspberry Pi 4, published through a Cloudflare tunnel. It uses no paid AI
  API.
- **Page:** JavaScript and three.js, with terrain and tectonic plates from public sources.

## How I know it works

I trained on earthquakes from 2012 to 2024, tuned on 2025 and tested on 2026, which the model never
saw:

- **Within 500 km of the capital:** it recognized 63 of 64 earthquakes.
- **Across the whole test, up to 900 km:** 149 of 340. From farther away, many arrive so weak that
  they are lost in the city's noise.
- **Detections with no earthquake in the catalog:** 13 in 10 full days of signal; some could be small
  tremors.
- **On the Raspberry Pi:** each check takes about 26 milliseconds.

## Limits

With a single station, the AI can tell that the ground shook, but not where or how strongly: that
comes from the seismic reports. **It is not an earthquake alert** and can't be used as a warning.

## Stack

Python, PyTorch, ObsPy, FastAPI, JavaScript, three.js, Vite, Cloudflare Tunnel, Raspberry Pi.

Signal: GEOSCOPE, IPGP and EOST (CC BY 4.0). Earthquakes: Mexico's National Seismological Service
(SSN), UNAM, and USGS. An independent, non-profit project, not affiliated with the SSN or UNAM.
