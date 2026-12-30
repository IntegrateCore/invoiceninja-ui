/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */

import { TipTapEditor } from '../TipTapEditor';

interface Props {
  value?: string | undefined;
  onChange: (value: string) => unknown;
  label?: string;
  disabled?: boolean;
  handleChangeOnlyOnUserInput?: boolean;
}

export function MarkdownEditor(props: Props) {
  return (
    <div className="mt-4">
      <TipTapEditor
        label={props.label}
        value={props.value}
        onValueChange={props.onChange}
        disabled={props.disabled}
      />
    </div>
  );
}
