import type { ComponentProps } from 'react';
import { CalendarDays } from 'lucide-react';

export function formatBookingDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

type BookingDateInputProps = Pick<ComponentProps<'input'>, 'id' | 'min' | 'onChange' | 'aria-invalid'> & {
  value: string;
};

export default function BookingDateInput({ value, ...props }: BookingDateInputProps) {
  return (
    <div className="relative flex min-w-0 items-center justify-between gap-2 rounded-nagi border border-nagi-border/30 bg-white px-3 py-3 font-sans text-sm focus-within:ring-2 focus-within:ring-nagi-gold/50 sm:px-4">
      <span aria-hidden="true" className={`whitespace-nowrap ${value ? 'text-nagi-cardEdge' : 'text-nagi-muted'}`}>
        {value ? formatBookingDate(value) : 'DD/MM/YYYY'}
      </span>
      <CalendarDays aria-hidden="true" className="hidden size-4 shrink-0 text-nagi-muted sm:block" />
      {/* Keep the native picker and its accessibility semantics across browsers. */}
      <input
        {...props}
        type="date"
        value={value}
        className="absolute inset-0 size-full min-w-0 cursor-pointer text-base opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full"
        onClick={event => event.currentTarget.showPicker?.()}
      />
    </div>
  );
}
