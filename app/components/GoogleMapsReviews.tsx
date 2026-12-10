import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";
import Image from "next/image";


const reviewsUrl = "https://www.google.com/maps/place/Hotel+BlueThree+Chancay+%7C+Hoteles+en+Chancay+%26+Huaral/@-11.5453985,-77.2614696,17z/data=!4m11!3m10!1s0x91068921449d21a5:0x7351952174e4f1fe!5m2!4m1!1i2!8m2!3d-11.5453985!4d-77.2588947!9m1!1b1!16s%2Fg%2F11rsr5p47y?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";

export default function GoogleMapsReviews({ language, mobile = false }: { language: Locale; mobile?: boolean }) {
  const isSpanish = language === "es";

  const rating = isSpanish ? "4.8 de 5" : translate(language, "4.8 out of 5");
  const reviewsLabel = isSpanish ? "Leer 144 opiniones en Google Maps" : translate(language, "Read 144 reviews on Google Maps");

  return (
    <div className="google-maps-reviews">
      <div className="google-maps-review-brand">
        <Image src="/organized_photos/brand/google-maps.svg" width={16} height={23} alt="" />
        <strong>Google Maps</strong>
      </div>
      {mobile ? (
        <div className="tripadvisor-score">
          <span className="google-maps-review-stars" aria-hidden="true">★★★★★</span>
          <strong aria-label={rating}>4.8</strong>
        </div>
      ) : (
        <div>
          <strong>{rating}</strong>{" "}
          <span className="google-maps-review-stars" aria-hidden="true">★★★★★</span>
        </div>
      )}
      <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" aria-label={mobile ? reviewsLabel : undefined}>
        {mobile ? (isSpanish ? "144 opiniones" : translate(language, "144 reviews")) : reviewsLabel} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
