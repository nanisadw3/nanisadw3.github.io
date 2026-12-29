---
title: Terminé mi servicio social en PEMEX y Xerebro ya es un agente
description: Seis meses, 370 commits y un RAG que aprendió a decidir qué consultar. Lo que cambió, el error que casi no veo y lo que sigue.
date: 2026-12-28
tags: [PEMEX, Agentes, RAG]
---

El 1 de diciembre de 2026 terminé mi servicio social en PEMEX. Entré el 1 de junio, y el 25 de ese
mes hice el [primer commit de Xerebro](/blog/asi-empezo-xerebro/), el asistente que contesta
preguntas sobre los reportes diarios de las siete refinerías. Hoy el repo tiene **370 commits** y
Xerebro ya no es solo un RAG: es un agente.

## Dónde se quedaba corto el RAG

Un RAG hace siempre lo mismo: recibe la pregunta, busca los fragmentos más parecidos y se los pasa
al modelo. Para "¿qué pasó ayer en la planta?" va muy bien.

El problema son las preguntas como "¿qué planta paró más este mes?". Ahí no hay que encontrar un
fragmento, hay que **contar**, y contar sobre pedazos sueltos sale mal. Me pasó: pregunté qué
refinería tenía más plantas fuera de operación y me contestó, muy seguro, la que no era. Estaba
contando sobre fragmentos recortados en lugar de la tabla completa.

## Qué cambió

Ahora el modelo no recibe todo masticado. Tiene seis herramientas (leer el reporte de un día, sacar
cifras, contar paros, ver el estado de las plantas, encontrar bajas de crudo y buscar en el texto) y
él decide cuáles usar. Consulta, lee lo que le regresó y, si no le alcanza, vuelve a consultar.

Dos reglas hacen la diferencia:

- **Las cuentas las hace el código.** El modelo pide "los paros del mes" y recibe el número ya
  contado sobre todos los reportes.
- **Las cargas se comprueban.** Antes de enseñar la respuesta, el código revisa que cada cifra de
  carga aparezca en lo que consultó. Si una no aparece, le toca corregir.

Y si el agente no logra una respuesta con datos, contesta el RAG de siempre. Nadie se queda peor
que antes.

## El agente que nadie estaba usando

El 27 de diciembre lo subí a producción. Las pruebas pasaban y el examen también lo usaba.

Unas horas después me di cuenta de que **en la página el agente nunca había contestado nada**. El
código pedía el perfil "técnico" y la página manda "experto". Como el respaldo funcionaba tan bien,
no se notaba: el RAG viejo contestaba y todo parecía normal.

De ahí salieron dos cosas. El examen ahora manda exactamente lo mismo que manda la página, y cada
pregunta queda registrada con quién la contestó, cuánto tardó y, si el agente no pudo, por qué. Un
respaldo que funciona en silencio también esconde errores.

## Lo que me llevo

Cuando empecé creía que lo difícil era el modelo. Casi todo el trabajo estuvo en otro lado: en
fechas, en reportes que escriben lo mismo de cinco maneras y en comprobar que la respuesta sea
cierta. El proyecto pasa hoy más de 1,400 pruebas antes de cada despliegue.

También me llevo una [carta de recomendación](/#recomendacion) de la gerencia, que me recomienda
"ampliamente por su responsabilidad, disposición y calidad profesional".

## Lo que sigue

Me propusieron continuar, así que el **4 de enero de 2027** regreso a PEMEX como Profesionista en
Formación, mientras termino de titularme.

Si quieres ver cómo está hecho por dentro, lo explico en
[el caso de estudio](/proyectos/xerebro/).
