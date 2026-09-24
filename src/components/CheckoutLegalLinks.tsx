import { Link } from 'react-router-dom';

type CheckoutLegalLinksProps = {
  className?: string;
};

export default function CheckoutLegalLinks({
  className = '',
}: CheckoutLegalLinksProps) {
  return (
    <p
      className={`text-xs text-gray-500 leading-relaxed ${className}`}
    >
      By continuing with your payment, you agree to our{' '}
      <Link
        to="/terms-and-conditions"
        className="text-gray-400 hover:text-red-500 underline underline-offset-2 transition-colors"
      >
        Terms & Conditions
      </Link>
      ,{' '}
      <Link
        to="/privacy-policy"
        className="text-gray-400 hover:text-red-500 underline underline-offset-2 transition-colors"
      >
        Privacy Policy
      </Link>
      {' '}and{' '}
      <Link
        to="/refund-cancellation"
        className="text-gray-400 hover:text-red-500 underline underline-offset-2 transition-colors"
      >
        Refund / Cancellation Policy
      </Link>
      .
    </p>
  );
}