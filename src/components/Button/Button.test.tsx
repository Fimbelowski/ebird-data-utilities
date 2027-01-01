import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { vi } from 'vitest';

import { Button } from './Button';

describe('Button', () => {
  it('correctly renders children', async () => {
    const screen = await render(<Button onClick={() => {}}>Label</Button>);

    expect(screen.getByText('Label')).toBeInTheDocument();
  });

  it('calls the passed onClick function when clicked', async () => {
    const spyFn = vi.fn();
    const screen = await render(<Button onClick={spyFn}>Label</Button>);

    const button = screen.getByText('Label');
    await button.click();

    expect(spyFn).toHaveBeenCalled();
  });

  it('correctly binds the disabled attribute when the disabled prop is passed in', async () => {
    const screen = await render(
      <Button disabled onClick={() => {}}>
        Label
      </Button>,
    );

    const button = screen.getByText('Label');

    expect(button).toHaveAttribute('disabled');
  });

  it('correctly binds class name when the className prop is passed in', async () => {
    const screen = await render(
      <Button className="p-4" onClick={() => {}}>
        Label
      </Button>,
    );

    const button = screen.getByText('Label');

    expect(button).toHaveClass('p-4');
  });
});
