import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Snowy morning by day, candlelit pine by night.
const { theme, problems } = makeColors({
  label: 'Christmas magic',
  roles: { accent: '#c4283a', danger: '#c8362b', success: '#1f8a4c', warning: '#b57a12', pro: '#8a4a9e' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f3ebe2',
        'surface-1': '#f9f3ec',
        'surface-2': '#fefbf7',
        'text-primary': '#2b1a1a',
        'text-secondary': '#4f3b38',
        'text-muted': '#685350',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c1c17',
        'surface-1': '#11251e',
        'surface-2': '#162d25',
        'surface-3': '#1a332a',
        'text-primary': '#f8f1e1',
        'text-secondary': '#d5d2bf',
        'text-muted': '#a9b3a2',
      },
    },
  },
})

const wrapped: ThemeMessageRule = {
  color: '#fff8ea',
  borderColor: '#e3b448',
  borderWidth: 2,
  radius: [18, 18, 4, 18],
  paddingX: 16,
  paddingY: 10,
  shadow: { y: 3, blur: 10, color: '#0006' },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'christmas', glass: { blur: 14, opacity: 0.68 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 0.3 },
    // Each message is wrapped in red or green paper with a gold edge.
    UserMessage: [
      { ...wrapped, backgroundColor: '#9c1c2c' },
      { ...wrapped, backgroundColor: '#14573a' },
    ],
    AssistantMessage: {
      color: 'text-primary',
      backgroundColor: 'surface-1',
      borderColor: '#d4a94366',
      borderWidth: 1,
      radius: 14,
      paddingX: 18,
      paddingY: 12,
    },
    ToolUse: { color: 'text-secondary', backgroundColor: 'surface-2', radius: 10, paddingX: 10, paddingY: 3 },
  },
  sound: {
    // A low fire, wind outside, and a sleigh bell now and then.
    ambience: {
      reverb: 0.4,
      layers: [
        { wave: 'brown', drone: true, gain: 0.16, filter: { type: 'lowpass', hz: 300, to: 600 } },
        { wave: 'crackle', scatter: 1.5, gain: 0.12, release: 0.08, pan: -0.4 },
        { wave: 'bell', notes: ['G5', 'C6', 'E6'], scatter: 0.05, gain: 0.07, release: 1.8, pan: 0.4 },
      ],
    },
    cues: {
      send: { reverb: 0.2, layers: [{ wave: 'bell', notes: ['G5', 'C6'], step: 0.09, gain: 0.3, release: 0.5 }] },
      tool: { layers: [{ wave: 'bell', notes: ['E6'], gain: 0.1, release: 0.2 }] },
      // Jingle Bells, first line.
      done: {
        reverb: 0.25,
        layers: [
          { wave: 'bell', notes: ['E5', 'E5', 'E5', 0, 'E5', 'E5', 'E5', 0, 'E5', 'G5', 'C5', 'D5', 'E5'], step: 0.17, gain: 0.3, release: 0.5 },
        ],
      },
      ask: { reverb: 0.2, layers: [{ wave: 'bell', notes: ['C5', 'G5'], step: 0.16, gain: 0.3, release: 0.7 }] },
      error: { layers: [{ wave: 'triangle', notes: ['E4', 'C4'], step: 0.18, gain: 0.25, release: 0.5 }] },
      click: { reverb: 0.4, layers: [{ wave: 'bell', notes: ['C5', 'E5', 'G5', 'C6', 'E6'], gain: 0.25, release: 1 }] },
    },
  },
}

const WORDS = [
  'Wrapping presents',
  'Checking the list twice',
  'Feeding the reindeer',
  'Baking gingerbread',
  'Untangling the lights',
  'Stirring the cocoa',
  'Polishing sleigh bells',
]

const countdown = (now: number): string => {
  const date = new Date(now)
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const year = date.getFullYear()
  const isPast = today > Date.UTC(year, 11, 25)
  const days = Math.round((Date.UTC(isPast ? year + 1 : year, 11, 25) - today) / 86_400_000)

  if (days === 0) {
    return '🎅 Merry Christmas! 🎁'
  }

  return days === 1 ? "🎄 It's Christmas Eve! 🌟" : `🎄 ${days} sleeps until Christmas 🎁`
}

export const register: Register = on => {
  let turns = 0

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('prompt.submit', ($, e, next) => {
    turns += 1

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'christmas') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Snow falling on a cabin and a lit Christmas tree" isInteractive />
  })

  // On desktop the row says which step is running, so only the plain "Working" is swapped.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (e.surface === 'desktop' && e.props.word !== 'Working') {
      return next(e)
    }

    return next({ ...e, props: { ...e.props, word: WORDS[turns % WORDS.length] ?? e.props.word } })
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text key="countdown" dimColor>{countdown(await $.clock.now())}</Text>
      </Box>
    )
  })
}
