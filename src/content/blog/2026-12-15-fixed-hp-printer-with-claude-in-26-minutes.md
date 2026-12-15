---
title: "How I Used Claude to Fix a Business's HP Printer in 26 Minutes, Remotely"
date: 2026-12-15
description: "A small business's HP OfficeJet stopped printing and nobody could figure out why. Claude and I found the real cause in 26 minutes, remotely, and it wasn't what anyone expected."
takeaways:
  - "Nobody could figure out why the printer wouldn't print. Claude and I found it in 26 minutes, remotely."
  - "The printer was fine and the network was fine. Windows' automatic WSD printer connection was the problem."
  - "The scary-looking driver errors in the logs were a red herring. Diagnosing before changing anything is what found the real cause."
  - "If your network printer randomly stops working on Windows, try a direct TCP/IP port instead of WSD."
tags: ["AI", "Claude", "small business", "IT support"]
published: true
---

A small business I work with had the problem every office has had at some point: **their HP OfficeJet just stopped printing.** It powered on. It looked fine. Documents went to the printer and nothing came out. Nobody could figure out why.

I fixed it in **26 minutes** without leaving my desk. I was on the phone with them, remoted into their computer, and using Claude as my troubleshooting partner.

The interesting part isn't that it got fixed. It's *how*, and the fact that the obvious suspect turned out to be innocent.

## The setup

I connected to their Windows PC with remote desktop software, opened PowerShell as administrator, and told Claude what I was dealing with: four items stuck in the print queue, nothing printing, and I'm remote.

The first thing Claude said set the tone for the whole session: **let's figure out *why* they're stuck before we clear anything.** No "just restart the spooler," no deleting files, no reinstalling drivers. Diagnose first.

Then we worked through it, one read-only command at a time.

## Clue 1: The printer was installed twice

The first command listed every printer on the machine:

```powershell
Get-Printer | Format-Table Name, PrinterStatus, JobCount, PortName, DriverName -AutoSize
```

Two things jumped out right away:

- The **same HP printer was installed twice**, with two different drivers: one using Microsoft's generic IPP driver and one using HP's own PCL-3 driver.
- **Both copies used the same WSD port.** WSD (Web Services for Devices) is the "find printers automatically" connection Windows sets up for you. It's convenient, and it's also known for being flaky.

## Clue 2: Scary errors that weren't the problem

Next we checked the Windows print error log:

```powershell
Get-WinEvent -LogName "Microsoft-Windows-PrintService/Admin" -MaxEvents 10 | Format-List TimeCreated, Id, Message
```

It was full of failures from about a week earlier: drivers that failed to install, settings that failed to upgrade, "invalid parameter," "file not found." This is exactly the kind of thing that makes people say *it's the drivers* and start reinstalling everything.

But Claude pointed out something important: **none of those errors mentioned the HP printer.** They were all about Windows' built-in PDF and XPS printers, probably a hiccup from an update. Worth noting, not proof of anything. So we didn't touch them.

That's the red herring. If we had started ripping out drivers here, we'd have wasted the afternoon and possibly made things worse.

## Clue 3: Windows couldn't find the printer by name

Then we checked if the computer could actually reach the printer:

```powershell
Test-Connection <printer's full network name> -Count 4
```

**"No such host is known."** The computer couldn't find the printer by its full network name.

But when we tried the printer's *short* name, it answered right away and gave us its IP address. Then we tested the actual printing ports:

```powershell
Test-NetConnection 192.168.1.50 -Port 9100
```

Port 9100 (direct printing), port 631 (IPP printing) and port 80 (the printer's web page) **all connected successfully.**

So now we knew:

- **The printer was on and working.**
- **The network was working.**
- **The computer could talk to the printer directly.**

The problem was the *path* Windows was using to get there.

## Clue 4: The stuck job

Back in the print queue, we found the job that was blocking everything:

```powershell
Get-Printer | ForEach-Object { Get-PrintJob -PrinterName $_.Name } | Format-List PrinterName, ID, DocumentName, JobStatus, Size, TotalPages, PagesPrinted
```

It was sitting on the WSD copy of the printer with the status **Error, Printing, Retained** and a size of **0 bytes**. The document had been sent, but none of it ever made it through to the printer.

## The fix: skip WSD and connect directly

Instead of deleting the existing printers (and risking breaking something else), Claude suggested adding a **new, direct connection** alongside them, using HP's driver that was already installed. Two commands:

```powershell
Add-PrinterPort -Name "IP_192.168.1.50" -PrinterHostAddress "192.168.1.50" -PortNumber 9100
```

```powershell
Add-Printer -Name "HP OfficeJet 5200 TCP-IP" -DriverName "HP OfficeJet 5200 series PCL-3" -PortName "IP_192.168.1.50"
```

Then we sent a test page to the new printer, and **it printed.**

Old path: Windows → WSD auto-discovery → printer. Broken.
New path: Windows → straight to the printer's IP on port 9100. Working.

Twenty-six minutes, start to finish. No trip on site, no new printer, no reinstalling Windows, nothing deleted that didn't need to be.

## If your network printer suddenly stops printing on Windows

Here's the short version of what we did, so you can try it yourself (all of these are safe, read-only checks until step 5):

1. **Check for duplicates.** Run `Get-Printer` and look for the same printer listed twice, especially on a port starting with `WSD-`.
2. **Find the printer's IP address.** Print a network configuration page from the printer's own menu, or ping its short name.
3. **Test the printing port.** `Test-NetConnection <printer IP> -Port 9100`. If it says `TcpTestSucceeded : True`, the printer and network are fine.
4. **Look at the stuck job.** Jobs showing `Error` with a size of 0 bytes are a sign the data never made it to the printer.
5. **Add a direct TCP/IP printer** with `Add-PrinterPort` and `Add-Printer` (above), using the driver you already have, and send a test page.
6. **Give the printer a fixed IP address.** Set a DHCP reservation on your router so the printer's address never changes. Otherwise a direct connection can break the next time the router hands out a new address.

Don't skip step 6. It's the difference between fixed and fixed for good.

## What AI actually did here

Claude didn't magically fix the printer. I still had to remote in, run every command, read the results and make the calls. What Claude did was:

- **Keep the investigation disciplined.** Every step was read-only until we knew what was wrong. It even told me not to delete the leftover files we found until we understood them.
- **Read the output faster than I could.** It spotted the duplicate install on the first command and decoded cryptic status codes instantly.
- **Call out the red herring.** The driver errors looked damning. Claude noticed they didn't mention the HP printer at all.
- **Pick the least risky fix.** Add a new working path instead of tearing down the old one.

That's what AI for small business actually looks like. Not a flashy demo. A business that was back to printing in under half an hour, didn't buy a printer it didn't need, and didn't have to wait for someone to show up on site.

## Got a problem nobody can figure out?

Printers, email, slow computers, workflows that eat your whole week: if it's tech and it's in your way, I'd like to hear about it. [Get in touch](/contact) or message me on [X (@rndx_dev)](https://x.com/rndx_dev).
