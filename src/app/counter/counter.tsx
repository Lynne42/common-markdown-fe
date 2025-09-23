'use client';

import { useState } from 'react';
import {useTranslations} from 'next-intl';
import { Button } from "antd";

export default function CounterComponent() {

  const t = useTranslations('counter');

  const [count, setCount] = useState(0);

  return (
    <p>
      This component is rendered on the client:
      <Button
        onClick={() => setCount(n => n - 1)}>
        {t('decrement')}
      </Button>
      {count}
      <Button
        onClick={() => setCount(n => n + 1)}>
        {t('increment')}
      </Button>
    </p>
  );
}