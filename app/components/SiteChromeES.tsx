"use client";
import HotelNameText from "./HotelNameText";
import { AlternateLanguageLink, LanguageChooser } from "./LanguageChooser";
import { findSiteRoute, siteRoutes } from "../data/site-routes";

import { expediaUrl, hotelsUrl } from "../data/hotel";
import StayCalendar from "./StayCalendar";
import HotelInformationContact from "./HotelInformationContact";
import { useEffect, useState } from "react";
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';


const tripAdvisor = "https://www.tripadvisor.com/Hotel_Review-g2336594-d24005682-Reviews-Hotel_BlueThree_Chancay-Chancay_Lima_Region.html";
const linktree = "https://linktr.ee/bluethree";
const mapsUrl = "https://www.google.com/maps/place/Hotel+BlueThree+Chancay+%7C+Hoteles+en+Chancay+%26+Huaral/@-11.5491071,-77.260408,15.39z/data=!4m9!3m8!1s0x91068921449d21a5:0x7351952174e4f1fe!5m2!4m1!1i2!8m2!3d-11.5453985!4d-77.2588947!16s%2Fg%2F11rsr5p47y?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D";
const address = "Residencial Buena Vista – Las Tres Pirámides, Chancay 15130, Perú";


export function SiteHeader() {
 const HotelHeading = usePathname() === siteRoutes.home.es ? "h1" : "p";
 const [menuOpen,setMenuOpen]=useState(false);
 const [rooms,setRooms]=useState(1);
 const [today,setToday]=useState("");
 const [checkIn,setCheckIn]=useState("");
 const [checkOut,setCheckOut]=useState("");
 function nextDay(date:string){
  const day=new Date(date+"T00:00:00Z");
  day.setUTCDate(day.getUTCDate()+1);
  return day.toISOString().slice(0,10);
 }
 useEffect(()=>{
  const timer=window.setTimeout(()=>{
   const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Lima",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
   setToday(date);
   setCheckIn(date);
   setCheckOut(nextDay(date));
  },0);
  return ()=>window.clearTimeout(timer);
 },[]);
 const validDates=Boolean(today && checkIn && checkOut && checkIn>=today && checkOut>checkIn);
 const message=`Hola, quisiera consultar precios y disponibilidad.\nEntrada: ${checkIn}\nSalida: ${checkOut}\nHabitaciones: ${rooms}`;
 return <>
      <header className="site-header">
        <div className="hotel-top-navigation"><button className="menu-toggle" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button><LanguageChooser language="es" /></div>
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Hotel BlueThree, ir al inicio" onClick={() => setMenuOpen(false)}>
            <Image className="brand-logo" src="/organized_photos/brand/logo2.jpeg" alt="" width={88} height={88} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.classList.remove("brand-fallback-hidden"); }} /><span className="brand-mark brand-fallback-hidden" aria-hidden="true">B<span>3</span></span>
          </Link>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} id="main-navigation" aria-label="Navegación principal">
            <Link href="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <a href="/habitaciones" onClick={() => setMenuOpen(false)}>Habitaciones</a>
            <a href="/informacion-del-hotel" onClick={() => setMenuOpen(false)}>Información de Hotel</a>
            <a href="/galeria" onClick={() => setMenuOpen(false)}>Galería</a>
            <a href="/ubicacion" onClick={() => setMenuOpen(false)}>Ubicación</a>
            <a href="/gastronomia" onClick={() => setMenuOpen(false)}>Cafetería</a>
            <a href="/eventos" onClick={() => setMenuOpen(false)}>Eventos</a>
            <a href="/contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          </nav>
          <div className="header-actions">
            
            <a className="header-cta" href="https://wa.me/message/IPFK3E5CKTNGK1" target="_blank" rel="noopener noreferrer">Reservar <span aria-hidden="true">↗</span></a>
            
          </div>
        </div>
      </header>

      <section className="hotel-search-widget" aria-label="Consulta de estadía">
        <div className="hotel-search-inner">
          <div className="hotel-search-identity">
            <HotelHeading className="hotel-search-name"><HotelNameText /></HotelHeading>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{address} <span aria-hidden="true">↗</span></a>
          </div>
          <form className="hotel-search-form" onSubmit={event=>{
            event.preventDefault();
            if(validDates) window.open("https://wa.me/51914046710?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
          }}>
            <StayCalendar locale="es-PE" today={today} checkIn={checkIn} checkOut={checkOut} onCheckIn={date=>{
              setCheckIn(date);
              if(!checkOut || checkOut<=date) setCheckOut(nextDay(date));
            }} onCheckOut={setCheckOut}/>
            <label className="hotel-bed-choice">
              <span className="sr-only">Número de habitaciones</span>
              <select value={rooms} onChange={event=>setRooms(Number(event.target.value))}>
                {Array.from({length:16},(_,index)=>index+1).map(count=><option key={count} value={count}>{count} {count===1 ? "habitación" : "habitaciones"}</option>)}
              </select>
            </label>
            <button className="hotel-search-submit" type="submit" disabled={!validDates}>Consultar precios ↗</button>
          </form>
        </div>
        <p className="hotel-search-disclaimer">Fechas mostradas según la hora de Perú. Confirma disponibilidad, tarifas y condiciones directamente con el hotel.</p>
      </section>

 </>;
}
export function SiteFooter({ children }: { children: React.ReactNode }) {
 const pathname = usePathname().replace(/\/$/, "") || "/";
 const home = siteRoutes.home.es;
 const links = Object.values(siteRoutes).filter(route => route !== siteRoutes.policies);
 const pageLabel = findSiteRoute(pathname)?.labels.es;
 return (
      <footer className="site-footer">
        <div className="footer-breadcrumbs">
          <nav aria-label="Ruta de navegación" className="footer-breadcrumbs-inner">
            <ol>
              <li><a href="/ubicacion">Ubicación</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Peru">Perú</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Chancay%2C%20Huaral%2C%20Peru">Chancay</a></li>
              <li><span aria-hidden="true">/</span><Link href={home} aria-current={pathname === home ? "page" : undefined}><HotelNameText /></Link></li>
              {pathname !== home && pageLabel && <li><span aria-hidden="true">/</span><span aria-current="page">{pageLabel}</span></li>}
            </ol>
          </nav>
        </div>
        <div className="footer-inner">
          <div className="footer-split">
          <div className="footer-help">
            <h2>¿En qué podemos ayudar?</h2>
            <HotelInformationContact language="es" />
          </div>
          <div className="footer-main">
            <div className="footer-column">

              {links.map(({ es: href, labels }) => <Link key={href} href={href}>{labels.es}</Link>)}
            </div>
            <div className="footer-column">

              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Reservar en Tripadvisor ↗</a>
              <a href="https://www.booking.com/searchresults.html?aid=390156&amp;label=duc511jc-10CAsosQFCE3RyZXMtYXJib2xlcy1henVsZXNIM1gDaKcCiAEBmAEzuAEHyAEP2AED6AEB-AEBiAIBqAIBuAKmhYjYBsACAdICJGVlNTI4NjhkLTY0YTUtNDg3MS1hZGRlLWI3ZTEwYTE5YWVlZtgCAeACAQ&amp;redirected=1&amp;city=-341519&amp;highlighted_hotels=15241340&amp;hlrd=user_sh&amp;source=hotel&amp;keep_landing=1" target="_blank" rel="noopener noreferrer">Reservar en Booking.com ↗</a>
              <a href={expediaUrl} target="_blank" rel="noopener noreferrer">Reservar en Expedia ↗</a>
              <a href={hotelsUrl} target="_blank" rel="noopener noreferrer">Reservar en Hotels.com ↗</a>
              <a href={linktree} target="_blank" rel="noopener noreferrer">Consultar al hotel ↗</a>
              <a href="/politicas">Políticas del hotel</a>
            </div>
            
          </div>
          </div>
          <div className="footer-bottom">
            <AlternateLanguageLink language="es" />
            <Link href="/">Volver arriba ↑</Link>
          </div>
        </div>
        {children}
      </footer>
 );;
}
