# Dive Manager — User Manual

*For version 0.24.0. Dive Manager manages a Deepblu Cosmiq+ (Gen 5) dive computer and your dive records.*

## Contents
1. [Getting started](#1-getting-started)
2. [Finding your way around](#2-finding-your-way-around)
3. [Overview](#3-overview)
4. [Connecting and syncing](#4-connecting-and-syncing)
5. [Dive log and Import](#5-dive-log-and-import)
6. [Dive locations](#6-dive-locations) and [Dive trips](#6c-dive-trips)
7. [Device settings](#7-device-settings)
8. [Account](#8-account) (including [API & MCP](#api--mcp-let-other-tools-and-an-ai-assistant-read-your-data))
9. [Understanding your dive data](#9-understanding-your-dive-data)
10. [Privacy and security](#10-privacy-and-security)
11. [Troubleshooting](#11-troubleshooting)
12. [Safety](#12-safety)

---

## 1. Getting started

### Which browser?
| Device | Use |
|---|---|
| Android phone, Windows, Mac, Linux | **Chrome** or **Edge** |
| iPhone / iPad | **Bluefy** (App Store). Safari and Chrome on iOS cannot use Bluetooth. |

Any browser can **view** your saved dive log and Overview. Only the browsers above can **connect** to the dive computer.

### Signing in
The first screen offers two ways in:

* **Continue with Google**: one tap.
* **Email + password**: enter your email and password, tap **Sign in**, then on the next page enter the **6-digit code** from your authenticator app (Google Authenticator or similar) in the six boxes. The boxes move on by themselves, Backspace steps back, a pasted code fills them all, and the code is submitted automatically.

Only accounts that the owner has allowed can sign in. You stay signed in for 30 days on a device.

### Turning on email sign-in (first time)
Email sign-in is switched on from inside the app, so nobody else can claim your address:
1. Sign in with Google once (on any device where Google sign-in works).
2. Tap your **profile icon** (top right) → **Change password** → **Set up email login**.
3. Choose a password (at least 12 characters), scan the QR code with your authenticator app (or type the setup key shown), then enter the 6-digit code.

### Add it to your home screen (optional)
In Chrome use *Add to Home screen* / *Install app*. In Bluefy use its bookmark/home-screen option. The app then opens like a normal app.

---

## 2. Finding your way around

* **Your profile icon** opens **Account** (picture, password, DAN, regulator, API keys, help). On a phone it is at the top right; on a laptop it is the round avatar at the top right of the top bar.
* **Six tabs**: **Overview**, **Dive log** (with your dive count), **Import**, **Certificates**, **Trips** and **Device** (settings; only if you use a Cosmiq+). On a phone they are in a **menu**: tap the **3-line button** at the top left, pick a tab, and the menu closes (tap outside it or press Esc to close it without choosing). The light / dark switch is at the bottom of that menu. On a laptop (window 1024 px or wider) there is a **top bar** with the logo, today's date, the connection status, the light/dark switch and your Account avatar, and the tabs sit under it as one rounded strip with **Connect & Sync** at its right end; the content is wider (two columns on Overview, Device and Account). The look follows app.thmlab.org: glass panels, a blue-violet accent, and a tinted icon on each Overview figure.
* The big blue **Connect & Sync** button is always at the top.
* While syncing, a **progress banner with Cancel** appears on every tab.
* A small green/amber/red **message at the bottom** confirms what just happened.

* **Tab icons:** each tab has an icon beside its name (a dashboard for Overview, a book for Dive log, a tray with an arrow for Import, an ID card for Certificates, a suitcase for Trips, a watch for Device). They take the colour of the tab text, so they follow the light / dark theme.
* **Fonts:** the app uses **Urbanist** (the font of app.thmlab.org) for text and **Geist Mono** for numbers such as dive numbers, depths and times. Both fonts are part of the app (nothing is loaded from another website) and are under the SIL Open Font License.
* **Light / dark switch** at the top left of every page on a laptop and at the bottom of the menu on a phone (also on the sign-in pages): **left = light, right = dark**. The app starts in the **dark look of app.thmlab.org** (deep navy with soft colour glows, glass panels, pill buttons, sky-blue accent), whatever your phone's own setting is; once you choose light, your choice is remembered on that device. The map background and the dive charts follow the theme too.

---

## 3. Overview

The Overview opens first and shows, from top to bottom:

1. **A header**: your name, then your main certification, your DAN number and how long ago your last dive was. On the right: **All time / <this year>** (the figures below follow it) and **Import dives**.
2. **Five figures:** **total dives** (scuba and freedive), **dive time** (with the average per dive), **max depth** (with the place and month), **dive places** (how many are on the map) and **this year's dives** with how it compares with last year (▲ or ▼ in %). A dive recorded by both computers at the same time is counted once, and a small note says so.
3. **Where you have dived**: the map with a pin for every place and the number of dives. See *6b. Maps and places*.
4. **Recent logs**: your last five dives (newest first) with place, computer, date, a depth bar, depth, time and gas. Tap one to open its dive page; **View all →** opens the Dive log.
5. **Dive certification & DAN**: your main certification, your **DAN membership** with how long it is valid (**green** while valid, **orange** when it expires within 60 days, **red** once expired), and your **other cards**.
   * Main certification = the one you made main with **Make main** (Certificates tab). If you never chose one, it is the one with the **newest date earned**; certifications without a date only count if none of them has a date.
6. **Regulator service**: dives on your regulator and months since its last service, each with its own bar (**Dives** and **Time**), plus the **last service month**. The card takes the colour of the worse bar: **green**, **orange** 20 dives (or 2 months) before the limit, **red** at the limit. Freedives do not count.
7. **Dives per year**: a bar for each year, this year in orange, with the two busiest months.

On the way there you may also see the card of your **next trip** (see *6c. Dive trips*). Tap the certification or regulator card to jump to the matching Account section.

---

## 4. Connecting and syncing

1. Turn the dive computer on and keep it close to the phone.
2. Tap **Connect & Sync** and choose the device (named COSMIQ or Deepblu).
3. The app reads the settings, **sets the dive computer's clock to your phone's time**, then downloads **only the dives you do not have yet**.
4. When new dives arrive you are switched to the **Dive log** and asked where you dived (see [Dive locations](#6-dive-locations)).

Good to know:
* **Each dive is saved the moment it arrives.** If the connection drops, or you tap **Cancel**, you keep what was downloaded; tap sync again to continue.
* Downloading is slow (the device sends very small pieces): a few dives take seconds, a whole log can take minutes. Keep the screen on.
* In **Import → Cosmiq+ → Sync** you can switch off the clock sync or the automatic download, and tap **Re-check every dive** if something seems missing.
* **Download raw backup** saves all your dives as a file you can keep.
* **Copy diagnostics / Save diagnostics** produce a report (version, device traffic) you can send when something goes wrong.

---

## 5. Dive log and Import

Two separate tabs: the **Dive log** only lists your dives; **Import** is where dives come in.

### Dive log: one list, every dive once
* **One list for all your dive computers.** A dive that two computers recorded (you wore both) appears **once**, with the record of the computer ranked first in this list: **Peregrine, Perdix, Garmin, Cosmiq+**. So for you: a Peregrine dive is shown instead of the Cosmiq+ copy; for someone with a Perdix and a Garmin the Perdix record is shown. The row says which computer it is (a small chip) and which others recorded it (*also on Cosmiq+*); the header says how many duplicates were left out. The same rule decides the Overview, the regulator counter and the map.
* **Places are kept.** A place entered on a hidden record is shown on the record that is displayed, and a place you enter applies to both.
* **Numbers.** The number in the box is your logbook number: 1 is your oldest dive. A computer's own number is in the dive's details.
* **Dives from another person** (see *Share dives* in Account) appear in the same list with a chip *from <name>*. A dive both of you recorded shows **your own computer's** record, never the shared copy.
* An empty log points you to Import.

### Import: bring dives in
Open **Import**. Only **your** dive computers are listed: the ones that already have dives in your account, plus the ones you add yourself. The choices are **Cosmiq+ Gen 5**, **Shearwater Peregrine**, **Shearwater Perdix** and **Garmin Descent**. Each has its own box with its own steps: the Cosmiq+ syncs over Bluetooth, the Peregrine and Perdix download over Bluetooth or import a Shearwater Cloud file, the Garmin imports FIT files. The count next to each computer is how many dives *that computer* holds (before duplicates are left out). When something new arrives, the Import tab says so and has an **Open the dive log** button.
* **Nothing listed yet?** The app asks *Which dive computer do you use?*: tap yours and its box appears.
* **Another computer later:** tap **+ Add a dive computer** under the tabs.
* **Added by mistake?** While a computer has no dives, **Hide this dive computer** removes its tab.
* **No Cosmiq+?** If your dive computers do not include a Cosmiq+, its **Connect & Sync** button, connection status and the **Device** tab are hidden, because they only make sense with one. Add the Cosmiq+ and they come back.
* **Download raw backup (.json)** is at the bottom of Import.
Each person only ever sees their own dives (plus any another person chose to share): every account has its own log, and if someone else signs in on the same browser, the dives and settings stored there for the previous person are cleared first (dives that were never uploaded are saved to a backup file, never given to the other account).

### Share dives (Account)
You dive together? **Account → Share dives** copies **your own** dive log into the other person's account (any other name on the allow-list). Choose the person, optionally a **From** / **Until** date, press **Preview** (it shows how many dives per year would be copied), then **Copy** (tap twice). Copying again adds only what is new, and dives that were shared with *you* are never passed on. The copies carry your name, rank **after** the other person's own computers, and the other person can **Remove** everything you shared (Account → Share dives → *Shared with you*). Think before copying everything: the copied dives count in that person's totals, regulator counter, places and map, so choose a **From** date and leave out dives they were not on.

### The dive list
Your dives are grouped **by year** (newest year open), then by **month** and **date**. Each row shows the dive number (bold, in a small box), time, mode (scuba / freedive / gauge), maximum depth and duration.

Tap a dive to open its **dive page**. The small red **bin** on the right of a row asks before it deletes (see *Delete* below). The Back link (or your phone's back gesture) returns to the list where you were.

### The dive page
* **Header:** the dive number, the place, date, time, gas and computer, with **← →** buttons to the previous and the next dive.
* **Four figures:** max depth (with the average), dive time, gas mix (with PPO₂ at the deepest point) and minimum temperature.
* **Dive profile:** depth (and temperature) against time. **Touch or hover** to read any moment (time, depth, temperature); the arrow keys move it too. **Depth**, **Temp** and **Ascent** switch lines on and off: with Ascent on, parts of the dive where you came up faster than 9 m/min are drawn red and the reading shows the ascent rate. (NDL is greyed out: the no-deco limit is not stored in the log.) **▶** replays the dive: **1x** is one minute of the dive per second, **4x** and **8x** are faster; the slider jumps to any moment. A green box marks the **safety stop**.
* **Four facts** worked out from the depth samples: time **below 30 m**, the **descent**, the fastest **ascent** (over 30 s) and the **safety stop** (a stretch of at least 2 minutes near one depth between 3 and 7 m). They are **estimates** ("≈"); they are not shown for freedives.
* **Gear & conditions:** the **place** (editable), computer, sample interval and whether the profile is complete, water temperature, position on the map, time since your last dive, the computer's own dive number and, for a Cosmiq+, the surface pressure and the **Technical details** (raw header bytes).
* **Dive notes:** a **note** (up to 2,000 characters; **+ Add note** / **Edit note**) and a **buddy** (tap the *Buddy* chip). They are saved in your account, are private (a log you share with someone does not include them), and an assistant that reads your data through the MCP server can see them. If the same dive was recorded by two computers, the note belongs to the dive, not to one record.
* **Export UDDF:** saves this dive as a **UDDF** file (the standard dive-log format) with its depth profile, place and position, gas, buddy and note. Other dive-log apps can open it, and so can this app's own Import.
* **Delete dive:** asks first (*Delete dive* / *Keep it*). Deleting removes the dive and the copies other computers recorded of it, from this phone and from your account, and it **cannot be undone**: the dive does not come back when you sync the dive computer or import a file again. Copies that were shared with other people stay on their accounts.

A badge may appear on a dive:
| Badge | Meaning |
|---|---|
| *(none)* | Complete depth profile. |
| **PARTIAL PROFILE** | The device had already overwritten the last minutes of the profile; the chart shows the gap. All summary numbers are still correct. |
| **SUMMARY ONLY** | The device overwrote this dive's whole profile (it keeps roughly the last 128). Depth, duration and temperature are intact. |

### Shearwater Peregrine and Perdix: import a Shearwater Cloud file (the alternative to Bluetooth)
The Peregrine passes its dives to the **Shearwater Cloud** app; Dive Manager reads what Shearwater Cloud exports.
1. Download your dives from the Peregrine into **Shearwater Cloud**, as you normally do.
2. In Shearwater Cloud **export the database**: on a phone open **Profile** and tap **Export** (you get a `.db` file or an account export, a `.zip`); on a computer use **File › Export › Export Whole Database**. Save it to your phone (Files / Downloads). The menu names differ between app versions.
3. In Dive Manager open **Import → Shearwater Peregrine**, then **drag the file into the dashed box** (or tap the box and choose it). Both the `.db` and the `.zip` work, and so does a **UDDF** export.
4. You see *"3 new dives imported, 0 already there"* and are asked where you dived.

On a computer you can also **drag the file onto the card** instead of using the chooser (handy when you cannot find the folder: drag it straight from a Finder or Spotlight result). The file chooser shows **all** files (it does not filter by type), so a `.db` file is never greyed out. Tested on a real export of 138 dives: every dive decoded, and depth and duration match the numbers Shearwater Cloud itself stores.

Importing again later (a newer export) only adds the dives you do not have yet. Dives you **deleted** in Shearwater Cloud are skipped. The dive numbers are the ones of your Shearwater Cloud logbook. Your files stay on your device: they are read in the browser, and only the dives are saved to your account.

If a message says a file could not be read, it names the reason. If the app cannot read your export at all, send me the message: I built this reader from other people's descriptions of Shearwater's file layout and tested it on files I made myself, not on a real Shearwater Cloud export.

### Garmin Descent: import dive files
Garmin does **not** let other apps read your dives straight from the watch or from your Garmin account (their programmes are for approved companies, and signing in with your Garmin password would be fragile and unsafe), so you bring the files over. The **Garmin Descent** tab in the Dive log has its own box:
1. Get your dives as **FIT** files (`.fit`):
   * **One dive:** on the Garmin Connect **website**, open the dive, gear menu → **Export Original**. You get a ZIP with the `.fit` inside. On an iPhone use Safari, open `connect.garmin.com` and choose *Request Desktop Website*: the Garmin Connect app itself has no export.
   * **All your dives:** Garmin account → **Data Management → Export Your Data**. Garmin emails a big ZIP (hours to days). Drop the ZIP as it is: runs, sleep and other activities in it are skipped and counted.
   * **From the watch:** cable to a computer, copy the files from `Garmin/Activity`. The Descent Mk1 shows as a drive; the Mk2, Mk2i and Mk3 do not on a Mac (use the free OpenMTP or Android File Transfer there; Windows copies them directly).
2. **Drag the file or ZIP into the box** (or tap it to choose). Several files at once are fine.
3. Each dive appears in the Garmin Descent log with the **watch's own dive number**, depth, duration, minimum temperature, the gas (O₂ %) and the depth chart. Scuba, **gauge** and **apnea (freedive)** sessions are told apart.
Already imported dives are skipped, so you can import a newer export again and again. A dive that the Cosmiq+ (or Peregrine) also recorded is counted **once** in the Overview and the regulator counter, using the first computer's record.
The time shown is the watch's clock (the file stores a UTC time and the watch's offset). If a file has no offset the app says so and shows UTC. This import reads Garmin's published file format and is **beta**: it was built and tested with files made to that format and has not yet been compared with every watch, so check your first import against the watch. A freedive session is imported as one dive per file.

### Shearwater Bluetooth download (Peregrine, Perdix 2): the main way
**Download over Bluetooth** is the first thing on the Peregrine and Perdix tabs: no export, no Shearwater Cloud, only new dives are downloaded, each saved as it arrives. It reads only: nothing is written to the computer. A dive already in your log (even from an earlier file import) is recognised and not added twice.
* **Peregrine:** works on a real Peregrine (tried from Chrome on a Mac: it connected, answered with its serial, firmware and model number, and downloaded).
* **Perdix:** the same method and the same code. It has **not yet been tried on a real Perdix**, so it is not claimed to work: if it fails, use the test and send the download log (below). A Perdix 2 should work; older computers with classic Bluetooth (the Petrel 1, and possibly the original Perdix) cannot connect from a browser at all.
* The **file import** (Shearwater Cloud database or UDDF) stays underneath as the alternative, for example for a computer that cannot connect.
1. You need a browser with Bluetooth: **Bluefy** on an iPhone, Chrome on Android or a computer. Safari cannot do it.
2. On the dive computer switch **Bluetooth** on in its menu. Close Shearwater Cloud (and any other app) first: a dive computer talks to one app at a time.
3. Tap **Test: what can the app see?** first. It picks the computer, connects, sends nothing, and says whether it can see the Shearwater data service. If the computer is missing from the list, or the result says it is not a Shearwater service, the download will not work either, and you know where it stops.
4. Tap **Download dives over Bluetooth**. Only new dives are downloaded; each is saved the moment it arrives.
If it does not work, use the file import below it and open the **Bluetooth lab** (link under the test button, or `/bluetooth-lab.html`).

### Download log (every Bluetooth attempt)
Under the Bluetooth download, **Download log** records every attempt on this device: a download, a *Test: what can the app see?* or a lab handshake. Each entry shows the computer, browser and system, the time of every step, who answered (serial, firmware, model number; a model number the app knows is named: **9 = Peregrine**), the counts, the result (OK, FAILED or CANCELLED, or *no result* if the page was closed mid-way) and the first and last bytes exchanged, each with the time since the attempt began. The steps are in words: *Read serial number: "93D47FB9" (39 ms)*, *Dive list page 1: 138 dives listed*, *Dive 3 of 10 (2026-05-02 09:30): 14336 bytes, 480 depth samples, 2.4 s*, or *Dive 4 of 10: FAILED: the reason*. If a computer says it is a Peregrine (model number 9) but you are on the Perdix tab, the download stops before any dive is read, so no dive is filed under the wrong computer. The newest 25 are kept on this device (never HTML, capped in size). **Copy**, **Save as file**, **Clear**, or **Send to my account**: that stores the log privately in your own account (the newest 30 are kept) so someone helping can look at it afterwards. A different person signing in on the same browser starts with an empty log.

### Bluetooth lab (sandbox)
A read-only troubleshooting page that shows how a dive computer talks Bluetooth. It never writes to the computer, except the handshake's three *read* requests.
1. **Browser checks:** Web Bluetooth, the Bluetooth adapter, and a checklist (on a Mac: System Settings → Privacy & Security → Bluetooth → switch your browser on; quit Shearwater Cloud everywhere; Bluetooth on at the computer).
2. **Listen for what is advertising nearby:** every Bluetooth LE device the browser can hear, with name, signal, announced services and manufacturer data; devices that look like a Shearwater get a green *likely* tag. This needs one Chrome setting, `chrome://flags/#enable-experimental-web-platform-features` = Enabled (the page explains it).
3. **Pick a device and look inside it:** lists its services and characteristics, reads the harmless ones (name, model, battery) and can listen to notifications.
4. **Shearwater handshake:** asks for the serial, firmware and model number. A real Peregrine answered it from Chrome on a Mac (serial, firmware *V89 Classic*, model number 9).
5. **Report:** everything as text to copy, save, or **Send to my account**. It starts with a **Summary** in plain words (for example *REACHABLE: Peregrine answered the Shearwater protocol…*) and also contains the recent attempts from the download log. By default it lists only dive-computer-like devices; review it first, since it can contain the computer's serial number.
If nothing at all shows up in step 2 (not even your other Bluetooth devices), the problem is the browser's or the system's Bluetooth permission, not the dive computer.

Header line: *"106 dives · 90 with full depth profile · 2 partial · 14 summary only"*.

---

## 6. Dive locations

A location is just **the area**, for example *Banda*, *Komodo*, *Tulamben*. No exact spot, no GPS.

* **After every sync that brings new dives**, the app asks *"Where did you dive?"* with **one row per date** (oldest first).
  * **↑ same** repeats the place from the row above: handy for a trip.
  * When a month has several dates, a **whole month** box sits above them. A date's own entry wins over the month's.
  * Places you used before are suggested as you type; a date that already has a place is pre-filled.
  * **Save** applies them; **Later** closes the question (a banner reminds you: *"N dives have no location"*).
* **In the log**, every **month** has **Set place for the month**: one place for all its dives. By default it only fills dives **without** a place; tick **Replace places that are already set** to change them all.
* Every **date** has a 📍 chip: tap it to add or change that day's place (empty = clear it).
* Every **dive** has its own Location field.

Your 7–14 dives from a single trip are one tap with *Set place for the month*.

---

## 6b. Maps and places

Every dive location you type (for example *Tulamben*) is a **place**. A place gets a position on the map once, and then all dives with that location are on the map.

**Scuba or freedive on the map.** Once you have freedives, a switch above the map shows **All / Scuba / Freedive** (with the number of places for each). Pins are **blue** for scuba, **green** for freedive and **split blue / green** where you did both (the split only says "both"; it is not to scale). The number on a pin is its dive count for what you are showing. Tap a pin for a line per kind: dives and dive time. The choice is remembered; with no freedives the switch is hidden.

**The Overview map** ("Where you have dived") shows a **red pin for every place** you have been to, with the number of dives on it. Tap a pin to see the number of dives and the months you dived there, and **Move pin** to correct it. Under the map, **All places** lists every place with *Set on map / Move* and *Remove pin*. Once every place is on the map, that list is hidden to keep the page clean: tap **Edit places** under the map to show it (and **Done editing places** to hide it again).

**The location box searches the map while you type.** In every box where you enter a dive location (the question after a sync, a date, a month, one dive), type at least three letters: a list of matching places from the map appears right under the box, with the region next to each name (for example *Bunaken · North Sulawesi, Indonesia*). Tap one (or use the arrow keys and Enter): the box takes that name and turns **green**, and when you save, the place is **added to your map with that exact position** and shows on the Overview at once. The message says which places were added. You can still type any name you like: a place you did not pick from the list goes to the map search described below. Edit the text after picking and it counts as a different place again.
* The lookup waits half a second after your last key, so fast typing makes one request. It needs internet; without it you simply type as before.
* Not wanted? Tap **Turn off** at the bottom of the list, or untick *Suggest places from the map while I type a location* under **All places** on the Overview (tap **Edit places** first if the list is hidden).
* The text you type (3 letters or more) is sent to **Photon** (photon.komoot.io, a free service that searches OpenStreetMap data and is made for suggestions while typing). Nothing else is sent. It is a shared free service: if it is busy the list shows a message and you carry on typing.

**Entering a location opens the map.** When you save a location in the dive log that is **not on the map yet** (after a sync, for a date, for a month, or for one dive), the map search opens for it straight away, with the name already searched. Tap the right result (or tap the map), then **Save pin**. Several new places are done one after another; **Skip this one** / **Skip all** leave them for later. A location that is already on the map never asks again. If you would rather do it later, untick **Open the map when I enter a new location** at the bottom of the map screen: the orange buttons and the bar in the dive log remain.

**Putting a place on the map yourself**
1. Orange buttons under the map (and a bar in the **Dive log**) show places that are *not on the map yet*. Tap one.
2. The place name is searched automatically. Tap the right result: the pin drops there and the map zooms in. If nothing is found, or it is the wrong spot, **tap the map** to drop the pin, and **drag** it to fine-tune. Search again with another spelling or a nearby town if you like.
3. **Save pin.** The next place waits in line; **Skip this one** leaves it for later.

The name you typed stays as it is: the map only adds a position to it. Places with different capitalisation (*Tulamben* / *tulamben*) are one place. If you change a dive's location to a new name, that new place appears in the list to be put on the map.

**Privacy and limits.** The map pictures and the place search come from **OpenStreetMap** (free). When you open a map or tap Search, OpenStreetMap sees the map area you look at, the text you search for, and that the request comes from this app; it never sees your dives, your account or the other places. The map search by button (Nominatim) runs only when you tap it, because their usage rules ask for that; the suggestions while typing come from Photon (see above). Without internet the pins and lists still show, but the map background and the search do not. Positions are saved in your account, up to 500 places.

---

## 6c. Dive trips

The **Trips** tab plans a trip and what you pack for it. Trips are kept in your account (private to you) and saved a moment after you stop typing.

* **New trip** starts with a title, a destination and the two standard packing lists. Fill in the **start and end date**: a big number counts the **days to go**, then shows the **day of the trip** ("3 of 8") while you are away, and **Ended n days ago** afterwards.
* **Packing lists:** *Core scuba kit* (regulator, BCD, dive computer, mask and fins, exposure suit 3 mm, SMB and reel, spare O-rings and straps) and *Underwater camera kit* (camera, housing and port, strobes and arms, batteries and cards, spares and tools). Tap the box to tick an item as packed. **Tap the name** to change the name or the **weight in kg**, to switch its bag, or to delete it. **+ Add to …** adds your own item with its weight; **+ New list** adds a list of your own (for example a snorkel kit); **Rename or remove list** and **Reset to the standard lists** ask before they do anything.
* **Bags:** every item goes in the **Dive bag** (check-in) or the **Camera carry-on**: tap the small *Dive bag* / *Carry-on* label on an item to move it. The weights of all items add up per bag.
* **Baggage weight:** type your airline's allowance for the **dive bag**, the **carry-on** and, if the airline counts a combined weight, **all bags** (standard 23 kg and 7 kg; leave a box empty for no limit). Each bar shows how much is left, turns **orange** within 10 % of the limit and **red** when you are over it.
* **Overview:** the trip that is on now, or the next one to start, shows as a card at the top of the Overview with its countdown and packing status. When there is no trip coming, the card is not there. Tap it to open the trip.
* **Delete this trip** (bottom of the trip) asks first.

---

## 7. Device settings

Open the **Device** tab (you must be connected). Tabs: **General**, **Environment**, **Scuba**, **Freedive**, **Diagnostics**.

| Tab | You can change |
|---|---|
| General | Default mode, **clock** (Sync Now), units, date display, screen timeout, backlight level, power-saving mode |
| Environment | Normal/sea water, high salinity (advanced), altitude |
| Scuba | Safety factor, max PPO₂, gas mix (O₂ %), depth alarm, time alarm |
| Freedive | Max time, six depth alarms |
| Diagnostics | Raw data packets ("Byte Hunter") |

**Every change is confirmed.** You see *"Applying…"*, then the app **reads the value back from the dive computer** and shows:
* **green ✓** *"Backlight set to level 3"*: the device really holds that value;
* **amber** *"Not applied: the dive computer still shows …"*: the device did not accept it (the screen returns to the real value);
* **red** *"The dive computer rejected this change"*.
The clock cannot be read back, so its message is *"Clock set to HH:MM:SS (phone time)"*: sent and not rejected.

> **Always check the settings on the dive computer's own screen before diving.**

---

## 8. Account

Tap your **profile icon**. Sections open and close with a tap.

### Profile picture
When you sign in with **Google**, your **Google profile picture** is used as your avatar automatically (it is copied when you sign in, so a new Google photo shows up the next time you sign in with Google). **Upload picture**: pick a photo of your own, it is cropped to a square and stored in your account; it replaces the Google picture. **Use Google picture** (shown when you have uploaded your own) removes yours and brings the Google picture back; with no Google picture, **Remove** just deletes yours. Below it, **Your name** (shown on the Overview; your Google name is suggested, tap **Save** to keep a name of your own).

### Change password
* **Email login off**: *Set up email login* (see [section 1](#turning-on-email-sign-in-first-time)).
* **Email login on**:
  * **Change password**: enter your **current password**, the **new password** twice (12+ characters) and the **current 6-digit code**. Your authenticator stays the same: no new QR code.
  * **Reset authenticator**: new QR code (needs your current code).
  * **Remove**: turns email login off (needs a code). Google sign-in always keeps working.
* After **5 wrong attempts** an account is locked for 15 minutes.

### Certificates
The **Certificates** tab keeps a scan or photo of each certification card for dive registrations. The cards form a **wallet**: they overlap, each showing its scan with the name and date, and you scroll through them. **Tap a card to open it**: the scan grows to full size with its details and buttons below. Tap another card (or ✕) to close it.
1. Tap **Add a certificate**. Enter a **name** (e.g. *PADI Advanced Open Water*), optionally the **certificate number** and the **date certified**.
2. **Choose file** (PDF, JPEG, PNG or WebP) → **Upload**. Photos are shrunk automatically; a PDF must be **under 1 MB** (otherwise use a photo).
3. An opened card has **Make main**, **Full size** (**Open PDF** for a PDF), **Save**, **Share** (where your browser supports it) and **Delete** (tap twice). A PDF cannot be drawn inside a card on a phone, so it shows as a coloured card with a PDF mark; a photo of the card looks best.
Up to 12 files. The **main** certification is on top with a green ★ Main tag and is the one the Overview shows: open another card and tap **Make main** to choose it. **Use the newest by date instead** goes back to automatic. If you delete the one you chose, it goes back to automatic. Tapping the certification on the Overview opens this tab.

### DAN insurance
* **DAN member number** (required), **plan** (optional, e.g. *DAN Master*) and **valid until**. Tap **Save DAN details**. A badge next to the section title shows *Valid*, *N days left* or *Expired*.
* **Insurance documents**: upload your DAN card or policy exactly like a certification (up to 12 files, kept separate from certifications).
* **Remove** clears the details (uploaded documents stay until you delete them).

### Regulator
Track when to service your regulator.
1. **Add my regulator**: name, type (e.g. *Balanced piston*) and **dives already on it**. *Use my logged dives* fills in your scuba/gauge dive count.
2. From then on the count **rises with every new dive** you sync. **Freedives are not counted** (they do not use a regulator).
3. **Two reminders, whichever comes first:** *Service every [90] dives or every [12] months* (Edit). Put 0 to switch one off, but keep at least one. **Orange** 20 dives (or 2 months) before the limit, **red** at the limit.
4. **Last serviced** (month and year, optional) starts the time reminder. Without it only the dives remind you.
5. After a service tap **Reset to 0**, pick the **month and year of the service** (month and year are enough) and tap *Reset counter*: counting starts again after your latest logged dive and the service is added to the **Service history** (newest first, with how many dives the regulator had).
One regulator is tracked. **Edit** changes its name, type, starting count, last service or limits; **Remove** stops tracking. Months are whole calendar months, so a limit can fire up to a month early, on the safe side.

### Help / app version
Shows the **app version**, whether a newer one is available, **Check for update** (clears the cached copy and reloads), **Copy diagnostics**, and quick tips.

**Sign out** is at the bottom of the Account page.

### API & MCP (let other tools and an AI assistant read your data)
Account → **API & MCP** lets another program (a dashboard, a script, a spreadsheet, a phone shortcut) or an **AI assistant** (through an MCP server) **read** your data. A key can only read: it cannot change or delete anything, and it cannot sign in to this app.

**Make a key**
1. Open **Account → API & MCP**.
2. Under **Generate a key** write what it is for (for example *Home dashboard*) and choose how long it works: **7 days, 14 days, 30 days or Unlimited**. Prefer a time limit: an unlimited key keeps working until you revoke it.
3. Choose **what it can read**: **Dive log only** (dives and their depth profiles; the default) or **Everything in the app** (also your places, name and DAN details, the list of certificates, regulator service and trips with packing lists; never the scanned files). Each key in the list says which it is.
4. Tap **Generate key**. The key (it starts with `dm_`) appears in a green box. **Copy it now**: it is shown **only once**. The app keeps only a one-way fingerprint of it, so nobody (not even you or the app) can show it again. Lose it? **Rotate** the key to get a new one.

**Your keys**
Every key is **one line**: a coloured dot (green active, orange when it ends within 3 days, red expired, grey revoked), its description, and how long it has left (*18 d*, *Never*, *Expired*, *Revoked*), then small buttons. **Tap the line** to open its details: the first letters of the key, when it was made, when it was **last used** (updated at most once an hour) and the exact expiry date.
* **↻ Rotate**: the same key gets a **new secret and a fresh time limit** (a 7-day key is good for 7 more days). **The old secret stops working at once**, so update your tool with the new key. An expired key can be rotated back to life.
* **⊘ Revoke**: switches the key off for good. It stays in the list, greyed out, until you delete it.
* **Delete** (bin, for revoked or expired keys): removes it from the list.
* Each of these buttons first turns red and says **Sure?**; tap it again within 4 seconds to do it. Rotating shows the new key once, in the green box.
* You can have **10 active keys** (one for each tool is a good habit: then you can cut one off without touching the others).

**Using the API**
The menu itself shows your own address and a ready-to-copy example. In short:
* **Base address:** `https://<your address>/api/v1`
* **Send the key in a header:** `Authorization: Bearer dm_...` (or `X-API-Key: dm_...`). Never put it in the web address.
* **Endpoints** (all read-only `GET`):
  * `/ping`: checks that the key works.
  * `/summary`: number of dives and dive time per computer (Cosmiq+, Peregrine) and kind (scuba, freedive), and the time of the last dive.
  * `/dives`: your dives, newest first. Options: `limit` (1-500, default 100; at most 10 with `include`), `cursor` (the `nextCursor` of the last answer: next page), `order=asc|desc`, `from` and `to` (days like `2025-03-14`), `device=cosmiq|peregrine`, `kind=scuba|freedive`, `location=Tulamben`, `uploadedSince=2025-04-01T10:00:00Z` (only dives added after that: fetch just what is new), `include=samples` (adds the depth profile) or `include=raw` (also the Cosmiq+ device bytes).
  * `/dives/{id}`: one dive with its depth samples (`?include=raw` for the raw bytes).
* **A dive looks like:** `id`, `device`, `kind`, `mode`, `startedAt`, `durationSec`, `maxDepthM`, `minTempC`, `o2Percent`, `diveNumber`, `location`, `note`, `buddy`, `position` (`{lat, lon}` where you put the place on the map, else `null`) and `uploadedAt`.
* **Example:**
  ```bash
  curl -H "Authorization: Bearer dm_YOUR_KEY" "https://<your address>/api/v1/dives?kind=scuba&limit=2"
  ```
* Errors come as `{"error": "invalid_key", "message": "..."}` with status 400 (bad option), 401 (missing, invalid, expired or revoked key), 404 or 405 (this API only reads).

**MCP server (for an AI assistant)**
MCP is the standard way to let an AI assistant read data from an app. The **MCP server** card in the same section shows this app's own address (`https://<your address>/mcp`) and three ready-to-copy ways to connect an MCP client:
* **Config file:** the usual `mcpServers` block with the address and your key in an `Authorization: Bearer` header.
* **Command:** `npx -y mcp-remote <address> --header "Authorization: Bearer <key>"`, for clients that start a local program (needs Node.js).
* **Address + key:** the address, the header name and the header value for apps that have a form for a custom connector. If an app has just one *API key* box, paste the key alone (the server also reads it from an `x-api-key` header).

Use a key made for **Everything**: **Make a key that can read everything** in the card does the choosing for you. Right after you generate a key the snippets are filled in with it (until you leave the page); later they show `dm_YOUR_KEY`, because a key is never shown twice. A key for the dive log only works too, but then the assistant only gets the dive tools.

The tools are all read only: `get_overview`, `dive_statistics`, `list_dives`, `get_dive` (with the depth profile on request), `list_places`, `get_profile`, `list_certificates`, `get_regulator`, `list_trips` and `get_trip`. The assistant can answer questions like *which trip had my deepest dive*, *how many dives did I do in Komodo*, *when is my regulator due* or *how heavy is my dive bag*. Totals count a dive recorded by two computers once. Some apps (for example web chat apps) only accept servers that use a sign-in screen and cannot send a key: if yours does not accept the key, use a client that does (a desktop app or a command-line client).

The same extra data is on the REST API for keys made for Everything: `/stats`, `/overview`, `/profile`, `/certificates`, `/regulator`, `/places`, `/trips` and `/trips/{id}` (`/stats` and `/overview` also work with a dive-log key; the others answer 403).

**Good to know**
* Depth is in metres, temperature in °C, durations in seconds. `startedAt` is the dive computer's own clock (no time zone).
* A dive recorded by **both** computers appears **once per computer** (see `device`); the app's Overview counts it once, the API leaves that choice to your tool.
* A **Cosmiq+** dive has `samples` only when the depth profile stored for it really belongs to it (`profileStatus`: `complete`, `partial` or `unavailable`). The app can recover some older profiles that the Cosmiq+ itself overwrote; the API does not, so a few old dives have `unavailable` there.
* Treat a key like a password: do not post it online. If it leaks, **Revoke** it. If you remove your email from the list of allowed users, all your keys stop.
* Please keep it to a few requests per second: the app runs on free hosting.

---

---

## 9. Understanding your dive data

* **Depth** is calculated from the pressure the device recorded, **assuming seawater** (like the device does).
* **Minimum temperature** comes from the dive header and is the true minimum, which can be a little lower than the lowest value on the chart.
* **Time since last dive** is counted from the end of the previous dive to the start of this one.
* **Profile memory is a ring.** The Cosmiq+ keeps depth profiles in a fixed-size memory (about the last 128 dives) and overwrites the oldest. Dive Manager matches every profile to the dive it really belongs to, recovers dives the device itself cannot read under their own number, and marks overwritten ones *summary only*. **Sync after every trip**: each new dive overwrites an old profile on the device.
* **Peregrine dives** come from the Shearwater Cloud file (or Bluetooth) you imported: values and depth samples are exactly what Shearwater Cloud wrote (the dive number is the Peregrine's own when the file has it, otherwise the order of your imported dives). From a Shearwater Cloud database the values are decoded from the dive computer's own records (depth, duration, temperature, first gas, depth samples) and the dive number is your Shearwater Cloud logbook number; from UDDF they are what Shearwater Cloud wrote.
* **Two computers, one dive:** if you wore both and both logged the same dive, the Overview totals, the last dive and the regulator counter count it **once and use the Cosmiq+ record**. Both stay visible in their own log; the Peregrine copy is marked *also on Cosmiq+*, and the Overview says how many were counted once.
  * The same dive is recognised when the two records **overlap in time** (the computers' clocks are often a few minutes apart) or when the clocks are **exactly one or two hours apart** (time zone or daylight saving) and the dive has the same length and depth. A dive on the Peregrine only is added.
  * Limits: this is matching by time, length and depth, so two real dives of the same size exactly 1-2 hours apart while one clock is also off by that much could be confused. Very short Peregrine records (under a minute, at the surface) are counted as dives like any other.
* **The Cosmiq+ dive log has no GPS** or location information; locations are what you type.
* The device clock has no time zone: dive times are shown exactly as the dive computer recorded them.

---

## 10. Privacy and security

* Dive Manager runs in the owner's own Cloudflare account. Your data (dives, picture, files, DAN details, regulator) is in a private database, visible only to accounts on the allow-list, and each person only sees their own.
* Passwords are processed in your browser and never sent to the server in plain form; authenticator codes work once.
* Uploaded files are checked by their real content, never run as web pages, and only the owner can read them.
* Bluetooth is handled in your browser. Cloudflare never connects to the dive computer.

---

## 11. Troubleshooting

| Problem | What to try |
|---|---|
| "This browser can't use Bluetooth" | Use Chrome/Edge, or Bluefy on iPhone/iPad. |
| Can't find the dive computer | Wake it, keep it close, make sure Bluetooth is on and no other app is connected to it. |
| Sync stops or times out | Tap **Cancel**/wait, then sync again: downloaded dives are kept and it continues. |
| A dive is missing | **Import → Cosmiq+ → Re-check every dive**. |
| A chart says *summary only* | The device overwrote that profile; nothing can bring it back. Sync after each trip. |
| "Not applied: the dive computer still shows …" | Try again; check the device's screen; reconnect if it keeps happening. |
| Signed out / "reload the page to sign in again" | Reload; sign in again. Unsent edits are kept and retried. |
| Authenticator code rejected | Check your phone's clock is automatic; each code works once, so wait for the next one. Locked after 5 failures: wait 15 minutes or use Google sign-in. |
| Lost authenticator | Sign in with Google → Account → Change password → *Reset authenticator* (needs the current code), or ask the owner to remove the email login. |
| Something looks outdated | Account → Help → **Check for update**. |
| Still stuck | Account → Help → **Copy diagnostics** and send it with a description. |

---

## 12. Safety

Dive Manager is **unofficial** software. Always confirm your dive computer's settings on its own screen, never rely on the app for life-safety decisions, and follow your regulator manufacturer's and your insurer's own rules; the service counter and DAN validity are reminders, not authorities. Dive safe.
