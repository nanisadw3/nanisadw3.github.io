---
title: I finished my social service at PEMEX, and Xerebro is now an agent
description: Six months, 370 commits and a RAG that learned to decide what to look up. What changed, the bug I almost missed and what comes next.
date: 2026-12-28
tags: [PEMEX, Agents, RAG]
---

On December 1, 2026 I finished my social service at PEMEX, the work placement Mexican students
complete to get their degree. I started on June 1, and on the 25th I made the
[first commit to Xerebro](/en/blog/asi-empezo-xerebro/), the assistant that answers questions about
the daily reports of seven refineries. Today the repo has **370 commits**, and Xerebro is no longer
just a RAG: it's an agent.

## Where the RAG fell short

A RAG always does the same thing: it takes the question, finds the most similar chunks and passes
them to the model. For "what happened at the plant yesterday?" that works very well.

The trouble is questions like "which unit went down most this month?". You don't need to find a
chunk, you need to **count**, and counting over loose pieces goes wrong. It happened to me: I asked
which refinery had the most units down and it named, very confidently, the wrong one. It was
counting from trimmed chunks instead of the full table.

## What changed

The model no longer gets everything pre-chewed. It has six tools (read a day's report, get figures,
count shutdowns, check unit status, find crude drops and search the text) and decides which to use.
It looks something up, reads what came back and, if that isn't enough, looks again.

Two rules make the difference:

- **Code does the counting.** The model asks for "this month's shutdowns" and gets a number already
  counted over every report.
- **Throughput figures are checked.** Before the answer is shown, code verifies that each
  throughput figure appears in what was looked up. If one doesn't, the model has to fix it.

And if the agent can't get to an answer backed by data, the original RAG replies. Nobody ends up
worse off than before.

## The agent nobody was using

On December 27 I shipped it to production. The tests passed, and the exam was using it too.

A few hours later I realized that **on the actual page the agent had never answered anything**. The
code expected the "technical" profile and the page sends "expert". The fallback worked so well that
it didn't show: the old RAG answered and everything looked normal.

Two things came out of that. The exam now sends exactly what the page sends, and every question is
logged with what answered it, how long it took and, if the agent couldn't, why. A fallback that
works silently also hides bugs.

## What I'm taking with me

When I started I thought the model was the hard part. Almost all the work was elsewhere: in dates,
in reports that write the same thing five different ways, and in checking that the answer is true.
Today the project passes over 1,400 tests before every deployment.

I'm also taking a [recommendation letter](/en/#recomendacion) from my manager's office, with a
strong recommendation for responsibility, willingness and professional quality.

## What comes next

They asked me to stay on, so on **January 4, 2027** I go back to PEMEX as a Professional in
Training while I finish getting my degree.

If you want to see how it works inside, I explain it in
[the case study](/en/projects/xerebro/).
