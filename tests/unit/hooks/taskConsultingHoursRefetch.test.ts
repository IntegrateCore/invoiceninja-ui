import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { expect, it, vi } from 'vitest';
import { useRefetch } from '../../../src/common/hooks/useRefetch';
import { ConsultingHoursWarning } from '../../../src/pages/tasks/common/components/ConsultingHoursWarning';

const request = vi.hoisted(() => vi.fn());
vi.mock('$app/common/helpers/request', () => ({ request }));
vi.mock('$app/common/helpers', () => ({ endpoint: () => '/consulting_hours' }));
vi.mock('$app/common/hooks/useCurrentCompany', () => ({
  useCurrentCompany: () => ({ id: 'company' }),
}));
vi.mock('react-i18next', () => ({
  useTranslation: () => [(key: string) => key, { language: 'en' }],
}));
vi.mock('$app/components/Alert', () => ({ Alert: () => null }));

it('refreshes the client balance and task warning after open task time changes', async () => {
  const cache = new QueryClient();
  const detail = ['/api/v1/clients', 'client'];
  const list = ['/api/v1/clients', '/api/v1/clients?status=active'];
  cache.setQueryData(detail, { consulting_hours_balance: 4 });
  cache.setQueryData(list, [{ consulting_hours_balance: 4 }]);
  let balance = 4;
  request.mockImplementation(async () => ({
    data: {
      data: {
        consulting_hours_balance: balance,
        consulting_hours_funded: true,
        consulting_hours_warn_at: 2,
      },
    },
  }));

  let refresh!: ReturnType<typeof useRefetch>;
  function TaskForm() {
    refresh = useRefetch();
    return createElement(ConsultingHoursWarning, { clientId: 'client' });
  }

  let view!: ReactTestRenderer;
  try {
    await act(async () => {
      view = create(
        createElement(QueryClientProvider, { client: cache }, createElement(TaskForm))
      );
    });
    expect(request).toHaveBeenCalledTimes(1);
    balance = 1.5;
    await act(async () => refresh(['tasks']));
    expect(cache.getQueryState(detail)?.isInvalidated).toBe(true);
    expect(cache.getQueryState(list)?.isInvalidated).toBe(true);
    expect(request).toHaveBeenCalledTimes(2);
  } finally {
    act(() => view.unmount());
    cache.clear();
  }
});
