import { Fragment } from "react";
import { hotelDisplayName, hotelStars } from "../data/site-routes";

export default function HotelNameText({ text = hotelDisplayName }: { text?: string }) {
  return text.split(hotelStars).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <span className="hotel-name-stars">{hotelStars}</span>}
      {part}
    </Fragment>
  ));
}
