---
title: Así tiembla México
summary: Una red neuronal que entrené desde cero escucha en vivo un sismómetro de Ciudad Universitaria desde una Raspberry Pi. Un mapa 3D muestra cada sismo a su profundidad real y te deja escucharlo.
order: 3.5
featured: true
caseStudy: true
image: ../../../assets/projects/sismos.jpg
imageAlt: Mapa 3D de México con los sismos del último año a su profundidad real, filtros y lista de sismos recientes
tags: [PyTorch, Señales en vivo, Raspberry Pi, three.js]
metric: 63 de 64 sismos reconocidos a menos de 500 km
liveSite:
  url: https://sismos.inakisobera.me/
  label: sismos.inakisobera.me
  text: "La página en vivo, con datos reales. No es una alerta sísmica: ante un sismo, sigue los avisos oficiales."
links:
  github: https://github.com/nanisadw3/asi-tiembla-mexico
  video: https://youtu.be/20wAMk9Y5WI
repo: asi-tiembla-mexico
---

## Problema

En México tiembla todos los días, pero casi todo lo que vemos es una lista de magnitudes. Hay
sismómetros que comparten su señal en internet, y casi nadie la ha visto ni escuchado. Quería
acercarla a cualquiera y, de paso, responder una pregunta: ¿qué tanto puede reconocer una IA
pequeña, con una sola estación y en una Raspberry Pi?

## Solución

Una página en la que puedes:

- **Ver** los sismos en un mapa 3D, a su profundidad real, con filtros por ciudad, periodo,
  profundidad y magnitud.
- **Escuchar** cómo llegó cada sismo a Ciudad Universitaria, a partir de la señal del sismómetro.
- **Seguir la señal en vivo**, con varios segundos de retraso, y lo que opina la IA cada cinco segundos.
- **Comparar** lo que la IA reconoció con lo que reportan los catálogos sísmicos, incluidos sus errores.

## Arquitectura

- **Señal:** estación UNM de la red GEOSCOPE, 20 muestras por segundo en tres direcciones, recibida
  por SeedLink.
- **Modelo:** tres redes convolucionales de unos 70 mil parámetros cada una, promediadas. Revisan
  los últimos dos minutos de señal y deciden si parece un sismo.
- **Servidor:** FastAPI en una Raspberry Pi 4, publicado con un túnel de Cloudflare. No usa ninguna
  API de IA de pago.
- **Página:** JavaScript y three.js, con relieve y placas tectónicas de fuentes públicas.

## Cómo sé que funciona

Entrené con sismos de 2012 a 2024, ajusté con 2025 y examiné con 2026, que el modelo nunca vio:

- **A menos de 500 km de la capital:** reconoció 63 de 64 sismos.
- **En todo el examen, hasta 900 km:** 149 de 340. A mayor distancia, muchos llegan tan débiles que
  se pierden en el ruido de la ciudad.
- **Avisos sin sismo en el catálogo:** 13 en 10 días completos de señal; algunos podrían ser
  temblores pequeños.
- **En la Raspberry Pi:** cada revisión tarda unos 26 milisegundos.

## Límites

Con una sola estación, la IA puede decir que tembló, pero no dónde ni de qué magnitud: esos datos
vienen de los reportes sísmicos. **No es una alerta sísmica** y no sirve para prevenir.

## Stack

Python, PyTorch, ObsPy, FastAPI, JavaScript, three.js, Vite, Cloudflare Tunnel, Raspberry Pi.

Señal: GEOSCOPE, IPGP y EOST (CC BY 4.0). Sismos: Servicio Sismológico Nacional, UNAM, y USGS.
Proyecto independiente y sin fines de lucro; no pertenece al SSN ni a la UNAM.
