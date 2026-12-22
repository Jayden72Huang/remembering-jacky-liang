import Image from "next/image";
import { urls, type Locale } from "../content";
import { communityCopy, donationSnapshot, memorialPhoto, publicMessages } from "../memorial-community";
import { ExternalLink } from "./shell";

export function MemorialPhoto({ locale }: { locale: Locale }) {
  const text = communityCopy[locale];
  return <figure className="memorial-photo">
    <Image
      src={memorialPhoto.path}
      width={memorialPhoto.width}
      height={memorialPhoto.height}
      sizes="(max-width: 600px) 78vw, 460px"
      alt={text.photoAlt}
      preload
    />
    <figcaption>{text.photoCaption}</figcaption>
  </figure>;
}

export function PublicMessages({ locale }: { locale: Locale }) {
  const text = communityCopy[locale];
  return <section className="shell section section-grid" aria-labelledby="public-messages-title">
    <div className="section-heading">
      <h2 id="public-messages-title">{text.messages}</h2>
      <p>{text.messagesIntro}</p>
    </div>
    <ul className="public-messages">
      {publicMessages.map((message) => <li key={message.name.en}>
        <details className="fold"><summary>{message.name[locale]}</summary>
          <p>{message.summary[locale]}</p>
          <div className="link-group">
            {message.sources.map((source) => <ExternalLink key={source.href} href={source.href}>{source.label}</ExternalLink>)}
          </div>
        </details>
      </li>)}
    </ul>
  </section>;
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function DonationSnapshot({ locale }: { locale: Locale }) {
  const text = communityCopy[locale];
  return <section className="donation-snapshot" aria-labelledby="donation-snapshot-title">
    <details className="fold">
      <summary><span id="donation-snapshot-title">{text.donations}</span>
        <time className="donation-time" dateTime={donationSnapshot.checkedAt}>{text.checkedAt}</time>
      </summary>
      <p id="donation-snapshot-note">{text.snapshotNote}</p>
      <table aria-labelledby="donation-snapshot-title" aria-describedby="donation-snapshot-note">
        <thead>
          <tr>
            <th scope="col">{text.rank}</th>
            <th scope="col">{text.donor}</th>
            <th scope="col">{text.amount}</th>
          </tr>
        </thead>
        <tbody>
          {donationSnapshot.rows.map(({ rank, name, amount }) => <tr key={name}>
            <td>{rank}</td>
            <th scope="row">{name}</th>
            <td>{dollars.format(amount)}</td>
          </tr>)}
        </tbody>
      </table>
      <ExternalLink href={urls.family + "?modal=donations&tab=top"}>{text.viewDonations}</ExternalLink>
    </details>
  </section>;
}
