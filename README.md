# 🎄 Christmas Magic

A snowy Christmas theme for Claude Code, built as a mod. It is made mainly for the Code tab of the Claude desktop app.

![Night scene: northern lights, Santa's sleigh, a lit tree and a cabin](docs/night.jpg)

![Day scene: a sunny, snowy morning](docs/day.jpg)

*Previews of the background scene on its own.*

## What you get

| Part | What changes |
| --- | --- |
| Background | Falling snow, string lights, a decorated tree, gifts and a cozy cabin. Dark mode adds a moon, northern lights and Santa's sleigh. Light mode is a snowy morning. |
| Colors | Pine green in dark mode and warm cream in light mode, with red, green and gold accents, code included |
| Messages | Your messages are wrapped in red or green paper with gold edges. Claude's replies sit on gold-bordered cards with storybook headings. |
| Tool rows | Matching rounded cards |
| Working text | "Untangling the lights", "Feeding the reindeer" and friends |
| Countdown | Sleeps until Christmas, above the message box |
| Sound | Crackling fire, soft wind, sleigh bells and a bit of *Jingle Bells* when Claude finishes. Off until you press the speaker in the session's title bar. |

## Install

You need a version of Claude Code that supports mods (built with 2.1.354).

**Claude desktop app (Code tab):** click **+** next to the prompt box, then **Plugins**, **Add marketplace**, enter `Otterdays/christmas-magic`, then **Add plugin**.

**Terminal session prompt:**

```text
/plugin install christmas-magic --marketplace Otterdays/christmas-magic
```

Answer `y` to add the marketplace, then choose a scope.

**Shell:**

```text
claude plugin install christmas-magic --marketplace Otterdays/christmas-magic
```

## Good to know

- The full look (background, colors, messages, sound) draws in the desktop and mobile apps. A terminal gets the countdown and working text.
- Permission prompts always keep the app's normal look. Code blocks and the message box only pick up the new colors.
- Your accessibility settings (font, contrast, reduced motion) take priority over the theme.
- To remove it, disable or uninstall the `christmas-magic` plugin.

## Make it yours

| File | What to edit |
| --- | --- |
| `hooks/register.tsx` | Colors, message styles, sounds, working phrases and countdown |
| `hooks/scene.ts` | The background, as one SVG string |
| `hooks/make-colors.js` | Color helper that ships with Claude Code's mod tooling. Leave it as is. |

Check your changes with:

```text
claude plugin validate .
claude plugin test .
```

Merry Christmas! 🎅
