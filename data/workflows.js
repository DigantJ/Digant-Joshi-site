// n8n-style workflow diagrams drawn as SVG. Each node sits at (x, y) on a canvas
// of size `width` x `height`. Edges are [fromId, toId]. Set `inactive` for dashed nodes.

export const workflows = {
  pharmacy: {
    width: 560,
    height: 300,
    nodes: [
      { id: 'trigger', x: 32, y: 112, icon: 'clock', accent: '#ff6d5a', lines: ['Daily 9 AM'] },
      { id: 'patients', x: 172, y: 42, icon: 'db', lines: ['Patients', '(sample)'] },
      { id: 'find', x: 312, y: 42, icon: 'code', lines: ['Find Refills', 'Due'] },
      { id: 'remind', x: 452, y: 42, icon: 'chat', inactive: true, lines: ['Send Refill', 'Reminder'] },
      { id: 'stock', x: 172, y: 182, icon: 'db', lines: ['Stock (sample)'] },
      { id: 'low', x: 312, y: 182, icon: 'code', lines: ['Build Low', 'Stock Alert'] },
      { id: 'alert', x: 452, y: 182, icon: 'chat', inactive: true, lines: ['Send Owner', 'Alert'] },
    ],
    edges: [
      ['trigger', 'patients'],
      ['trigger', 'stock'],
      ['patients', 'find'],
      ['find', 'remind'],
      ['stock', 'low'],
      ['low', 'alert'],
    ],
  },
  cement: {
    width: 930,
    height: 310,
    nodes: [
      { id: 'hook', x: 27, y: 122, icon: 'bolt', accent: '#ff6d5a', lines: ['Enquiry', 'Webhook'] },
      { id: 'calc', x: 162, y: 122, icon: 'code', lines: ['Calculate', 'Quote'] },
      { id: 'build', x: 297, y: 122, icon: 'code', lines: ['Build Quote', 'HTML'] },
      { id: 'reply', x: 432, y: 47, icon: 'arrow', lines: ['Reply to', 'Enquirer'] },
      { id: 'prep', x: 432, y: 197, icon: 'code', lines: ['Prepare', 'Approval'] },
      { id: 'mail', x: 567, y: 197, icon: 'mail', inactive: true, lines: ['Email to Owner'] },
      { id: 'wait', x: 702, y: 197, icon: 'pause', lines: ['Wait for', 'Approval'] },
      { id: 'send', x: 837, y: 197, icon: 'chat', inactive: true, lines: ['Send to', 'Customer'] },
    ],
    edges: [
      ['hook', 'calc'],
      ['calc', 'build'],
      ['build', 'reply'],
      ['build', 'prep'],
      ['prep', 'mail'],
      ['mail', 'wait'],
      ['wait', 'send'],
    ],
  },
  promise: {
    width: 560,
    height: 300,
    nodes: [
      { id: 'reply', x: 32, y: 42, icon: 'bolt', accent: '#ff6d5a', lines: ['Customer', 'Reply'] },
      { id: 'understand', x: 172, y: 42, icon: 'ai', lines: ['Understand', 'Reply'] },
      { id: 'decide', x: 312, y: 42, icon: 'code', lines: ['Decide and', 'Save'] },
      { id: 'back', x: 452, y: 42, icon: 'arrow', lines: ['Send Back'] },
      { id: 'morning', x: 32, y: 182, icon: 'clock', accent: '#ff6d5a', lines: ['Every', 'Morning'] },
      { id: 'digest', x: 172, y: 182, icon: 'code', lines: ['Owner', 'Digest'] },
    ],
    edges: [
      ['reply', 'understand'],
      ['understand', 'decide'],
      ['decide', 'back'],
      ['morning', 'digest'],
    ],
  },
}
