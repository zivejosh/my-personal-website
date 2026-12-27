---
title: Tori Is Now in Beta - And I Need Your Help Testing It
date: December 27th 2026
author: Joshua Zive
category: Open Source Tech
excerpt: Tori is my free, open source app that sorts your messy folders, shows you the whole plan first, and can undo every move. The beta is out now for Windows and Linux.
imageUrl: Tori_Beta.svg
---
### What Is Tori?

Go take a look at your Downloads folder. I'll wait.

If it's full of old installers, mystery zip files, and five copies of the same PDF, then Tori is for you. Tori is a desktop app I've been building that sorts your files into clear folders. Today, I'm opening it up for beta testing on Windows and Linux. It's free, it's open source, and I'd love for you to try and break it.

### How Does It Work?

There are four steps:

1. **Choose folders.** Pick from your Desktop, Downloads, Documents, Pictures, Videos, and Music.
2. **Pick a structure.** Sort everything by type, clean up just your Downloads, or put your photos into a folder for each month. If none of those fit, you can make your own.
3. **Check the plan.** Tori shows you where every file would go before anything moves. Untick whatever you want left alone.
4. **Tidy up.** Watch the files move, and pause or stop whenever you like.

Not happy with the result? You can undo a single file, a whole folder, or the entire run.

### Your Files Stay Yours

Letting a brand new app move your files around takes a lot of trust. So Tori is built to do only two things to your disk: create folders, and move files into them.

- **It never deletes anything.** Not duplicates, not even empty folders.
- **It never replaces a file.** If a name is already taken, Tori adds a number or leaves the file where it is.
- **It never changes what's inside a file.**
- **Nothing leaves your computer.** There's no syncing and no uploading.

It also tries to recognize things that belong together, like coding projects and installed games, and keeps them in one piece.

### Before You Try It

This is a beta, and an early one. Please read this part before you download it:

- **Back up your files first,** and start with one small folder you wouldn't miss.
- **Windows needs testers the most.** It passes its automated tests there, but so far I've only used Tori by hand on Linux.
- **Windows will probably show a warning** about an unknown publisher, because the beta isn't signed yet. If you downloaded Tori from the link below, choose **More info**, then **Run anyway**.
- **There's no Mac version yet.**

### How to Join the Beta

There's no sign-up. Download the newest version from the [Tori releases page](https://github.com/zivejosh/Tori/releases) and pick the file for your computer:

- **Windows 10 or 11:** the file ending in `-setup.exe`
- **Ubuntu, Debian, or Linux Mint:** the file ending in `.deb`
- **Fedora:** the file ending in `.rpm`
- **Any other Linux:** the file ending in `.AppImage`

These are for 64-bit Intel and AMD computers.

### What I Want to Hear From You

Tell me what broke, what confused you, and what you wish it did. I especially want to know if:

- a file ended up somewhere you didn't expect
- undo didn't put something back
- Tori split up a folder that should have stayed together
- any step left you unsure what was about to happen

You can report all of it by [opening an issue on GitHub](https://github.com/zivejosh/Tori/issues/new/choose). Issues are public, so please take out any private file or folder names first. If you'd rather look under the hood, [the code is all there too](https://github.com/zivejosh/Tori).

Thank you to everyone who gives it a try. Now go clean up that Downloads folder!
