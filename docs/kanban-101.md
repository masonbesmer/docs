---
sidebar_position: 7.6
title: Kanban 101
---

# Kanban 101

New to "kanban"? This page explains the idea in plain terms and shows how it works in our [project tracker](kanban). No experience needed.

## The idea in one picture

Kanban is a **board with columns**. Each piece of work is a **card**. Cards move left to right as work progresses:

| Backlog | Todo | In Progress | Done |
|---|---|---|---|
| Ideas and "someday" | Ready to start | Being worked on now | Finished 🎉 |
| *Automate ice mining* | *Build a refinery* | *Find ice on the moon* | *First small ship* |
| *Find platinum* | *Mine 10,000 iron* | | *Starter base power* |

That's it. Looking at the board tells everyone, without asking, **what's planned, what's happening, and what's finished**.

In Schoty:

| Kanban word | Schoty word |
|---|---|
| Card | **Issue** (e.g. SPACE-12) |
| Column | **Status**: Backlog, To do, In progress, Done (plus Canceled) |
| Board | A project's **Board** page (click the project in the sidebar) |
| Big piece of work ("epic") | An issue with the **Epic** type and **sub-issues** under it, or a **Milestone** |

## The five rules

### 1. Everything goes on the board
If it's work, it's a card. If someone asks "is anyone doing X?", the board should answer.

### 2. Pull, don't push
When you're free, **pick** a card from **Todo**, assign it to yourself, and move it to **In Progress**. Don't hand cards to people. Let them pull work when they have room.

### 3. Limit work in progress
Have **one or two cards In Progress at a time**, no more. Schoty won't stop you, so it's on the honour system. Finishing things beats starting things: ten half-built machines produce nothing, two finished ones do.

### 4. Keep cards small
A good card is done in **one or a few sessions**. If it's bigger, make it a parent issue and break it into **sub-issues**. Each sub-issue moves across the board on its own.

### 5. Keep the board honest
Move your card the moment its state changes. Stopped working on it? Move it back to **Todo** and unassign yourself. Dropping it for good? **Canceled**, not deleted, so we remember why.

## What each column means for us

| Column | Card is here when… | Who moves it |
|---|---|---|
| **Backlog** | It's an idea, or "eventually". Not agreed yet. | Anyone adds; the group promotes to Todo |
| **Todo** | We agree it should happen and it's ready to start. Higher **priority** at the top. | Anyone pulls it to In Progress |
| **In Progress** | Someone is actually working on it (it has an **assignee**). | The assignee |
| **Done** | It's finished. "Done" means it works, not just "mostly built". | The assignee |
| **Canceled** | We decided not to do it. | Anyone, with a comment explaining why |

## Planning bigger goals

Kanban is a steady flow, but you still need goals. Schoty gives you two tools:

- **Milestones** are goals with a target date, like *"Reach orbit"* or *"Map the moon"*. Tag issues with the milestone and watch the progress bar fill.
- **Epics** are one big job (an issue with the **Epic** type) split into steps with **sub-issues**.

A typical flow:

1. **Milestone:** *Reach orbit*
2. **Epic:** *SPACE-20 Build the first space station*
3. **Sub-issues:** *Mine iron*, *Build the frame*, *Add power*. Each one moves across the board on its own.

## A normal session

1. Open **[kanban.latte.cx](https://kanban.latte.cx)**. The first page shows your work in each project; **My work** in the sidebar lists it all by due date.
2. Finish or update anything **In Progress** first.
3. Free? **Pull** the top card from **Todo**, assign yourself, move it to **In Progress**.
4. Done? Move it to **Done** and add a quick comment ("Refinery running, 3 ore types").
5. Had an idea? Add it to **Backlog**. Don't start it yet.

## Quick check-in (optional, 5 minutes)

Every so often, look at the board together:

- **Done:** anything to celebrate?
- **In Progress:** is anything stuck? Who can help?
- **Todo:** is the most important thing at the top?
- **Backlog:** anything that should move to Todo, or be Canceled?

## Glossary

| Term | Meaning |
|---|---|
| **Issue** | One card / piece of work, with an ID like `SPACE-12` |
| **Status** | Which column the issue is in |
| **Assignee** | The one person doing the issue |
| **Priority** | Urgent / High / Medium / Low / No priority |
| **Sub-issue** | A smaller step inside a bigger issue |
| **Milestone** | A goal that many issues count toward |
| **Label** | A free-form tag |
| **WIP** | "Work in progress": what's in the In Progress column |

Ready? Head to **[Projects & tasks](kanban)** to learn the buttons.
