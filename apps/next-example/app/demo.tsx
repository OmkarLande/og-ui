'use client';

import { useState } from 'react';
import { themes } from '@og-ui/tokens';
import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  Checkbox,
  Dialog,
  Input,
  Menu,
  MenuItem,
  MenuSeparator,
  Pagination,
  Popover,
  Select,
  Slider,
  Switch,
  Tabs,
  useTheme,
  useToast,
  type Mode,
} from '@og-ui/react';

export function Demo() {
  const { theme, setTheme, mode, setMode } = useTheme();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);

  return (
    <>
      <Card title="Theme">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Select label="Theme" value={theme} onChange={(e) => setTheme(e.target.value)}>
            {themes.map((t) => (
              <option key={t.name} value={t.name}>
                {t.label}
              </option>
            ))}
          </Select>
          <Select label="Mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
            <option value="auto">Auto</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </Select>
        </div>
      </Card>

      <Card title="Controls" footer={<Button variant="primary" onClick={() => toast('Saved', { variant: 'success' })}>Save</Button>}>
        <Input label="Email" type="email" placeholder="you@example.com" hint="We never share it." />
        <Checkbox label="Email me receipts" defaultChecked />
        <Switch label="Notifications" defaultChecked />
        <Slider label="Volume" defaultValue={40} />
      </Card>

      <Card title="Overlays">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button onClick={() => setOpen(true)}>Open dialog</Button>
          <Popover trigger={<Button>Popover</Button>}>Anyone with the link can view it.</Popover>
          <Menu trigger={<Button>Actions ▾</Button>} label="Project actions">
            <MenuItem onClick={() => toast('Renamed')}>Rename</MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <MenuSeparator />
            <MenuItem danger onClick={() => toast('Deleted', { variant: 'danger' })}>
              Delete
            </MenuItem>
          </Menu>
        </div>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Delete project?"
          description="This removes all 24 files. You can't undo it."
          footer={
            <>
              <Button variant="ghost" data-og-close="">
                Cancel
              </Button>
              <Button variant="danger" data-og-close="delete">
                Delete
              </Button>
            </>
          }
        />
      </Card>

      <Tabs
        label="Settings"
        items={[
          { value: 'profile', label: 'Profile', content: 'Name, photo and timezone.' },
          { value: 'billing', label: 'Billing', content: 'Plan, payment method and invoices.' },
        ]}
      />

      <Accordion single>
        <AccordionItem title="What is OG UI?" open>
          One component library, many design themes.
        </AccordionItem>
        <AccordionItem title="Does it need React?">No. These are thin wrappers over the CSS classes.</AccordionItem>
      </Accordion>

      <Pagination page={page} pageCount={12} onPageChange={setPage} />
    </>
  );
}
