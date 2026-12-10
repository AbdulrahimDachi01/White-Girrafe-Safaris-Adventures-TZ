import React from "react";
import { usePage } from "../usePage.js";
import homeCss from "../styles/home.css?raw";
import policyCss from "../styles/policy.css?raw";

// the Home page styles give the navigation and footer their exact sizes and layout; the policy styles follow
const css = homeCss + "\n" + policyCss;

export default function Policy() {
  usePage({ css, script: "", title: "Booking & Cancellation Policy | White Giraffe Safaris & Adventures" });
  async function downloadPolicy(e) {
    e.preventDefault();
    const url = "/docs/booking-cancellation-policy.pdf";
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("not found");
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Booking-and-Cancellation-Policy.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    } catch (err) {
      window.location.href = url;
    }
  }
  return (
    <>
      <main className={"pol"}>
        <section className={"pol-hero"}>
          <p className={"pol-eyebrow"}>Travel Information</p>
          <h1>Booking &amp; Cancellation Policy</h1>
          <p className={"pol-lead"}>Summary policy attachment for client quotes and invoices.</p>
          <p className={"pol-date"}>Effective Date: [Insert Date]</p>
          <a className={"pol-btn"} href={"/docs/booking-cancellation-policy.pdf"} download={"Booking-and-Cancellation-Policy.pdf"} onClick={downloadPolicy}>Download Full Policy PDF</a>
        </section><figure className={"pol-photo"}><img src={"/assets/hotel-policy.webp"} srcSet={"/assets/hotel-policy-sm.webp 640w, /assets/hotel-policy.webp 1000w"} sizes={"(max-width: 900px) 100vw, 1000px"} alt={"Cancellation policies sign at a hotel reception"} width={"1000"} height={"563"} decoding={"async"} /></figure>

        <div className={"pol-wrap"}>
          <section className={"pol-intro"}><div className={"pol-intro-text"}>
            <h2>Please read these terms before you book</h2>
            <p>Your booking is an agreement between you and White Giraffe Safaris &amp; Adventures. These terms explain how payments work, what changes and cancellations cost, and what is required of you before you travel. Reviewing them now helps avoid surprises later, and they apply to every quote and invoice we issue.</p>
          </div></section>

          <section className={"pol-payments"} aria-label="Payment summary">
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>30%</span>
              <h3>Deposit to confirm</h3>
              <p>A non-refundable deposit is required on booking confirmation to secure your reservations.</p>
            </article>
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>70%</span>
              <h3>Final balance</h3>
              <p>The remaining balance is due no later than 30 days before departure.</p>
            </article>
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>100%</span>
              <h3>Booked within 30 days</h3>
              <p>Bookings made within 30 days of departure require full payment on confirmation.</p>
            </article>
          </section>

          <section className={"pol-card"} id={"confirmation"}>
            <header><span className={"pol-num"}>01</span><h2>Confirmation &amp; Payment</h2></header>
            <p><strong>Deposit:</strong> A 30% non-refundable deposit is required upon booking confirmation to secure reservations.</p>
            <p><strong>Final Balance:</strong> The remaining 70% balance is due no later than 30 days prior to departure. Bookings made within 30 days of departure require 100% payment upon confirmation.</p>
            <p><strong>Currency &amp; Fees:</strong> All rates are quoted in USD (or local equivalent). Client bears all bank transfer and currency conversion fees.</p>
          </section>

          <section className={"pol-card"} id={"pricing"}>
            <header><span className={"pol-num"}>02</span><h2>Pricing &amp; Surcharges</h2></header>
            <p>Quoted prices are subject to availability until the deposit clears. Once confirmed, rates are locked unless altered by unforeseen government tax increases, national park conservation fee adjustments, or aviation fuel surcharges.</p>
            <p>International flights, visas, travel insurance, tips, and personal expenses are excluded unless explicitly itemized on your quote or invoice.</p>
          </section>

          <section className={"pol-card"} id={"amendments"}>
            <header><span className={"pol-num"}>03</span><h2>Client Amendments</h2></header>
            <p><strong>Date/Itinerary Changes:</strong> Requests made more than 30 days before departure are subject to availability, a $50 administrative fee, and any third-party supplier rebooking fees. Changes within 30 days of departure are treated as a cancellation and rebooking.</p>
            <p><strong>Name Substitutions:</strong> Permitted up to 14 days prior to departure, subject to third-party name-change fees (e.g., domestic flight tickets).</p>
          </section>

          <section className={"pol-card"} id={"cancellation"}>
            <header><span className={"pol-num"}>04</span><h2>Client Cancellation Schedule</h2></header>
            <p>All cancellations must be submitted in writing. Fees are calculated as a percentage of the total package cost.</p>
            <div className={"pol-table-wrap"}>
              <table className={"pol-table"}>
                <thead>
                  <tr><th scope={"col"}>Notice prior to departure</th><th scope={"col"}>Cancellation fee</th></tr>
                </thead>
                <tbody>
                  <tr><td data-label={"Notice prior to departure"}>More than 60 days</td><td data-label={"Cancellation fee"}>30% (Loss of initial deposit)</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>31 to 60 days</td><td data-label={"Cancellation fee"}>50% of total tour cost</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>15 to 30 days</td><td data-label={"Cancellation fee"}>75% of total tour cost</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>14 days or less / No-Show</td><td data-label={"Cancellation fee"}>100% of total tour cost (No refund)</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Non-Refundable Items:</strong> Scheduled domestic flights, special permits, and peak-season lodge commitments may be 100% non-refundable upon booking regardless of cancellation timing.</p>
            <p><strong>Unused Services:</strong> No refunds are issued for unused accommodations, meals, park entries, or activities once travel has commenced.</p>
          </section>

          <section className={"pol-card"} id={"company"}>
            <header><span className={"pol-num"}>05</span><h2>Company Changes &amp; Force Majeure</h2></header>
            <p>We reserve the right to substitute accommodations or adjust routing of equal or greater standard due to weather, road conditions, or safety. If we cancel a tour (excluding Force Majeure), you will receive a 100% refund of funds paid to us.</p>
            <p>For Force Majeure events (natural disasters, pandemics, civil unrest, border closures), we will work with suppliers to provide a future travel credit or partial refund less unrecoverable supplier costs.</p>
          </section>

          <section className={"pol-card"} id={"insurance"}>
            <header><span className={"pol-num"}>06</span><h2>Insurance &amp; Travel Documents</h2></header>
            <p><strong>Mandatory Coverage:</strong> Comprehensive travel, medical, evacuation, and cancellation insurance is mandatory for all guests.</p>
            <p><strong>Documentation:</strong> Guests are responsible for holding valid passports (6+ months validity), visas, and required vaccination certificates. Denied entry is treated as a client cancellation.</p>
          </section>

          <section className={"pol-card pol-ack"} id={"acknowledgment"}>
            <header><span className={"pol-num"}>07</span><h2>Client Acknowledgment</h2></header>
            <div className={"pol-ack-row"}><div><p>By paying the booking deposit, the client acknowledges and agrees to these summary terms and the full Booking &amp; Cancellation Policy.</p></div><figure className={"pol-ack-photo"}><img src={"/assets/policy-magnifier.webp"} srcSet={"/assets/policy-magnifier-sm.webp 640w, /assets/policy-magnifier.webp 1000w"} sizes={"(max-width: 760px) 100vw, 420px"} alt={"A magnifying glass over the word POLICY"} width={"1000"} height={"667"} loading={"lazy"} decoding={"async"} /></figure></div>
          </section>

          <div className={"pol-foot"}>
            <a className={"pol-btn"} href={"/docs/booking-cancellation-policy.pdf"} download={"Booking-and-Cancellation-Policy.pdf"} onClick={downloadPolicy}>Download Full Policy PDF</a>
            <a className={"pol-back"} href={"/enquiry"}>Go to the request form</a>
          </div>
        </div>
      </main>
      <footer><div className={"wrap"}><div className={"fcols"}><div><a href={"/"} aria-label={"White Giraffe home"} style={{display: "block", marginBottom: "14px"}}><img src={"/assets/logo.png"} alt={"White Giraffe Safaris and Adventures"} style={{height: "105px", width: "auto", display: "block"}} /></a><p style={{maxWidth: "300px"}}>Licensed safari, Kilimanjaro and Zanzibar travel specialists.</p></div><div><h4>Explore</h4><ul><li><a href={"/"}>Home</a></li><li><a href={"/about"}>About Us</a></li><li><a href={"/destinations"}>Destinations</a></li><li><a href={"/safaris"}>Safaris & Tours</a></li><li><a href={"/activities"}>Activities</a></li><li><a href={"/packages"}>Packages</a></li><li><a href={"/enquiry"}>Visit us</a></li><li><a href={"/policy"}>Travel Information</a></li><li><button type={"button"} className={"ft-install"} onClick={function(){window.dispatchEvent(new Event("wg-install-open"));}}>Install Our App</button></li></ul></div><div><h4>Company</h4><ul><li>About us</li><li>Packages</li><li><a href={"/enquiry"}>WhatsApp</a></li></ul></div><div><h4>Contact</h4><ul><li><a href={"mailto:whitegirraffesafaris@gmail.com"}>whitegirraffesafaris@gmail.com</a></li><li><a href={"/enquiry"}>+255 693 067 599</a></li></ul><div className={"li"}>Stone Town, Zanzibar</div></div></div><div className={"social"} aria-label={"Follow us"}><a href={"https://www.instagram.com/white_girrafe_safaris.tz?vrfl=MXRsZzh6Z2g3NDE2bQ=="} target={"_blank"} rel={"noopener"} aria-label={"Instagram"}><svg viewBox={"0 0 24 24"} width={"24"} height={"24"} aria-hidden={"true"}><defs><linearGradient id={"igg"} x1={"0"} y1={"1"} x2={"1"} y2={"0"}><stop offset={"0"} stopColor={"#FDC830"} /><stop offset={".45"} stopColor={"#F37335"} /><stop offset={".75"} stopColor={"#D62976"} /><stop offset={"1"} stopColor={"#962FBF"} /></linearGradient></defs><rect x={"2.5"} y={"2.5"} width={"19"} height={"19"} rx={"5.5"} fill={"none"} stroke={"url(#igg)"} strokeWidth={"2.2"} /><circle cx={"12"} cy={"12"} r={"4.3"} fill={"none"} stroke={"url(#igg)"} strokeWidth={"2.2"} /><circle cx={"17.4"} cy={"6.6"} r={"1.3"} fill={"#D62976"} /></svg></a><a href={"/enquiry"} target={"_blank"} rel={"noopener"} aria-label={"WhatsApp"}><svg viewBox={"0 0 24 24"} width={"24"} height={"24"} aria-hidden={"true"}><path fill={"#25D366"} d={"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.463 3.488A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"} /></svg></a><a href={"mailto:whitegirraffesafaris@gmail.com"} aria-label={"Gmail"}><svg viewBox={"0 0 24 24"} width={"24"} height={"24"} aria-hidden={"true"}><path fill={"#EA4335"} d={"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"} /></svg></a></div><div className={"copy"}><span>© White Giraffe Safaris &amp; Adventures. All rights reserved. Powered by DTechnologies</span><span>Zanzibar · Tanzania</span></div></div></footer>
    </>
  );
}
