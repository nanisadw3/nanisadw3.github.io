---
title: Xerebro — operations agent
summary: AI agent in production over the daily reports of Mexico's National Refining System. It decides what to look up, checks throughput figures and answers citing its source.
order: 2
featured: true
caseStudy: true
image: ../../../assets/projects/xerebro.jpg
imageAlt: Xerebro answering how the Tula refinery operated, with a per-unit summary and its failures
tags: [Agents, RAG, Qdrant, Flask]
live: xerebro
liveSite:
  url: https://inaki-vpn.asuscomm.com/
  label: inaki-vpn.asuscomm.com
  text: "Xerebro in production. Access requires an account because it's an internal system; the screenshot shows a real query."
---

## Problem

The refineries of Mexico's National Refining System produce operational reports every day:
throughput, equipment failures, shutdowns and start-ups. The information exists, but finding out
"what happened to pump P-101 at Salina Cruz on August 15" means opening and reading reports one by
one. And an AI answer with no source is useless in an operational setting: it has to be verifiable.

## From RAG to agent

Xerebro started as a RAG: it took the question, searched for similar chunks and handed them to the
model. That works for "what happened at Tula yesterday?", but not for "which unit went down most
this month, and why?". Counting and averaging over loose chunks gives confident, wrong answers.

Since December 2026 it has been an agent: the model decides what to look up, reads the result and
looks again until it can answer. It has six tools:

- **Daily report:** what one refinery's report says on a given date.
- **Figures:** averages, maximums and totals, already calculated.
- **Shutdowns and restarts:** every outage, counted, with its date and cause.
- **Unit status:** how many units are running or down, and which ones.
- **Crude drops:** the days when throughput fell.
- **Report search:** the original semantic search, for everything else.

Code does the arithmetic over every report; the model doesn't.

## How I keep it from making things up

1. **No lookup, no answer.** If the model replies without using a tool, that reply is discarded.
2. **Throughput figures are checked.** Before the answer is shown, code looks for each throughput
   figure in what the agent read. If one is missing, the agent is asked to fix it.
3. **It has limits.** Up to six steps, fourteen lookups and 75 seconds per question.
4. **There's a fallback.** If the agent can't reach an answer backed by data, the original RAG
   replies. Charts, forecasts and definitions also go that way.
5. **It shows its work.** Every agent answer comes with a "How I found out" section listing the
   lookups it made and the reports it read.

## Architecture

- **Models:** a cascade of Gemini, Groq and NVIDIA NIM for the agent. If one fails or runs out of
  quota, the next picks up the same conversation without losing what was already looked up.
- **Retrieval:** Qdrant with date, refinery and equipment filters, and natural-language dates
  ("yesterday", "on Monday") parsed by code.
- **Application:** Flask with SSE streaming, sessions, per-user history backed up to AWS S3, and
  questions about attached PDFs.
- **Security:** rate limiting, lockout after failed logins and bot filtering.
- **Operations:** Docker, Gunicorn and Nginx with TLS on Linux. Every change passes the tests
  before it's deployed.

## How I know it works

- **Over 1,400 automated tests** run before every deployment.
- **A 30-question exam** with answers audited against the original PDFs, graded by code.
- **A log of every question:** what answered it, how long it took and whether it helped, with
  thumbs up or down from users.

## Stack

Python, Flask, Qdrant, Gemini, Groq, NVIDIA NIM, SQLite, AWS S3, Docker, Gunicorn, Nginx, Linux.

The code is private because it's an internal system; happy to walk through it in an interview.
I tell the story of how it got here [on the blog](/en/blog/de-servicio-social-a-agente/).
