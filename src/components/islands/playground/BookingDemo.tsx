import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, RotateCcw, ArrowRight, XCircle, RefreshCw } from 'lucide-react';

interface BookingService {
  id: string;
  name: string;
  duration: string;
  samplePrice: string;
}

const SAMPLE_SERVICES: BookingService[] = [
  { id: 'consult', name: 'General Consultation', duration: '30 min', samplePrice: '$25' },
  { id: 'strategy', name: 'Discovery & Scope Review', duration: '45 min', samplePrice: '$40' },
  { id: 'wellness', name: 'Specialist Assessment', duration: '60 min', samplePrice: '$65' },
  { id: 'followup', name: 'Quick Follow-Up Session', duration: '20 min', samplePrice: '$15' },
];

const SAMPLE_DATES = [
  { id: '2027-01-05', label: 'Tue, Jan 5' },
  { id: '2027-01-06', label: 'Wed, Jan 6' },
  { id: '2027-01-07', label: 'Thu, Jan 7' },
  { id: '2027-01-08', label: 'Fri, Jan 8' },
  { id: '2027-01-11', label: 'Mon, Jan 11' },
];

const TIME_SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

interface ConfirmedBooking {
  ref: string;
  service: BookingService;
  dateLabel: string;
  slot: string;
  guest: string;
  status: 'CONFIRMED' | 'RESCHEDULED' | 'CANCELLED';
}

export function BookingDemo() {
  const [serviceId, setServiceId] = useState(SAMPLE_SERVICES[0].id);
  const [dateId, setDateId] = useState(SAMPLE_DATES[0].id);
  const [slot, setSlot] = useState(TIME_SLOTS[1]);
  const [guest, setGuest] = useState('Alex Perera (Sample)');
  const [booking, setBooking] = useState<ConfirmedBooking | null>(null);
  const [rescheduling, setRescheduling] = useState(false);

  const selectedService = SAMPLE_SERVICES.find((s) => s.id === serviceId) || SAMPLE_SERVICES[0];
  const selectedDate = SAMPLE_DATES.find((d) => d.id === dateId) || SAMPLE_DATES[0];

  const handleConfirm = () => {
    setBooking({
      ref: booking ? booking.ref : `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      service: selectedService,
      dateLabel: selectedDate.label,
      slot,
      guest: guest.trim() || 'Sample Guest',
      status: rescheduling ? 'RESCHEDULED' : 'CONFIRMED',
    });
    setRescheduling(false);
  };

  const handleReset = () => {
    setServiceId(SAMPLE_SERVICES[0].id);
    setDateId(SAMPLE_DATES[0].id);
    setSlot(TIME_SLOTS[1]);
    setGuest('Alex Perera (Sample)');
    setBooking(null);
    setRescheduling(false);
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Web application')}&subject=${encodeURIComponent('Inquiry: Custom Appointment Booking System')}&summary=${encodeURIComponent('Interested in a custom Appointment Booking System similar to the interactive demo (service selection, date/time slots, confirmation, reschedule & cancellation).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Fictional Data
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
            Appointment Booking System
          </h3>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg px-2.5 py-1.5 font-mono text-xs text-ink-muted hover:border-accent/50 hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo</span>
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {/* Step 1: Service */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">1. Choose Service</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {SAMPLE_SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setServiceId(svc.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    serviceId === svc.id
                      ? 'border-accent bg-accent/10 text-ink'
                      : 'border-border-subtle bg-bg text-ink-muted hover:border-accent/40 hover:text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink">{svc.name}</span>
                    <span className="font-mono text-[11px] text-accent">{svc.samplePrice}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-muted">{svc.duration}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Date */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">2. Choose Date</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SAMPLE_DATES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDateId(d.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    dateId === d.id
                      ? 'bg-accent text-neutral-950 font-semibold'
                      : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/40 hover:text-ink'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Time Slot */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">3. Choose Time Slot</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TIME_SLOTS.map((t) => {
                const unavailable = dateId === '2027-01-05' && t === '09:30 AM';
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={unavailable}
                    onClick={() => setSlot(t)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                      unavailable
                        ? 'cursor-not-allowed border border-border-subtle bg-bg-subtle text-ink-muted/40 line-through'
                        : slot === t
                          ? 'bg-accent text-neutral-950 font-semibold'
                          : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/40 hover:text-ink'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    <span>{t}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              4. Sample Guest Name
              <input
                type="text"
                value={guest}
                onChange={(e) => setGuest(e.target.value)}
                maxLength={60}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3 py-2 font-sans text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Summary & Status Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg p-4">
          {booking && !rescheduling ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-ink-muted">Ref: {booking.ref}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    booking.status === 'CANCELLED'
                      ? 'bg-red-500/15 text-red-400'
                      : 'bg-emerald-500/15 text-emerald-400'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="mt-3 flex items-start gap-2">
                {booking.status === 'CANCELLED' ? (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                )}
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {booking.status === 'CANCELLED' ? 'Simulated Booking Cancelled' : 'Simulated Booking Confirmed'}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    No real external appointment or payment was created.
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-1.5 border-t border-border-subtle pt-3 text-xs">
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Service</dt>
                  <dd className="font-medium text-ink">{booking.service.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Date &amp; Time</dt>
                  <dd className="font-mono text-ink">{booking.dateLabel} · {booking.slot}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Guest</dt>
                  <dd className="text-ink">{booking.guest}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Sample Fee</dt>
                  <dd className="font-mono font-semibold text-accent">{booking.service.samplePrice}</dd>
                </div>
              </dl>

              {booking.status !== 'CANCELLED' && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRescheduling(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-accent/50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Reschedule</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBooking({ ...booking, status: 'CANCELLED' })}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                {rescheduling ? 'Reschedule Summary' : 'Appointment Summary'}
              </p>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Service</dt>
                  <dd className="font-semibold text-ink">{selectedService.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Duration</dt>
                  <dd className="font-mono text-ink">{selectedService.duration}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Date</dt>
                  <dd className="font-mono text-ink">{selectedDate.label}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Time Slot</dt>
                  <dd className="font-mono text-ink">{slot}</dd>
                </div>
                <div className="flex justify-between border-t border-border-subtle pt-2">
                  <dt className="text-ink-muted">Sample Price</dt>
                  <dd className="font-mono text-sm font-bold text-accent">{selectedService.samplePrice}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleConfirm}
                className="mt-4 w-full rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-neutral-950 transition hover:opacity-90"
              >
                {rescheduling ? 'Confirm New Time (Simulated)' : 'Simulate Confirmation'}
              </button>
            </div>
          )}

          <div className="mt-5 border-t border-border-subtle pt-3">
            <a
              href={inquiryHref}
              className="inline-flex w-full items-center justify-between rounded-xl border border-accent/35 bg-accent/10 px-3.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-neutral-950"
            >
              <span>Want this for your business?</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
