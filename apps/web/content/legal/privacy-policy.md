---
title: Privacy Policy
description: What BX Team keeps about you when you use the website, BX ID and Riven Launcher, why, and how to have it deleted.
updated: "2026-12-19"
---

## 1. Introduction

This Privacy Policy explains how **BX Team** ("we", "us", "our") collects, uses and protects information when you use:

- the website **bxteam.org**, its documentation and its downloads;
- **BX ID**, our account system, with its friends and playing together;
- **nicks and skins**, kept for your BX ID;
- the online features of **Riven Launcher**.

Together these are the "Services".

BX Team is an informal open-source community that makes Minecraft software and tools. We are not a registered legal entity. We still take privacy seriously and aim to comply with the **EU General Data Protection Regulation (GDPR)**, the **UK GDPR** and other applicable privacy laws.

Questions about this policy go to **gdpr@bxteam.org** (privacy and data requests) or **support@bxteam.org** (everything else).

## 2. Who is the data controller?

For the purposes of GDPR Article 4(7), **BX Team is the data controller** for everything described in this policy.

Server software and plugins we publish, such as DivineMC, run on computers of the people who install them. Whoever runs a Minecraft server is responsible for the data of its players, not us.

## 3. What data we collect

### 3.1 BX ID account

When you make a BX ID or sign in to it, we store:

- **Email address**
- **Display name and username**, taken from Discord, GitHub or your email address at first; you can change both
- **Picture address**, when you use your Discord or GitHub picture
- **Friend code**, which we generate
- **Connected sign-in methods**: your Discord or GitHub account ID and the access tokens that service gives us
- **Apps you signed in to**, such as Riven Launcher, and when

There are no passwords. You sign in with Discord, with GitHub, or with a one-time code sent to your email.

### 3.2 Sessions and activity

So that you can see where your BX ID is used and notice a sign-in that is not yours, we store:

- **Sessions**: IP address, browser or app and operating system (user agent), approximate city and country, when it started and when it expires
- **Activity**: sign-ins, sign-outs and changes to your account, each with the IP address, user agent, city and country it came from
- **App sign-in requests**: the same details of the device that asked for a code, shown to you before you approve it

When someone signs in from a device or city that is not in your activity yet, we email you the device, the approximate place, the IP address and the time.

Cloudflare works out the city and country from the IP address. We do not ask your device for its location.

To stop abuse we also count requests per IP address and per BX ID for a short time.

### 3.3 Friends and playing together

When you use friends in Riven Launcher, we store:

- **Friendships and friend requests**
- **Your status**: online, busy or invisible, and when you were last online
- **What you are playing**: the name of the instance, the Minecraft version and, while you host a world, how many players are in it. This is kept only while the launcher is connected
- **Worlds you open to friends**: the world's name, the Minecraft version and loader, a link to the modpack, and who is invited or inside. This is kept for at most 24 hours

Friends see your display name, username, picture, status and what you are playing. If you choose to be invisible, they see you as offline. They never see your email address.

Players in one world connect **directly to each other** where their networks allow it. To make that possible, our servers pass connection details between them, which include **IP addresses**, and the other players' devices learn your address. When a direct connection is not possible, the encrypted traffic is relayed by Cloudflare. We do not store those connection details or anything from the game itself.

### 3.4 Nicks and skins

We store the offline nicks you take and the skins you upload. Both are **public**: a Minecraft server you join and the players on it receive your nick and the address of your skin, and anyone who has that address can open the image. The address contains an internal identifier of your BX ID, but not your name or email.

When you join a server with a nick, we keep a record of that join so the server can check it. The record is valid for two minutes and is cleared when someone joins after that.

When you take a nick, we ask Mojang whether a Minecraft account has that name. When a Minecraft server asks us about a player who did not join with a nick of ours, we pass its question to Mojang: the player's name, a one-time server identifier and, if the server sends it, the player's IP address. We do not store these.

### 3.5 The website

We do **not** use analytics, advertising or tracking on the website.

Some pages make your browser contact other services directly, which then see your IP address:

| Service | When |
|---|---|
| GitHub | Lists of releases and contributors, team pictures |
| Cloudflare Turnstile | The check that you are human before we email you a code |
| Discord, GitHub | Showing a profile picture that comes from them |
| crafthead.net, playerdb.co | Looking up a player in the UUID tool |

### 3.6 Riven Launcher

Riven Launcher sends us no telemetry and no crash reports.

Even without a BX ID, the game asks our servers about skins and about players who join a world you host, as section 3.4 describes. To do that it sends the identifiers of offline players it meets and the names of players who join you. You can turn this off with "BX ID skins in the game" in the launcher's settings.

The launcher does contact other services to do its work: GitHub for updates, Microsoft and Mojang for signing in and for the game, Modrinth and CurseForge for mods, and the projects that publish mod loaders and Java. It sends a game log to pastes.dev only when you ask it to, and shows what you play in Discord through the Discord app on your computer, which you can turn off. Those services have their own privacy policies.

Your Microsoft sign-in stays on your computer. We never receive it.

### 3.7 Emails to us

When you write to gdpr@bxteam.org or support@bxteam.org, we receive and store your message and your email address.

## 4. Why we collect data and our legal basis

| Purpose | Legal basis (GDPR Art. 6) |
|---|---|
| Running your BX ID, friends, nicks and skins | Contract (Art. 6(1)(b)) |
| Emailing you sign-in codes | Contract (Art. 6(1)(b)) |
| Emailing you about a sign-in from a new device or a changed email address | Legitimate interest in security (Art. 6(1)(f)) |
| Sessions, activity and limits on requests, to keep accounts and the Services secure | Legitimate interest in security (Art. 6(1)(f)) |
| Technical logs, to find and fix faults | Legitimate interest (Art. 6(1)(f)) |
| Answering support messages | Legitimate interest (Art. 6(1)(f)) |
| Answering data protection requests | Legal obligation (Art. 6(1)(c)) |

We do **not** sell your data, use it for advertising or share it with anyone for marketing.

## 5. Cookies

We use only cookies the website needs to work:

| Cookie | Purpose | Duration |
|---|---|---|
| Session cookie | Keeps you signed in to BX ID | 60 days after your last visit, or until you sign out |
| Sign-in cookies | Protect a sign-in with Discord or GitHub while it is under way | Minutes |
| Language cookie | Remembers the language you chose | Up to one year |

Cloudflare may set its own strictly necessary cookies to tell people from bots. Because none of these track you, we do not show a cookie consent banner.

## 6. How long we keep data

| Data | Kept for |
|---|---|
| BX ID account, friends, nicks and skins | Until you delete them or your BX ID |
| Sessions | They end after 60 days without use. The record is removed when you sign out, or at the latest with your BX ID |
| Activity | The most recent 300 events; older ones are deleted |
| App sign-in requests | About a day |
| A nick you removed | Reserved for you for 5 days; its record stays until someone else takes the nick or you delete your BX ID |
| Worlds opened to friends | At most 24 hours |
| Technical logs | Up to 7 days |
| Emails to us | Up to 24 months after the matter is closed |
| Database backups | Up to 30 days |

**Deleting your BX ID** removes everything in sections 3.1 to 3.4 right away. If one of our systems is unavailable at that moment, we keep the internal identifier of the deleted BX ID and retry every hour until it is done. Deleted data may stay in backups for up to 30 days, and a skin may stay in the caches of people who have already seen it.

**Disconnecting Riven Launcher** on your account page deletes your friends, nicks and skins, and keeps the BX ID.

## 7. Where data is stored and who processes it

Our databases and files are stored by Cloudflare in **Eastern Europe**. Cloudflare handles requests in its data centre nearest to you, which may be outside the EU. Our mail server is in **Sweden**.

| Service provider | Purpose | Location |
|---|---|---|
| Cloudflare, Inc. | Hosting, databases, files, logs, protection from bots, relaying connections between players | United States, data stored in Eastern Europe |
| Our hosting provider in Sweden | Mail server, requests to Mojang | Sweden (EU) |

These services receive data from us only when you use them:

| Service | Purpose | Location |
|---|---|---|
| Discord Inc. | Signing in with Discord, your Discord picture | United States |
| GitHub, Inc. | Signing in with GitHub, your GitHub picture | United States |
| Mojang AB (Microsoft) | Checking nicks and players who join a server | Sweden, United States |

For transfers to the United States we rely on the **EU-U.S. Data Privacy Framework** or the **Standard Contractual Clauses**, as adopted by those providers.

## 8. Your rights

If you are in the European Economic Area, the United Kingdom or another place with similar laws, you have the right to:

- **access** your data and get a copy of it (Art. 15)
- **correct** inaccurate data (Art. 16)
- **delete** your data (Art. 17)
- **restrict** how we process it (Art. 18)
- **receive** it in a machine-readable format (Art. 20)
- **object** to processing based on legitimate interest (Art. 21)
- **complain** to your data protection authority (Art. 77)

You can do much of this yourself on your [account page](https://bxteam.org/account): see your sessions and activity, change your name, picture and email, remove nicks and skins, and delete your BX ID.

For anything else, write to **gdpr@bxteam.org**, from the address of your BX ID if you can. We answer within **30 days**. We may ask you to confirm that the account is yours.

### 8.1 EU representative

We have not designated a representative under GDPR Article 27. You can contact us directly at gdpr@bxteam.org.

## 9. Children's privacy

The Services are not meant for young children. To use a BX ID you must be at least:

- **16 years old** in the European Economic Area or the United Kingdom
- **13 years old** everywhere else

We do not verify age. If you believe a child below that age has given us personal data, write to gdpr@bxteam.org and we will delete it.

## 10. Security

We protect your data with, among other things:

- encryption (TLS) of everything sent between you and our servers
- sign-in without passwords, and one-time codes that are stored only in hashed form and expire after 5 minutes
- limits on repeated sign-in attempts
- restricted access to our infrastructure

No system is perfectly secure. If a data breach affects you, we will tell you and the responsible authority as GDPR Articles 33 and 34 require.

## 11. Automated decisions

We make no automated decisions about you that have legal or similarly significant effects (GDPR Article 22).

## 12. Changes to this policy

We may update this policy. We will announce important changes on the website and, where appropriate, by email. The date at the top shows the latest revision.

## 13. Contact

- **Privacy and data protection:** gdpr@bxteam.org
- **Support:** support@bxteam.org
- **Website:** [bxteam.org](https://bxteam.org)

We are a distributed community without an office, so please contact us by email.
