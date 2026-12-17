import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  MEAL_PLANS,
  MealPlan,
  SERVICE_AREAS,
  ServiceArea,
} from '../data/tiffinData';

interface OrderDrawerProps {
  isOpen: boolean;
  selectedPlanId: MealPlan['id'];
  onSelectPlan: (planId: MealPlan['id']) => void;
  onClose: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  selectedPlanId,
  onSelectPlan,
  onClose,
}) => {
  const [slot, setSlot] = useState<'Lunch (12:00 – 1:15 PM)' | 'Dinner (7:30 – 8:45 PM)'>(
    'Lunch (12:00 – 1:15 PM)'
  );
  const [area, setArea] = useState<ServiceArea>('Rasayani');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedPlan =
    MEAL_PLANS.find((plan) => plan.id === selectedPlanId) ?? MEAL_PLANS[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!address.trim()) {
      setError('Please enter your hostel, society, or office address.');
      return;
    }

    setError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`TB-${randomCode}`);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B2B2B]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FFFDF8] h-full overflow-y-auto shadow-2xl border-l border-[#2B2B2B]/10 flex flex-col">
        <div className="px-6 py-5 border-b border-[#2B2B2B]/10 flex items-center justify-between gap-4 bg-[#FFF6E5]">
          <div>
            <p className="text-xs font-medium text-[#2F6B3C]">
              TiffinBox Booking · Ghar jaisa khana
            </p>
            <h2
              id="order-drawer-title"
              className="font-heading font-bold text-lg text-[#2B2B2B]"
            >
              {submittedRef ? 'Request received' : 'Book your tiffin'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order drawer"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#2B2B2B] hover:bg-[#2B2B2B]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1">
          {submittedRef ? (
            <div className="space-y-5 py-4">
              <div className="w-12 h-12 rounded-full bg-[#2F6B3C] text-white flex items-center justify-center">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#2F6B3C] tabular-nums">
                  Booking reference · {submittedRef}
                </p>
                <h3 className="font-heading font-bold text-2xl text-[#2B2B2B]">
                  Shukriya, {name.trim()}!
                </h3>
                <p className="text-sm text-[#5C554C] leading-relaxed">
                  We have noted your request for{' '}
                  <strong className="text-[#2B2B2B]">{selectedPlan.name}</strong>{' '}
                  ({selectedPlan.priceDisplay}) in{' '}
                  <strong className="text-[#2B2B2B]">{area}</strong>. This is a
                  sample preview order — no payment was charged.
                </p>
              </div>

              <div className="rounded-xl border border-[#2B2B2B]/10 bg-[#FFF6E5] p-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554C]">Selected plan</span>
                  <span className="font-semibold text-[#2B2B2B]">
                    {selectedPlan.name}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554C]">Amount</span>
                  <span className="font-semibold text-[#2B2B2B] tabular-nums">
                    {selectedPlan.priceDisplay}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554C]">Delivery slot</span>
                  <span className="font-medium text-[#2B2B2B]">{slot}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554C]">Area</span>
                  <span className="font-medium text-[#2B2B2B]">{area}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-[#2B2B2B]/20 text-[#2B2B2B] font-semibold text-sm hover:bg-[#FFF6E5] transition-colors cursor-pointer"
                >
                  Book another dabba
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#2F6B3C] hover:bg-[#24552F] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Back to page
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">
                  1. Choose your plan
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {MEAL_PLANS.map((plan) => {
                    const active = plan.id === selectedPlanId;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => onSelectPlan(plan.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          active
                            ? 'border-[#2F6B3C] bg-[#FFF6E5]'
                            : 'border-[#2B2B2B]/12 bg-white hover:border-[#2B2B2B]/30'
                        }`}
                      >
                        <div>
                          <p className="font-heading font-semibold text-sm text-[#2B2B2B]">
                            {plan.name}
                          </p>
                          <p className="text-xs text-[#5C554C]">{plan.unitNote}</p>
                        </div>
                        <span className="font-heading font-bold text-sm text-[#2B2B2B] tabular-nums shrink-0">
                          {plan.priceDisplay}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="order-area"
                    className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                  >
                    2. Area
                  </label>
                  <select
                    id="order-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value as ServiceArea)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] focus:outline-none focus:border-[#2F6B3C]"
                  >
                    {SERVICE_AREAS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-slot"
                    className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                  >
                    3. Delivery slot
                  </label>
                  <select
                    id="order-slot"
                    value={slot}
                    onChange={(e) =>
                      setSlot(
                        e.target.value as
                          | 'Lunch (12:00 – 1:15 PM)'
                          | 'Dinner (7:30 – 8:45 PM)'
                      )
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] focus:outline-none focus:border-[#2F6B3C]"
                  >
                    <option value="Lunch (12:00 – 1:15 PM)">
                      Lunch (12:00 – 1:15 PM)
                    </option>
                    <option value="Dinner (7:30 – 8:45 PM)">
                      Dinner (7:30 – 8:45 PM)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-name"
                  className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Priya Sharma"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                >
                  Mobile number
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                >
                  Hostel, society, or office address
                </label>
                <textarea
                  id="order-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Building name, room/flat no., nearby landmark"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#B91C1C] bg-[#FEE2E2] px-3.5 py-2 rounded-lg"
                >
                  {error}
                </p>
              )}

              <div className="pt-2 border-t border-[#2B2B2B]/10 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C554C]">Plan total</span>
                  <span className="font-heading font-bold text-lg text-[#2B2B2B] tabular-nums">
                    {selectedPlan.priceDisplay}
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#E8871E] hover:bg-[#D47612] text-[#2B2B2B] font-heading font-semibold text-base transition-colors cursor-pointer"
                >
                  Confirm {selectedPlan.name.toLowerCase()}
                </button>
                <p className="text-xs text-center text-[#5C554C]">
                  Pay on delivery (UPI or cash) · Confirmation call before dispatch
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
