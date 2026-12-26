import Image from "next/image";
import Link from "next/link";

export default function BrandLink() {
  return (
    <Link className="wordmark" href="/" aria-label="WhyChanged home">
      <Image
        className="wordmark-dark"
        src="/branding/whychanged-logo-dark.svg"
        alt=""
        width={284}
        height={64}
        loading="eager"
      />
      <Image
        className="wordmark-light"
        src="/branding/whychanged-logo-light.svg"
        alt=""
        width={284}
        height={64}
        loading="eager"
      />
    </Link>
  );
}
