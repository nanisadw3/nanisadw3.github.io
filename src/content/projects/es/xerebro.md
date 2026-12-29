---
title: Xerebro — agente operativo
summary: Agente de IA en producción sobre los reportes diarios del Sistema Nacional de Refinación. Decide qué consultar, comprueba las cifras de carga y contesta citando la fuente.
order: 2
featured: true
caseStudy: true
image: ../../../assets/projects/xerebro.jpg
imageAlt: Xerebro respondiendo cómo operó la refinería de Tula, con el resumen por planta y sus fallas
tags: [Agentes, RAG, Qdrant, Flask]
live: xerebro
liveSite:
  url: https://inaki-vpn.asuscomm.com/
  label: inaki-vpn.asuscomm.com
  text: "Xerebro en producción. El acceso requiere cuenta porque es un sistema interno; la captura muestra una consulta real."
---

## Problema

Las refinerías del Sistema Nacional de Refinación generan reportes operativos todos los días:
cargas procesadas, fallas de equipo, paros y arranques. La información existe, pero encontrar
"qué pasó con la bomba P-101 de Salina Cruz el 15 de agosto" significa abrir y leer reportes uno
por uno. Y una respuesta de IA sin fuente no sirve en un entorno operativo: hay que poder
comprobarla.

## De RAG a agente

Xerebro nació como un RAG: recibía la pregunta, buscaba fragmentos parecidos y se los daba al
modelo. Eso funciona para "¿qué pasó ayer en Tula?", pero no para "¿qué planta paró más este mes y
por qué?". Contar y promediar sobre fragmentos sueltos da respuestas seguras y equivocadas.

Desde diciembre de 2026 es un agente: el modelo decide qué consultar, lee el resultado y vuelve a
consultar hasta que puede contestar. Tiene seis herramientas:

- **Reporte del día:** lo que dice el reporte de una refinería en una fecha.
- **Cifras:** promedios, máximos y totales, ya calculados.
- **Paros y regresos:** cada salida de operación, contada, con su fecha y su causa.
- **Estado de plantas:** cuántas y cuáles están operando o fuera de operación.
- **Bajas de crudo:** los días en que cayó la carga.
- **Búsqueda en los reportes:** la búsqueda semántica de siempre, para lo demás.

Las cuentas las hace el código sobre todos los reportes, no el modelo.

## Cómo evito que invente

1. **Sin consulta no hay respuesta.** Si el modelo contesta sin haber usado una herramienta, esa
   respuesta se descarta.
2. **Las cifras de carga se comprueban.** Antes de mostrar la respuesta, el código busca cada carga
   en lo que el agente consultó. Si una no aparece, le pide que la corrija.
3. **Tiene límites.** Hasta seis pasos, catorce consultas y 75 segundos por pregunta.
4. **Hay respaldo.** Si el agente no llega a una respuesta con datos, contesta el RAG de siempre.
   También le tocan a ese camino las gráficas, los pronósticos y los conceptos.
5. **Enseña su trabajo.** Cada respuesta del agente trae "Cómo lo averigüé", con las consultas que
   hizo y los reportes que leyó.

## Arquitectura

- **Modelos:** una cascada de Gemini, Groq y NVIDIA NIM para el agente. Si uno falla o se queda sin
  cuota, el siguiente retoma la misma conversación sin perder lo ya consultado.
- **Recuperación:** Qdrant con filtros de fecha, refinería y equipo, y fechas en lenguaje natural
  ("ayer", "el lunes") interpretadas por código.
- **Aplicación:** Flask con streaming por SSE, sesiones, historial por usuario respaldado en AWS S3
  y preguntas sobre PDF adjuntos.
- **Seguridad:** límite de peticiones, bloqueo por intentos fallidos y filtros para bots.
- **Operación:** Docker, Gunicorn y Nginx con TLS en Linux. Cada cambio pasa las pruebas antes de
  desplegarse.

## Cómo sé que funciona

- **Más de 1,400 pruebas automatizadas** corren antes de cada despliegue.
- **Un examen de 30 preguntas** con respuestas auditadas contra los PDF originales, calificado por
  código.
- **Un registro de cada pregunta:** quién la contestó, cuánto tardó y si sirvió, con pulgares
  arriba o abajo de los usuarios.

## Stack

Python, Flask, Qdrant, Gemini, Groq, NVIDIA NIM, SQLite, AWS S3, Docker, Gunicorn, Nginx, Linux.

El código es privado por tratarse de un sistema interno; con gusto lo explico en una entrevista.
Cuento cómo llegué hasta aquí en [el blog](/blog/de-servicio-social-a-agente/).
