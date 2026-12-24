import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { OrderItemRow, SummaryLines } from '../components/CartBits.jsx';

const PAYMENTS = [
  ['Cash on delivery', 'Pay when the parcel is in your hands.'],
  ['Vodafone Cash', 'We send a payment request to your wallet number.'],
  ['Card on delivery', 'Pay by card with the courier.'],
];
const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Benha', 'Tanta', 'Other'];

function Field({ id, label, error, children }) {
  return (
    <div className={`field grid gap-[0.4rem] ${error ? 'invalid' : ''}`}>
      <label
        htmlFor={id}
        className="text-[0.66rem] font-extrabold uppercase tracking-[0.24em] text-muted"
      >
        {label}
      </label>
      {children}
      <p className="text-[0.8rem] text-err">{error}</p>
    </div>
  );
}

export default function Checkout() {
  const { cart, placeOrder, toast } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
    pay: 'Cash on delivery',
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const formRef = useRef(null);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: '' }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!cart.length) {
      toast('Your cart is empty');
      navigate('/shop');
      return;
    }
    const phone = form.phone.replace(/[\s-]/g, '');
    const next = {
      name: form.name.trim().length >= 3 ? '' : 'Enter your full name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
        ? ''
        : 'Enter a valid email address.',
      phone: /^01[0125]\d{8}$/.test(phone)
        ? ''
        : 'Enter an 11-digit Egyptian mobile (01…).',
      address: form.address.trim().length >= 8 ? '' : 'Enter your street address.',
      city: form.city ? '' : 'Select your city.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector('.field.invalid input, .field.invalid select')
          ?.focus();
      });
      toast('A few details still need attention');
      return;
    }
    setPlacing(true);
    setTimeout(() => {
      placeOrder({
        customer: form.name.trim(),
        email: form.email.trim(),
        phone,
        address: form.address.trim(),
        city: form.city,
        notes: form.notes.trim(),
        pay: form.pay,
      });
      setPlacing(false);
      navigate('/success');
    }, 700);
  };

  const legend = 'mb-4 font-serif text-[1.5rem] font-semibold';
  const fieldset = 'grid gap-4 border-0';
  const fieldRow = 'grid grid-cols-2 gap-4 max-[820px]:grid-cols-1';

  return (
    <>
      <div className="pb-[1.8rem] pt-[clamp(2.6rem,6vh,4rem)]">
        <p className="eyebrow">Almost yours</p>
        <h2 className="mt-[0.6rem] font-serif text-[clamp(2.8rem,7vw,5.2rem)] font-medium leading-none">
          CHECKOUT
        </h2>
        <ol className="steps">
          <li className="done">Cart</li>
          <li className="current">Details &amp; payment</li>
          <li>Confirmed</li>
        </ol>
      </div>

      <form ref={formRef} onSubmit={submit} noValidate>
        <div className="grid grid-cols-[1.4fr_0.9fr] items-start gap-[clamp(2rem,5vw,4rem)] pb-[4.5rem] max-[820px]:grid-cols-1">
          <div className="grid gap-[2.2rem]">
            <fieldset className={fieldset}>
              <legend className={legend}>Contact</legend>
              <Field id="coName" label="Full name" error={errors.name}>
                <input
                  id="coName"
                  className="field-input"
                  autoComplete="name"
                  placeholder="Mohamed Nasser"
                  value={form.name}
                  onChange={set('name')}
                />
              </Field>
              <div className={fieldRow}>
                <Field id="coEmail" label="Email" error={errors.email}>
                  <input
                    id="coEmail"
                    type="email"
                    className="field-input"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={set('email')}
                  />
                </Field>
                <Field id="coPhone" label="Phone (Egypt)" error={errors.phone}>
                  <input
                    id="coPhone"
                    className="field-input"
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    value={form.phone}
                    onChange={set('phone')}
                  />
                </Field>
              </div>
            </fieldset>

            <fieldset className={fieldset}>
              <legend className={legend}>Shipping</legend>
              <Field id="coAddress" label="Street address" error={errors.address}>
                <input
                  id="coAddress"
                  className="field-input"
                  autoComplete="street-address"
                  placeholder="Building, street, district"
                  value={form.address}
                  onChange={set('address')}
                />
              </Field>
              <div className={fieldRow}>
                <Field id="coCity" label="City" error={errors.city}>
                  <select
                    id="coCity"
                    className="field-input"
                    value={form.city}
                    onChange={set('city')}
                  >
                    <option value="">Select city</option>
                    {CITIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field
                  id="coNotes"
                  label={
                    <>
                      Order notes{' '}
                      <span className="font-medium normal-case tracking-normal">(optional)</span>
                    </>
                  }
                  error=""
                >
                  <input
                    id="coNotes"
                    className="field-input"
                    placeholder="Leave with concierge…"
                    value={form.notes}
                    onChange={set('notes')}
                  />
                </Field>
              </div>
            </fieldset>

            <fieldset className={fieldset}>
              <legend className={legend}>Payment method</legend>
              {PAYMENTS.map(([value, hint]) => (
                <label key={value} className="pay-option">
                  <input
                    type="radio"
                    name="pay"
                    value={value}
                    checked={form.pay === value}
                    onChange={set('pay')}
                  />
                  <span>
                    <strong className="block">{value}</strong>
                    <small className="text-muted">{hint}</small>
                  </span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="summary-card">
            <h3 className="text-[0.74rem] font-extrabold tracking-[0.3em]">ORDER SUMMARY</h3>
            <div>
              {cart.map((item) => (
                <OrderItemRow key={`${item.id}-${item.size}`} item={item} />
              ))}
            </div>
            <SummaryLines />
            <button type="submit" className="btn btn-solid w-full" disabled={placing}>
              {placing ? 'Placing order…' : 'Place order'}
            </button>
            <Link className="text-link justify-self-start" to="/cart">
              ← Back to cart
            </Link>
          </aside>
        </div>
      </form>
    </>
  );
}
