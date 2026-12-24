// The React components that share their events with og-ui.js. Used by tests/react.spec.js.
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { createElement as h, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  OgCommand,
  OgCopyField,
  OgDropzone,
  OgMessage,
  OgNumberInput,
  OgPrompt,
  OgSidebar,
  OgStep,
  OgSteps,
} from '@og-ui/react';

window.calls = [];
document.addEventListener('og-copy', (e) => window.calls.push(`copied ${e.detail.text}`));
const items = ['Alpha', 'Beta', 'Gamma'].map((label) => ({
  id: label,
  label,
  keywords: label === 'Gamma' ? 'third' : '',
  onSelect: () => window.calls.push(label),
}));

function App() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(true);
  return h(
    'main',
    null,
    h('button', { onClick: () => setOpen(true) }, 'Open commands'),
    h('button', { 'data-og-open': 'command' }, 'Open natively'),
    h(OgCommand, { id: 'command', open, onOpenChange: setOpen, items }),
    h(OgDropzone, { title: 'Drop files', onFiles: (files) => window.calls.push(files.map((f) => f.name).join()) }),
    h(OgCopyField, { value: 'whsec_1234', secret: true }),
    h(OgPrompt, { onSend: (text) => window.calls.push(`sent ${text}`) }),
    h(OgMessage, { copyText: 'answer' }, 'Answer'),
    h(OgSteps, null, h(OgStep, { status: 'waiting', title: 'Deploy', onApprove: () => window.calls.push('approved') })),
    h('button', { onClick: () => setLocked(!locked) }, 'Lock or unlock'),
    h(OgNumberInput, {
      label: 'Seats',
      defaultValue: 2,
      readOnly: locked,
      onChange: (e) => window.calls.push(`seats ${e.target.value}`),
    }),
    h(OgSidebar, { id: 'nav', label: 'Workspace', onCollapsedChange: (c) => window.calls.push(`collapsed ${c}`) }),
  );
}

createRoot(document.getElementById('root')).render(h(App));
