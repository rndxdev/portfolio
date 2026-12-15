---
title: "Deploying Your First VPS? Start With This Security Checklist"
date: 2026-12-14
description: "Eight steps to lock down a new Linux server before it goes live, with the exact commands for Ubuntu and Debian."
takeaways:
  - "Deployment is only the beginning. Maintaining a server is the real responsibility."
  - "Disable root SSH login and require SSH keys before you do anything else."
  - "A backup you've never restored is just a hope. Test your restores."
  - "Docker can publish ports straight past your firewall. Check what's actually reachable."
tags: ["security", "VPS", "Linux", "DevOps"]
published: true
---

I posted this checklist on X. Here's the full version, with the commands to actually do each step.

A brand-new VPS starts getting hit by automated login attempts within minutes of going online. Bots scan the whole internet around the clock looking for servers with weak passwords and open doors. None of this is personal, and none of it is hard to defend against, as long as you do it before you deploy your app instead of after.

## The checklist

1. Disable root SSH login
2. Require SSH key authentication
3. Configure a firewall
4. Install Fail2ban
5. Enable automatic security updates
6. Restrict unnecessary ports
7. Configure offsite backups
8. Monitor authentication logs

The commands below are for **Ubuntu and Debian**, the most common choice for a first VPS. Other distros have the same ideas with slightly different commands.

> **Before you start:** keep your current SSH session open the whole time, and test every SSH change from a *second* terminal. If you lock yourself out, the open session is your way back in. Most providers also have a web console as a last resort.

## Step 0: Create a regular user

You shouldn't log in as root day to day. Create your own user with sudo access first (swap `deploy` for whatever name you like):

```bash
adduser deploy
usermod -aG sudo deploy
```

## 1 & 2. SSH keys only, and no root login

SSH keys are far stronger than any password. On **your own computer** (not the server), create a key if you don't have one and copy it up:

```bash
ssh-keygen -t ed25519 -C "your-laptop"
ssh-copy-id deploy@your-server-ip
```

Now open a new terminal and make sure `ssh deploy@your-server-ip` works **without asking for a password**. Don't continue until it does.

Then, on the server, create a small config file to switch off root logins and passwords:

```bash
sudo nano /etc/ssh/sshd_config.d/01-hardening.conf
```

```text
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```

The `01-` in the name matters. SSH uses the **first** value it finds for each setting, and many cloud images ship a `50-cloud-init.conf` that turns passwords back on. Naming yours `01-` makes sure it's read first.

Check the config, apply it, and confirm the settings took:

```bash
sudo sshd -t
sudo systemctl restart ssh
sudo sshd -T | grep -E 'permitrootlogin|passwordauthentication'
```

You should see `permitrootlogin no` and `passwordauthentication no`. Test a fresh login from your second terminal before closing anything.

## 3. Configure a firewall

UFW ("uncomplicated firewall") is the easiest option. The order matters: **allow SSH before you enable it**, or you'll cut off your own connection.

```bash
sudo apt install ufw
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
```

Only open 80 and 443 if you're actually serving a website.

**Watch out for Docker.** Ports you publish with Docker (`-p 5432:5432`, for example) bypass UFW and are reachable from the internet even if UFW says they're blocked. Bind them to localhost instead (`-p 127.0.0.1:5432:5432`), or use your provider's cloud firewall as a second layer.

## 4. Install Fail2ban

Fail2ban watches for repeated failed logins and temporarily bans the IP addresses behind them. It cuts down a lot of noise.

```bash
sudo apt install fail2ban
sudo nano /etc/fail2ban/jail.local
```

```ini
[sshd]
enabled  = true
maxretry = 5
findtime = 10m
bantime  = 1h
```

On Debian 12 and newer, add `backend = systemd` to that block, since logins are logged to the system journal instead of a log file. Then:

```bash
sudo systemctl restart fail2ban
sudo fail2ban-client status sshd
```

## 5. Enable automatic security updates

Most break-ins don't use clever new tricks. They use old, already-fixed bugs on servers that never got updated. Let security patches install themselves:

```bash
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

Some updates (like a new kernel) need a reboot to take effect. If a short reboot at night is fine for your app, you can turn on automatic reboots in `/etc/apt/apt.conf.d/50unattended-upgrades`:

```text
Unattended-Upgrade::Automatic-Reboot "true";
Unattended-Upgrade::Automatic-Reboot-Time "04:00";
```

## 6. Restrict unnecessary ports

Every open port is a door. See what's actually listening:

```bash
sudo ss -tulpn
```

For each line, ask: does this need to be reachable from the internet? Usually only SSH and your web server do.

- **Databases** (PostgreSQL, MySQL, Redis) should listen on `127.0.0.1` only, so just your own server can reach them.
- **Services you don't use** should be stopped and disabled: `sudo systemctl disable --now service-name`.

## 7. Configure offsite backups

Your provider's snapshots are handy, but they live with the same company, often in the same data center. If your account is compromised or suspended, they can go with it. Keep at least one copy somewhere else entirely.

[restic](https://restic.net) is a good, free choice. It encrypts your backups and works with S3-compatible storage like Backblaze B2 or Cloudflare R2:

```bash
sudo apt install restic
export RESTIC_REPOSITORY="s3:https://your-storage-endpoint/your-bucket"
export RESTIC_PASSWORD="a-long-random-password"
export AWS_ACCESS_KEY_ID="..."
export AWS_SECRET_ACCESS_KEY="..."

restic init
restic backup /etc /var/www /home
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
```

Store that password somewhere safe outside the server. Without it, the backups can't be read by anyone, including you.

Two things people skip:

- **Dump your databases first.** Copying a live database's files can give you a broken backup. Run `pg_dump` or `mysqldump` to a file, then back that file up.
- **Test a restore.** A backup you've never restored is just a hope. Try `restic restore latest --target /tmp/restore-test` every so often.

Run the backup on a schedule with a cron job or systemd timer so it happens without you.

## 8. Monitor authentication logs

Check who's been trying to get in, and more importantly, who actually did:

```bash
sudo journalctl -u ssh --since today
sudo journalctl -u ssh | grep "Accepted"
last
sudo fail2ban-client status sshd
```

Lots of failed attempts are normal background noise. What you're looking for is an **accepted** login you don't recognize. If you see one, treat the server as compromised. As your setup grows, send these logs and alerts somewhere you'll actually see them.

## Deployment is only the beginning

Getting your app online feels like the finish line. It isn't. Maintaining a server is the real responsibility: updates, backups, checking the logs, and revisiting this list whenever something changes.

If you'd rather not manage all of this yourself, that's a completely reasonable call. Managed platforms take care of most of it for you. And if you want help locking down a server or setting up backups that actually work, [get in touch](/contact).

Follow me on [X (@rndx_dev)](https://x.com/rndx_dev) for more practical checklists like this one.
