import { describe, expect, it } from 'vitest'
import { protocols } from './protocols.js'

const entries = Object.entries(protocols)
const DIRECTIONS = ['forward', 'backward', 'client', 'server']
const MODES = { 'client-server': 2, dns: 3, routing: 3 }

describe('protocol lesson data', () => {
  it('covers the seven protocols the README promises', () => {
    expect(Object.keys(protocols).sort()).toEqual(['arp', 'dhcp', 'dns', 'eigrp', 'http', 'ospf', 'tcp'])
  })

  describe.each(entries)('%s', (_id, p) => {
    it('has a label, an exam answer and at least three steps', () => {
      expect(p.label).toBeTruthy()
      expect(p.exam.length).toBeGreaterThan(40)
      expect(p.steps.length).toBeGreaterThanOrEqual(3)
    })

    it('uses a known drawing mode with the right number of devices', () => {
      expect(Object.keys(MODES)).toContain(p.mode)
      expect(p.nodes).toHaveLength(MODES[p.mode])
    })

    it('gives every step a label and an explanation, with unique labels', () => {
      for (const [label, text] of p.steps) {
        expect(label).toBeTruthy()
        expect(text).toBeTruthy()
      }
      const labels = p.steps.map(([label]) => label)
      // labels are React keys in the step list
      expect(new Set(labels).size).toBe(labels.length)
    })

    it('names a valid packet direction on every client-server and DNS step', () => {
      if (p.mode === 'routing') return
      for (const [label, , direction] of p.steps) {
        expect(DIRECTIONS, `${p.label} / ${label}`).toContain(direction)
      }
    })

    it('has a quiz whose answer is one of its distinct options', () => {
      const { question, options, answer } = p.quiz
      expect(question).toMatch(/\?$/)
      expect(options.length).toBeGreaterThanOrEqual(3)
      expect(new Set(options).size).toBe(options.length)
      expect(Number.isInteger(answer)).toBe(true)
      expect(answer).toBeGreaterThanOrEqual(0)
      expect(answer).toBeLessThan(options.length)
    })
  })
})
