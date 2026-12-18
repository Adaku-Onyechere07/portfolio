import type { JSX } from 'react';

const Footer = (): JSX.Element => {
  return (
    <div className="mt-[40px] w-full bg-panel px-[25px] py-[25px] text-center font-light">
      <p>&copy; {new Date().getFullYear()} Adaku Onyechere <i className="fa-solid fa-heart text-brand" />. All
        rights reserved.
      </p>
    </div>
  );
};

export default Footer;