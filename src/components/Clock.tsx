import { useEffect, useState } from 'react';
import { Card } from './Card';
import { ICON_CLOCK } from './icons';
import { MoscowClockSkeleton } from './Skeletons';

const TIME_ZONE = 'Europe/Moscow';

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

const MoscowClock = () => {
  const [now, setNow] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const tick = () => {
      const instant = new Date();
      setNow(timeFormatter.format(instant));
      setDate(dateFormatter.format(instant));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (now === '') return <MoscowClockSkeleton />;

  return (
    <Card label="~/current_time" icon={ICON_CLOCK} wrapperClassName="flex-1">
      <p className="mt-1 text-xl"><b>{now}</b></p>
      <p className='-mt-1'><small>{date.replace(/^./, (char) => char.toLowerCase())}</small></p>
      <p className='-mt-1'><small className="opacity-60">{TIME_ZONE}</small></p>
    </Card>
  );
};

export default MoscowClock;
