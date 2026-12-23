import { expect, test } from 'claude-code/testing'

test('the backdrop draws', async $ => {
  const ui = await $.ui.mount({
    plugin: 'christmas-magic',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'christmas', plugin: 'christmas-magic', glass: { blur: 14, opacity: 0.68 } },
  })
  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
