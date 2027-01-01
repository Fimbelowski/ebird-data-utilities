import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { BaseInput, type Props as BaseInputProps } from './BaseInput';

const EXAMPLE_CHECKBOX_INPUT_PROPS: BaseInputProps = {
  checked: true,
  id: 'test_id',
  label: 'Test Label',
  onChange: vi.fn(),
  type: 'checkbox',
};

const EXAMPLE_FILE_INPUT_PROPS: BaseInputProps = {
  accept: '.txt',
  id: 'test_id',
  label: 'Test Label',
  onChange: vi.fn(),
  type: 'file',
};

const EXAMPLE_NUMBER_INPUT_PROPS: BaseInputProps = {
  id: 'test_id',
  max: 100,
  min: 0,
  label: 'Test Label',
  onChange: vi.fn(),
  step: 2,
  type: 'number',
  value: '',
};

describe('BaseInput', () => {
  it('renders a label correctly', async () => {
    const screen = await render(<BaseInput {...EXAMPLE_NUMBER_INPUT_PROPS} />);

    expect(screen.getByText(EXAMPLE_NUMBER_INPUT_PROPS.label)).toBeVisible();
  });

  it('correctly associates the label and the input', async () => {
    const screen = await render(<BaseInput {...EXAMPLE_NUMBER_INPUT_PROPS} />);
    const input = screen.getByLabelText(EXAMPLE_NUMBER_INPUT_PROPS.label);

    expect(input).toBeInTheDocument();
  });

  it('runs the provided onChange function when the input is changed', async () => {
    const screen = await render(<BaseInput {...EXAMPLE_NUMBER_INPUT_PROPS} />);
    const input = screen.getByLabelText(EXAMPLE_NUMBER_INPUT_PROPS.label);

    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}');

    expect(EXAMPLE_NUMBER_INPUT_PROPS.onChange).toHaveBeenCalledOnce();
  });

  it('properly binds the max, min, and step attributes when type is "number"', async () => {
    const screen = await render(<BaseInput {...EXAMPLE_NUMBER_INPUT_PROPS} />);
    const input = screen.getByLabelText(EXAMPLE_NUMBER_INPUT_PROPS.label);

    expect(input).toHaveAttribute('max');
    expect(input).toHaveAttribute('min');
    expect(input).toHaveAttribute('step');
  });

  it('properly binds the accept attribute when type is "file"', async () => {
    const screen = await render(<BaseInput {...EXAMPLE_FILE_INPUT_PROPS} />);
    const input = screen.getByLabelText(EXAMPLE_FILE_INPUT_PROPS.label);

    expect(input).toHaveAttribute('accept');
  });

  it('properly binds the accept attribute when type is "checkbox"', async () => {
    const screen = await render(
      <BaseInput {...EXAMPLE_CHECKBOX_INPUT_PROPS} />,
    );
    const input = screen.getByLabelText(EXAMPLE_CHECKBOX_INPUT_PROPS.label);

    expect(input).toHaveAttribute('checked');
  });
});
