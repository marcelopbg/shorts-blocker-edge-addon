# Shorts Blocker — Edge Addon

A Microsoft Edge extension that blocks YouTube Shorts. Available in two editions depending on your use case.

---

## Editions

### Standard Edition

Designed for personal use. Includes a popup with toggles to control blocking behaviour.

**Features:**
- **Block Shorts toggle** — enable or disable Shorts blocking at any time via the popup
- **Strict Mode toggle** — extends blocking to more surfaces (see below)

**What gets blocked (regular mode):**
- Shorts shelf on the YouTube homepage
- Shorts link in the sidebar navigation

**What strict mode blocks that regular mode doesn't:**
- Shorts appearing in video search results
- Shorts tab and shelf on creator channel pages
- Mobile Shorts shelf and grid (m.youtube.com)
- Mobile Shorts tab and bottom navigation button

---

### Org Edition

Designed for schools and organizations deploying via browser policy. No user interface — blocking is always on and cannot be toggled by the user.

**Features:**
- Always-on Shorts blocking (no toggle)
- Blocks Shorts on both `www.youtube.com` and `m.youtube.com`
- Redirects direct navigation to `youtube.com/shorts` back to the YouTube homepage
- No popup or GUI — suitable for managed/policy deployments

**What gets blocked:**
- Shorts shelf on the YouTube homepage (desktop & mobile)
- Shorts link in the sidebar navigation (desktop)
- Mobile Shorts shelf and grid
- Mobile Shorts tab and bottom navigation button
- Creator channel Shorts tab (mobile)
- Direct URL navigation to `/shorts`

---

## Comparison

| Feature | Standard | Standard (Strict) | Org |
|---|:---:|:---:|:---:|
| Homepage Shorts shelf | ✅ | ✅ | ✅ |
| Sidebar Shorts link | ✅ | ✅ | ✅ |
| Search results Shorts | ❌ | ✅ | ❌ |
| Creator channel Shorts | ❌ | ✅ | ❌ |
| Mobile (m.youtube.com) | ❌ | ✅ | ✅ |
| Mobile nav Shorts button | ❌ | ✅ | ✅ |
| Redirect `/shorts` URL | ❌ | ❌ | ✅ |
| User toggle | ✅ | ✅ | ❌ |
| Policy deployable | ❌ | ❌ | ✅ |

---

## Installation

1. Clone or download this repository
2. Open Edge and go to `edge://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select either the `standard-edition` or `org-edition` folder

---

## License

GNU General Public License v3.0 — see [https://www.gnu.org/licenses/](https://www.gnu.org/licenses/) for details.
