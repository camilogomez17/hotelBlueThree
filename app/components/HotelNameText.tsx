import { Fragment } from "react";
import { hotelDisplayName, hotelName, hotelStars } from "../data/site-routes";

export default function HotelNameText({ text = hotelDisplayName }: { text?: string }) {
  if (text.toLowerCase() === hotelDisplayName.toLowerCase()) {
    return <span className="inline-block whitespace-nowrap max-md:text-[clamp(14px,5.5vw,30px)] max-md:tracking-[-0.045em]">{text.slice(0, hotelName.length)}{" "}<span className="hotel-name-stars">{hotelStars}</span></span>;
  }
  return text.split(hotelStars).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <span className="hotel-name-stars">{hotelStars}</span>}
      {part}
    </Fragment>
  ));
}
