---
title: "A Fake Job Interview Reached Production at 1Password. Here's What Developers Should Learn"
date: 2026-12-17
description: "1Password's root-cause analysis traces its November breach to a fake recruiter's coding challenge. The lessons are about developer credentials, CI/CD release controls and keeping personal and corporate machines apart."
takeaways:
  - "The breach started with a 'live coding challenge' from a fake recruiter, run on a developer's personal computer."
  - "An SSH connection from that personal machine let the attacker pivot to a corporate Linux device and steal a GitHub CLI OAuth token."
  - "With that token, the attacker tagged unreviewed code as a release, and the release automation deployed it to production."
  - "Workflows on the attacker's unreviewed branch could read repository-level secrets."
  - "Vault data was not accessed, but account metadata for a subset of U.S. users was downloaded during a 24-minute window."
  - "Your developer laptop, your GitHub token and your release pipeline are all part of your production attack surface."
tags: ["security", "1Password", "CI/CD", "GitHub", "supply chain", "social engineering"]
published: true
---

*How a fake recruiter, a coding test and one stolen token reached production at one of the best-known security companies in the world.*

1Password sells trust. Its whole product rests on the promise that your secrets are safe even if its own servers are compromised. So when the company published its [root-cause analysis](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026) of its November 2026 security incident, the first line of the timeline stood out:

**November 14: a fraudulent job interview.**

[Graham Helton posted a great breakdown](https://x.com/GrahamHelton3/status/2133634107728957557) of the incident, and it's worth reading. Here I want to look at the broader picture, because almost nothing in this chain is specific to 1Password. Most engineering teams could have the same gaps.

## What happened

According to 1Password, here is how the incident unfolded:

![Timeline of the 1Password breach: a fake recruiter's coding challenge runs on a personal PC on November 14, an SSH pivot reaches a corporate Linux device and a GitHub CLI token is stolen, private repositories are downloaded on November 17, and on November 19 unreviewed code is tagged as a release, deployed to production and used to download database rows before being rolled back after 24 minutes. Vault data was not accessed.](/images/articles/fake-job-interview-1password-breach/attack-chain.svg)

In more detail:

| Date | Event |
|---|---|
| Nov 14 | Someone claiming to be a recruiter contacts a developer. The developer completes a "live coding challenge" **on a personal computer**. The challenge includes the attacker's malicious code. |
| Nov 14–17 | The attacker uses an SSH connection to pivot from the personal computer to the developer's **corporate Linux device** and steals a **GitHub CLI OAuth token**. |
| Nov 17 | The attacker uses the token to download 1Password's private repositories. |
| Nov 19 | The attacker pushes malicious code and **tags it as a release**. Release automation deploys the backend service to production. |
| Nov 19 | The compromised service downloads a subset of rows from two database tables. The service is rolled back **24 minutes** after the malicious version went live. |
| Nov 19 | Deployments are suspended, the GitHub account is disabled, the token is revoked and exposed secrets are rotated. |
| Nov 25 | 1Password publicly discloses the incident. |
| Dec 17 | 1Password publishes its root-cause analysis. CrowdStrike was brought in to validate the investigation. |

1Password hasn't named a threat actor. Even so, the technique matches a pattern security researchers have tracked for years. Campaigns such as "Contagious Interview" use fake companies, fake recruiters and malicious coding repositories to target developers. Earlier this year, [Binance said](https://www.techtarget.com/news/binance-details-recruiter-impersonation-behind-63b-wallet-breach/873650/) a similar fake interview contributed to its wallet theft.

## What was and wasn't taken

The attacker got account data for a **subset of users in 1Password's U.S. environment**. That included names, email addresses, account and user IDs, account metadata, public keys, SRP verifiers and parameters, the non-secret prefix of Secret Keys, and tokens from some invitation and recovery emails. The attacker also took source code from private repositories.

According to 1Password, the attacker did **not** get:

- Vault contents or encrypted vaults
- Account passwords, Secret Keys or Device Keys, which 1Password's servers never hold
- Account recovery keys

The attacker also didn't change any apps or browser extensions, and no customer data was modified.

This is where 1Password's architecture did its job. The attacker had code running in production, and the vaults stayed safe anyway, because the secrets that unlock them never exist on the server. That's the payoff of building as if your own infrastructure will be breached one day.

But the attacker still got code into production. That's the part every engineering team should think about. 1Password's analysis names three gaps that made it possible, and the changes it made to close each one:

![Three gaps and three fixes. Gap 1: an SSH connection let malware on a personal PC reach a corporate laptop; fix: inbound remote access blocked by a technical control and partially managed Linux devices blocked. Gap 2: pushing a release tag deployed unreviewed code; fix: only approved release automation creates tags and every change needs maintainer approval in a pull request. Gap 3: workflows on an unreviewed branch could read repository-level secrets; fix: credentials issued per job only to reviewed code, and long-lived release tokens moved into protected environments.](/images/articles/fake-job-interview-1password-breach/gaps-and-fixes.svg)

## Lesson 1: Your personal machine is part of your company's attack surface

The malicious code never ran on a corporate laptop. It ran on the developer's **personal computer**, which had an SSH connection to a corporate device.

That one connection made a personal machine with no company security tooling into a doorway to a corporate one. 1Password says the corporate Linux device "did not have the full suite of security tooling deployed," and inbound remote access to corporate devices was already against policy. The policy existed, but no technical control enforced it.

If you're a developer:

- **Never run take-home tests or interview code on a machine that can reach work systems.** Use a throwaway VM, a cloud sandbox or a disposable container with no credentials and no network path to anything you care about.
- **Treat `npm install`, `pip install` and "just run the setup script" as code execution,** because that's exactly what they are. Lifecycle scripts run before you've read a single line of the project.
- **Don't keep SSH keys, cloud credentials or tokens for work on personal machines.** If your personal laptop can reach your work laptop, the two are on the same network as far as an attacker is concerned.

If you run a security team, policies are not controls. 1Password's fix was to **block inbound remote access with a technical control** and to stop partially managed Linux devices from reaching sensitive resources. It is also deprecating internal use of Linux corporate devices entirely.

## Lesson 2: A developer token is an identity

The attacker didn't need a password, an MFA code or a session cookie. A **GitHub CLI OAuth token** was enough to clone repositories, push code and create release tags.

Tokens like this tend to be:

- **Long-lived.** They stay valid long after the session that created them.
- **Broad.** A token created for convenience often carries every scope the user has.
- **Usable from anywhere.** In most setups, nothing ties a token to a device or a network.
- **Stored in plain text** in a config file in your home directory.

Treat developer tokens with the same seriousness as production credentials. Use short-lived, fine-grained tokens where you can. Enforce IP allow-lists or device-bound credentials for your GitHub organization if your plan supports it. Watch for token use from unfamiliar locations. And revoke tokens people no longer use.

## Lesson 3: Your release pipeline is a production access path

This was the most important gap. 1Password says the attacker "was able to tag code for deployment without that code first going through the pull-request review and approval process."

Many teams protect the `main` branch with required reviews, and stop there. But if pushing a tag triggers a deployment, **anyone who can create a tag can deploy to production.** Branch protection does nothing for tags.

Go and check your own setup:

- **Who can create release tags?** In GitHub, use tag rulesets to restrict creation to release automation or a small group.
- **Can a tag point at a commit that was never reviewed?** Your release workflow should check that the tagged commit is on a protected branch and came through an approved pull request.
- **Do deployments require approval?** GitHub environments with required reviewers add a human gate between "tag pushed" and "code live."

1Password's fix: only approved release automation can create release tags, and every change must be approved by a maintainer through a pull request before it's merged and tagged.

## Lesson 4: Unreviewed code shouldn't touch secrets

The third gap is the subtle one: "Workflows running on the threat actor's branch of code were able to access repository-level secrets."

Repository-level secrets in GitHub Actions are available to workflows running on any branch in the repo. If an attacker can push a branch, they can write a workflow that reads every repository secret and sends it somewhere.

The fix is to move secrets out of the repository level:

- **Put production secrets in environments** and restrict those environments to protected branches or tags.
- **Prefer OIDC federation** over long-lived cloud keys, so each job gets a short-lived credential scoped to that repository and branch.
- **Issue publishing credentials per job, only to reviewed code.** That's what 1Password now does.
- **Delete old CI roles with broad access.** 1Password found and removed several.

## Lesson 5: Developers are now the target

For years, security awareness training focused on finance teams and executives. The attacker's playbook here aims at engineers, and it works because it fits how hiring works today.

A recruiter reaching out about an exciting role is normal. A coding test is normal. Cloning a repo and running it is normal. Every step looks like what a candidate is supposed to do. And the people being targeted are the ones with the keys: commit access, deploy rights and cloud credentials.

Some warning signs:

- The "challenge" has to be cloned and run locally, rather than done in a browser-based environment
- Pressure to finish quickly, often during a live call
- A repository with unusual dependencies, obfuscated files or install scripts that do more than install
- A recruiter or company that's hard to verify outside of LinkedIn

None of these prove anything alone. But if a job opportunity requires running a stranger's code on your machine, treat it the way you'd treat an email attachment from a stranger.

## Final thoughts

What strikes me about this incident is how ordinary each step was. A developer took an interview. They had an SSH connection between two machines. A CLI token sat on a laptop. A release tag triggered a deployment. Workflows could read secrets. None of these on its own looks like a crisis. Together, they took an attacker from a recruiter's message to production in five days.

1Password deserves credit for publishing a clear, honest root-cause analysis. Plenty of companies say "a sophisticated threat actor" and move on. Its architecture also held up: code ran in production, and the vaults stayed safe.

The bigger lesson is for the rest of us. If you're a software engineer, your laptop, your tokens and your CI/CD pipeline are part of your company's production environment, whether or not anyone has written that down. Go and check who can push a tag in your repos.

## Sources

- [1Password: November 2026 Security Incident: Root Cause](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026)
- [1Password: Update on November 2026 security incident](https://1password.com/blog/update-on-nov-2026-security-incident)
- [Graham Helton's breakdown on X](https://x.com/GrahamHelton3/status/2133634107728957557)
- [Sophos: What happens when a fake coding test reaches a security company?](https://www.sophos.com/en-us/blog/fake-coding-test-reaches-security-company)
- [TechTarget: Binance details recruiter impersonation behind wallet breach](https://www.techtarget.com/news/binance-details-recruiter-impersonation-behind-63b-wallet-breach/873650/)

## Want a second set of eyes on your pipeline?

If you'd like help reviewing who can deploy to production in your GitHub organization, or how your CI/CD handles secrets, [get in touch](/contact) or message me on [X (@rndx_dev)](https://x.com/rndx_dev).
