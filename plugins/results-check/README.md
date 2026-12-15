# Results Check

Find out whether what you built is doing what you said it would.

A free tool for apps built with AI tools such as Lovable, Bolt or Cursor, or built any other way. It's easy to launch an app and never find out whether it's working: whether it fixed the problem you built it for. Results Check does two jobs:

1. **The setup.** It agrees a goal with you that you can count, such as "fewer than 2 no-shows a week", plus a few things that mustn't get worse along the way, and a date to check. Then it reads your app to see whether it already counts those things. Where it doesn't, it gives you a prompt for your builder to start counting, or suggests another place to get the number, such as your payment provider's dashboard or a simple tally.
2. **The check.** On the date, you bring the numbers. It says whether the goal was met, not met or it's too early to tell, whether anything got worse, and what the results could mean. It lays out the options; you decide what to do next.

If you never wrote a goal down, that's fine: it sets one with you first, before it looks at any numbers, so the goal stays honest.

It never changes your app by itself. It gives you a few prompts, and you choose whether to paste them into your builder. You don't need to know how to code or work with data, and it's free. It runs in your own AI tool, so it uses that tool's normal allowance.

## What you need

- **An app you've built**, launched or about to launch. Results Check reads your app's project to see what it already counts.
- **An AI tool to run it in:** usually the builder you made your app with, such as Lovable, Bolt, Cursor or any other builder with a chat. Claude and Claude Code work too. How to use each one is below.
- **At check time, your numbers:** you copy them from wherever they live, such as your app's admin page, your payment provider's dashboard or a spreadsheet. Results Check tells you exactly which numbers to bring and where to find them.

## How to use it

You don't need to install anything. You copy one page of instructions and paste it into one of the tools below.

**What you paste, all in one message:**

1. **The instructions.** Always. It's a page of plain text: each tool's section below has the link to it.
2. **The first time only: your Build Brief and Belief Check report, if you have them.** Those are what the free [Build Brief](https://github.com/discovery-to-delivery-katmoo/build-brief) and [Belief Check](https://github.com/discovery-to-delivery-katmoo/belief-check) tools wrote for you. Paste them under the instructions. Don't have them? Skip this; Results Check asks you a few questions instead, one at a time.

At check time you paste just the instructions. Results Check finds the plan it saved in your project, then asks you for the numbers.

There's nothing to upload, except in the Claude chat (see its section).

Results Check only reads your project. In Lovable, Bolt and Cursor it runs in a mode that only reads or chats; if it finds itself in a mode that could change your app, it stops and asks you to switch.

Jump to your tool: [Lovable](#lovable), [Bolt](#bolt), [Cursor](#cursor), [Any other builder](#any-other-builder), [Claude chat](#claude-chat-claudeai), [Claude Code](#claude-code).

### Lovable

1. Open your project in Lovable.
2. Switch the chat to **Chat** mode. Click the mode picker next to the message box and choose **Chat** ("Ask anything, explore ideas"). Not Build, and not Plan.
3. Open the [Lovable instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/results-check/main/start/lovable.md). A page of plain text opens. Its address starts with raw.githubusercontent.com: that's GitHub's normal address for plain text files.
4. Copy all of it: press **Ctrl+A**, then **Ctrl+C** (on a Mac, **Cmd+A**, then **Cmd+C**).
5. Go back to Lovable, click in the message box, paste (**Ctrl+V** or **Cmd+V**), add your Build Brief and Belief Check report underneath if you have them (first time only), and press **Enter**.

### Bolt

1. Open your project in Bolt.
2. Click **Plan** next to the message box so it turns blue. In older versions of Bolt this is called **Discussion** mode. It can't change your code.
3. Open the [Bolt instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/results-check/main/start/bolt.md) and copy all of it (**Ctrl+A**, then **Ctrl+C**; on a Mac, **Cmd+A**, then **Cmd+C**).
4. Paste it into Bolt's message box, add your Build Brief and Belief Check report underneath if you have them (first time only), and press **Enter**.

### Cursor

1. Open your project in Cursor.
2. Start a new chat (**Ctrl+I**, or **Cmd+I** on a Mac).
3. Before you type anything, click the mode menu in the message box (it usually says **Agent**) and choose **Ask**. Do this in a new chat rather than switching halfway through one, because Cursor doesn't always pick up a change of mode mid-chat.
4. Open the [Cursor instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/results-check/main/start/cursor.md), copy all of it, paste it into the chat, add your Build Brief and Belief Check report underneath if you have them (first time only), and press **Enter**.

### Any other builder

Most AI app builders, such as Replit, v0, Windsurf or Base44, have a chat that can see your project. You can run Results Check there.

1. Open your project in your builder.
2. If its chat has a mode that only plans, asks or discusses, switch to it. If you can't find one, carry on: Results Check tells the builder not to change anything, and to stop and ask you if it could.
3. Open the [instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/results-check/main/start/other.md). A page of plain text opens. Copy all of it, paste it into your builder's chat, add your Build Brief and Belief Check report underneath if you have them (first time only), and press **Enter**.

These builders haven't been tested. After you press **Enter**, it should say it will only read your project, then start asking about your goal. If it says it can't see your files, use the Claude chat instead.

### Claude chat (claude.ai)

Use this if your builder has no chat that can see your project, or a developer built your app. The Claude chat can't see inside your builder, so you first give it your project, from GitHub or as a zip file. Follow the [step-by-step guide for the Claude chat](https://github.com/discovery-to-delivery-katmoo/results-check/blob/main/docs/claude-chat.md).

### Claude Code

Claude Code is Anthropic's tool for building apps in code. It's separate from the Claude chat. If you use it, type each line into it and press **Enter** after each one:

```
/plugin marketplace add discovery-to-delivery-katmoo/results-check
```

```
/plugin install results-check@results-check
```

```
/results-check:run
```

Paste the prompts it gives you into a new, normal Claude Code chat.

### What happens next

**The first time (the setup), about 15 minutes:**

1. It asks about your goal one question at a time, with examples from your app: what you want to count, the target, and the number before your app, if you know it.
2. It suggests 1 to 3 things that mustn't get worse, such as complaints or the time you spend on admin, and a date to check, at least 4 weeks away, with the least activity needed for a fair answer. You choose.
3. It reads your app and tells you, for each number, where you'll find it, or gives you a prompt for your builder to start counting it.
4. The last line says "Setup complete (6 of 6 parts)". If you don't see it, type **continue**, still in the same mode.
5. **Start counting and save the plan.** Switch your tool to its normal editing mode (in Lovable, choose **Build**; in Bolt, switch **Plan** off; in Cursor, choose **Agent**). Paste the counting prompts one at a time, waiting for each to finish, then paste the "Save the results plan" prompt last. The counting prompts change your app, so note your version first and look at your app afterwards; if something looks wrong, go back to the version you noted. The plan is saved as a file in your project (RESULTS-PLAN.md).
6. Put the check date in your calendar.

**On the check date (the check):**

1. Switch back to the mode that only reads or chats (in Lovable, **Chat**), open the same instructions link, copy all of it and paste it. It reads your plan and lists the numbers to bring, with where to find each one.
2. Paste the numbers. Totals and counts only: remove names and contact details first.
3. It asks one question: did anything else change in that time, such as a price change or a holiday season?
4. You get a verdict for your goal, each thing that mustn't get worse, and any guesses from your Belief Check, then two or three options for what to do next, with what each gains and costs.
5. The last line says "Check complete (7 of 7 parts)". Paste the "Save this check" prompt into your builder, so the next check can see this one.

If you run it before the check date, it tells you it's too early to judge and offers to show the numbers so far, without a verdict.

## Example prompts

Paste the instructions, then one of these under them. In Claude Code, type the same after `/results-check:run`.

- **Setting up, before launch:** `My goal: 7 in 10 clients send everything by 31 January. Help me set up how to count it.`
- **At check time:** `It's been 6 weeks since launch. Check my results against the plan.`
- **Too early to tell:** `I launched 2 weeks ago. What do the numbers so far show?`

## What the verdicts mean

- **Met** or **Not met:** the check date and the minimum amount were reached, and the numbers did or didn't reach your target. The minimum is the least activity needed for a fair answer, such as 150 bookings. "(close)" means a handful either way would change the answer.
- **Too early to tell:** not enough time or not enough activity yet.
- **Can't tell:** a number is missing, or covers a different period.

Results Check never calls a result a success or a failure, and it never says your app caused a change unless you had a number from before. Something else changing at the same time, like a holiday season, is listed as a possible other reason.

## What it doesn't do

- It doesn't sign in to your dashboards or your live app. You bring the numbers.
- It never asks about individual people, only totals. It won't suggest tracking what one person does.
- It doesn't choose what you do next. It lays out the options.
- It doesn't check whether your app works, is easy to use or is secure. For those, use [Safety Net Tests](https://github.com/discovery-to-delivery-katmoo/safety-net-tests), [UX Check](https://github.com/discovery-to-delivery-katmoo/ux-check) and [Open Door Check](https://github.com/discovery-to-delivery-katmoo/open-door-check).

## Works with the other tools

Results Check is the last step. [Belief Check](https://github.com/discovery-to-delivery-katmoo/belief-check) tests your guesses before you build, and Results Check checks the ones real use can now answer. [Build Brief](https://github.com/discovery-to-delivery-katmoo/build-brief) sets your goal and plans what the app should count, and Results Check compares the real numbers with it. If the results point to a change, Build Brief turns it into a brief.

## Part of Discovery to Delivery

Results Check is one of a set of free tools for building a product, from first idea to release. See them all at [kathrynmoore.eu](https://www.kathrynmoore.eu/#products).

If it saved you time or trouble, you can support future tools through [GitHub Sponsors](https://github.com/sponsors/katmoo-works).

## Privacy

Results Check doesn't collect, store or send anything. It runs inside the AI tool you already use, which reads your project and the numbers you paste, so that tool's own privacy terms apply. It asks only for totals, never details about individual people. The plan and results stay in your project, and you choose whether to save them.

## About

Made by Kat Moore. Version 0.1.2, December 2026. See [CHANGELOG.md](https://github.com/discovery-to-delivery-katmoo/results-check/blob/main/CHANGELOG.md) for what changed.

You can use it for free on your own apps, and on apps you build for clients, including as part of paid work. You can share and adapt it, with credit. What you can't do is sell it, or sell results checks made with it as your own product or service. Licence: [CC BY-NC 4.0](https://github.com/discovery-to-delivery-katmoo/results-check/blob/main/LICENSE), with this added permission from Kat Moore.
