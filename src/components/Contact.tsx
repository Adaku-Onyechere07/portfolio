import { useState } from 'react';
import type { ChangeEvent, FormEvent, JSX } from 'react';
import type { ContactFormData, SocialLink } from '../types';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwzchUji_IPoGg9XJ0SESApHrEwPNVtMs4WD8IjKGym340NdR1vA60FCq9To9BTpXck/exec';

const SOCIAL_LINKS: SocialLink[] = [
  { icon: 'fa-brands fa-instagram', href: 'https://instagram.com/irenosen.oa' },
  { icon: 'fa-brands fa-github', href: 'https://github.com/Adaku-Onyechere07' },
  { icon: 'fa-brands fa-substack', href: 'https://substack.com/@adakueo' },
];

const INITIAL_FORM_DATA: ContactFormData = { name: '', email: '', message: '' };

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (data: ContactFormData): FormErrors => {
  const errors: FormErrors = {};

  if (!data.name.trim()) errors.name = 'Please enter your name.';

  if (!data.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.message.trim()) errors.message = 'Please enter a message.';

  return errors;
};

const Contact = (): JSX.Element => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const form = event.currentTarget;

    // Read straight from the DOM, not React state — autofill doesn't
    // always fire onChange, so state can lag behind what's actually
    // sitting in the fields. This guarantees we send what's really there.
    const rawData = new FormData(form);
    const currentValues: ContactFormData = {
      name: String(rawData.get('name') ?? ''),
      email: String(rawData.get('email') ?? ''),
      message: String(rawData.get('message') ?? ''),
    };

    const validationErrors = validate(currentValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormData(currentValues);
      return;
    }

    const body = new FormData();
    body.append('name', currentValues.name.trim());
    body.append('email', currentValues.email.trim());
    body.append('Message', currentValues.message.trim());

    fetch(SCRIPT_URL, { method: 'POST', body })
      .then(() => {
        setStatusMessage('Message sent successfully');
        form.reset();
        setFormData(INITIAL_FORM_DATA);
        setErrors({});
        setTimeout(() => setStatusMessage(''), 5000);
      })
      .catch((error: Error) => console.error('Error!', error.message));
  };

  return (
    <div id="contact" className="pt-[60px]">
      <div className="px-[8%] max-[960px]:px-[5%]">
        <div className="flex flex-wrap justify-between gap-[40px]">
          <div className="max-w-[35%] flex-[0_0_35%] max-[960px]:mb-[30px] max-[960px]:max-w-full max-[960px]:flex-[0_0_100%]">
            <h1 className="mb-[10px] text-[clamp(28px,4vw,40px)] font-semibold text-white">
              Contact Me
            </h1>

            <p className="mt-[30px] flex items-center gap-[10px] text-[15px]">
              <i className="fa-solid fa-envelope shrink-0 text-[22px]" />
              adakuonyechere06@gmail.com
            </p>
            <p className="mt-[30px] flex items-center gap-[10px] text-[15px]">
              <i className="fa-solid fa-phone shrink-0 text-[22px]" />
              +234 810 993 4735
            </p>

            <div className="mt-[30px] flex flex-wrap gap-[10px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  className="inline-block text-[28px] text-[#ababab] transition-[transform,color] duration-500 hover:text-brand"
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>

            <a
              href="../../assets/images/Adaku Onyechere CV.docx"
              download
              className="mt-[50px] inline-block rounded-[6px] border border-brand bg-brand px-[50px] py-[14px] text-white no-underline transition-colors duration-500 max-[600px]:px-[35px] max-[600px]:py-[12px]"
            >
              Download CV
            </a>
          </div>

          <div className="flex-[1_1_55%] max-[960px]:flex-[0_0_100%]">
            <form
              name="submit-to-google-sheet"
              onSubmit={handleSubmit}
              noValidate
              className="w-full"
            >
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="my-[12px] w-full rounded-[6px] border-0 bg-panel px-[14px] py-[14px] text-[16px] text-white outline-none max-[600px]:text-[15px]"
              />
              {errors.name && (
                <span className="block text-[13px] text-brand">{errors.name}</span>
              )}

              <input
                type="text"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className="my-[12px] w-full rounded-[6px] border-0 bg-panel px-[14px] py-[14px] text-[16px] text-white outline-none max-[600px]:text-[15px]"
              />
              {errors.email && (
                <span className="block text-[13px] text-brand">{errors.email}</span>
              )}

              <textarea
                name="message"
                rows={6}
                placeholder="Your message"
                value={formData.message}
                onChange={handleChange}
                className="my-[12px] w-full rounded-[6px] border-0 bg-panel px-[14px] py-[14px] text-[16px] text-white outline-none max-[600px]:text-[15px]"
              />
              {errors.message && (
                <span className="block text-[13px] text-brand">{errors.message}</span>
              )}

              <button
                type="submit"
                className="mt-[20px] cursor-pointer rounded-[6px] border-none bg-brand px-[60px] py-[14px] text-[16px] text-white max-[600px]:px-[35px] max-[600px]:py-[12px]"
              >
                Submit
              </button>
            </form>
            <span className="mt-[10px] block text-[14px] text-msg-success">
              {statusMessage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;