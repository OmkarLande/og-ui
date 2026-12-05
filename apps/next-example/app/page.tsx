// A server component: static OG UI components render on the server, the interactive
// demo below is a client component.
import { Alert, Avatar, Badge, Card, Progress, Skeleton, Table } from '@og-ui/react';
import { Demo } from './demo';

export default function Page() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, display: 'grid', gap: 16 }}>
      <h1 style={{ margin: 0 }}>OG UI in Next.js</h1>
      <Demo />
      <Card title="Server-rendered" description="These render on the server with no client JS of their own.">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Avatar name="Omkar Lande" color={2} />
          <Badge variant="success">Paid</Badge>
          <Badge variant="accent" solid>
            Pro
          </Badge>
          <Badge variant={3}>Finance</Badge>
        </div>
        <Alert variant="warning" title="Payment pending">
          We'll retry tomorrow.
        </Alert>
        <Progress value={40} aria-label="Upload" />
        <Skeleton shape="text" />
        <Table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th className="og-table__num">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td className="og-table__num">₹4,200</td>
            </tr>
          </tbody>
        </Table>
      </Card>
    </main>
  );
}
