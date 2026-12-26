---
sidebar_position: 7.5
title: Projects & tasks
---

# Projects & tasks (Schoty)

**Website:** [kanban.latte.cx](https://kanban.latte.cx)

Schoty is where we plan projects and keep track of who's doing what. Every piece of work is an **issue** that moves across a board from "not started" to "done".

New to boards and cards? Read **[Kanban 101](kanban-101)** first. It explains the ideas in five minutes.

:::tip Schoty got a new look (December 2026)
If you used Schoty before, here is what moved:

- The page you land on now shows **your own work first**, project by project.
- The sidebar is **one column**. The thin strip of icons that sat beside it is gone, and everything it held is now in the sidebar.
- A project's **Board · Issues · Epics · Milestones** are now listed **under the project in the sidebar**.
- Notifications live in **Inbox** in the sidebar.
- Lists of issues are **grouped by status**, with two lines per issue.

If the page looks broken or blank right after the update, **reload it**.
:::

:::note We moved from Huly to Schoty (December 2026)
kanban.latte.cx opens **Schoty**. The old Huly tracker is still at kanban-old.latte.cx, **at home only**, if you need to look something up. New work goes in Schoty.
:::

## Getting in

### The first time

1. Ask the admin for access. They'll turn on Schoty for your [latte.cx account](account) and add you to our workspace.
2. Go to [kanban.latte.cx](https://kanban.latte.cx) and click **Continue with Authentik**. It means "sign in with your latte.cx account".
3. Sign in as usual. Schoty makes your account the first time.

If you see no projects, you haven't been added to the workspace or project yet. Ask the admin.

### After that

Go to [kanban.latte.cx](https://kanban.latte.cx) and click **Continue with Authentik**. It works at home and away.

There's no separate Schoty password. To change your password, use [your account page](account#change-your-password).

## Finding your way around

### The first page: your projects

After you sign in you see **Projects**. Under **Where your work is**, each project that has issues assigned to you gets a box with:

- how many issues are **assigned to you**, and how many are **overdue**;
- the three with the nearest due dates. Click one to open it;
- a link to the rest in **My work**.

Projects with nothing assigned to you are listed under **Other projects**. Click a project's name to open it.

### The sidebar

The sidebar is on the left. From top to bottom:

| Item | What it is |
|---|---|
| **New issue** | Makes a new issue from anywhere |
| **My work** | Your issues by due date: overdue, due today, the next 7 days, later. Start your day here |
| **Inbox** | Your notifications. A number next to it means unread ones |
| **My issues** | Everything assigned to you, across all projects |
| **All issues** | Every issue in every project you can see |
| **All projects** | The first page again |
| **Labels** | The tags used on issues |
| **Your projects** | Each project. **Click a project** to show its pages: **Board**, **Issues**, **Epics**, **Milestones**, and any saved views |
| **Views** | Saved boards and lists that span more than one project |
| **Your name** (at the bottom) | Light or dark theme, your account page, and **Sign out** |

You'll also see **Approvals**, **Agents** and **Dashboards**. Most people don't need them day to day.

You only see the projects you've been added to. Ask the admin if a project is missing.

The **☰** button at the top left hides the sidebar and brings it back.

### Search

The **search box** at the top finds issues, projects and people. Click it, or press **Ctrl K** (**⌘ K** on a Mac).

### Issue IDs

Every issue gets an ID from its project key, like **SPACE-12**. Use the ID when you talk about an issue. Typing it in a description or comment links to it.

## Issues

An issue is one piece of work: "Build the first refinery", "Find ice on the moon", and so on.

### Creating an issue

1. Click **New issue**.
2. Pick the **project** and write a short **title** that starts with a verb ("Build…", "Find…", "Automate…").
3. Optionally add a **description**: what "done" looks like, links, screenshots.
4. Set the fields below as needed, then click **Create issue**.

| Field | Use it for |
|---|---|
| **Type** | What kind of work it is, for example Task, Bug or Epic |
| **Priority** | **Urgent**, **High**, **Medium**, **Low**, or **No priority** |
| **Assignees** | Who's doing it. Leave empty if nobody has picked it up yet |
| **Labels** | Free tags like `power`, `mining`, `blocked-on-materials` |
| **Milestone** | Which goal it counts toward (e.g. "Reach orbit") |
| **Due date** | Only if there's a real deadline |
| **Parent** | The bigger issue this one is a step of, if any |

New issues start in **Backlog**. Change the status later on the issue, or by moving its card on the board.

### Statuses: the columns on the board

| Status | Meaning |
|---|---|
| **Backlog** | An idea or "someday" task. Nobody's committed to it yet |
| **To do** | Agreed and ready. Next up to be picked |
| **In progress** | Someone is actively working on it right now |
| **Done** | Finished |
| **Canceled** | Not doing it after all. Keep it for the record instead of deleting |

### Opening and changing an issue

Click an issue anywhere to open it. The title, description and comments are on the left. **Status**, **Priority**, **Assignees**, **Labels**, **Milestone** and the dates are in the column on the right. Click any of them to change it.

### The board

Open a project and choose **Board**. It shows one column per status and one card per issue.

- **Drag a card** to another column to change its status. If a move isn't allowed, Schoty says why.
- You can also point at a card, click its **…** button and choose **Move…**.
- The board leaves out the **Backlog**, so it only shows work that's agreed. Find backlog issues on the **Issues** page.
- **Filter** narrows the board by assignee, label, priority and more.

### The list

Open a project and choose **Issues** (or use **My issues** or **All issues** in the sidebar).

- Issues are **grouped by status**. Click a group's name to fold it away or open it.
- Each issue takes two lines: the title on top, then its ID, type and labels. The due date and the people on it are on the right.
- **All · Active · Backlog** at the top right pick which issues you see.
- **Filter** narrows the list by assignee, label, priority, milestone and more.
- To change **several issues at once**, tick the box next to each one and use the bar that appears.

## Using Schoty on a phone or tablet

Schoty works in the web browser on your phone, tablet or foldable phone. There's no app to install. The screen rearranges itself to fit:

| On a… | What's different |
|---|---|
| **Phone** | The sidebar is hidden. Tap **Menu** at the top left to open it |
| **Tablet or unfolded phone** | The sidebar is hidden. Tap **☰** at the top left to slide it out over the page. Pick a page, or tap anywhere else, to close it |
| **Computer** | The sidebar stays open beside the page. **☰** hides it |

### The board on a phone

- You see **one column at a time**. **Swipe left or right** to go to the next column.
- The row of column names at the top (**To do 30 · In progress 27 · Done 18**) shows how many issues each column has. **Tap a name** to jump to that column. The one you're looking at is highlighted.
- Dragging cards is awkward on a small screen. Instead, tap a card's **…** button and choose **Move…** to pick the new column.

### Changing several issues at once

In an issue list, tick the box next to each issue you want to change. On a phone, a bar appears at the **bottom of the screen**:

- **Status** and **Assign** change all the ticked issues at once.
- **More…** opens every other option (priority, labels, dates, and so on).
- **×** clears your selection.

### Calendar and timeline

Some saved views show issues by date, as a **Calendar** or a **Timeline**:

- On a narrow screen the calendar becomes a **list of days**, so issue names stay readable. Tap an issue to open it, or tap its calendar button to change its dates.
- On the timeline, **tap a bar** to change that issue's start and due dates.

## Big work: epics, sub-issues and milestones

**Epics** are big pieces of work, like "Build the first space station". Make an issue with the **Epic** type and put the steps under it. The project's **Epics** page shows each epic and how much of it is done.

**Sub-issues** break one big issue (or epic) into steps. Open the issue and use **Add sub-issue**. In lists, a count like **2/4** next to an issue means two of its four sub-issues are done.

> **SPACE-20 Build the first space station** *(Epic)*
> ├ SPACE-21 Mine 10,000 iron
> ├ SPACE-22 Build the station frame
> └ SPACE-23 Add solar panels and batteries

**Milestones** are bigger goals that many issues count toward, like "Reach orbit". Create them on the project's **Milestones** page, give them a target date, and set the **Milestone** field on issues.

## Talking about work

- **Comment** on an issue instead of chatting elsewhere, so the history stays with the work.
- Type **@** and a name to mention someone. They get a notification.
- Use **Add relation…** to link issues (for example "blocked by SPACE-22") so everyone can see what's waiting on what.
- **Inbox** in the sidebar shows changes to issues you follow, are assigned to, or were mentioned in. **Mark all read** clears it.

## Good habits

- Keep your cards **honest**: if you stop working on something, move it back to **To do** and unassign yourself.
- Only put something **In progress** when you're actually doing it.
- Small issues finish. If an issue would take more than a few play sessions, split it into sub-issues.

## Something wrong?

See [Help & common problems](help), or contact the admin.
