import { company } from './content.js'

const mail = <a href={`mailto:${company.email}`}>{company.email}</a>

export const legalPages = {
  privacy: {
    title: 'Privacy policy',
    body: [
      ['What we collect', 'When you ask for a call back, we receive your name, mobile number, town, the loan you chose and the amount. Do not send Aadhaar, PAN or bank details through this website.'],
      ['Why we use it', 'To call you about the loan you asked for, and to keep a record of that request.'],
      ['Who sees it', 'Our staff, and the lender if you decide to apply. We do not sell your details. The request reaches us by email, and the companies that run our website and email process it for us. Photographs on this site load from Unsplash, and the map from Google. Both can see your IP address.'],
      ['Your choices', <>Write to {mail} to see, correct or delete your details, or to stop our calls.</>],
    ],
  },
  terms: {
    title: 'Terms of use',
    body: [
      ['Information only', 'This website explains our loans. It is not an offer or a promise to lend. Every application is checked first.'],
      ['The calculator', 'The figures are examples on a reducing balance and leave out fees. The rate, charges and instalments that apply to you are the ones in your Key Fact Statement and loan agreement.'],
      ['Your lender', 'The lender is the company named in your loan agreement. Read the agreement before you sign it.'],
      ['Complaints', <>Write to {mail} with your name, mobile number and what went wrong.</>],
      ['Law', 'These terms follow the laws of India.'],
    ],
  },
  refund: {
    title: 'Refunds and cancellation',
    body: [
      ['Paid twice or paid too much', <>Write to {mail} with the date, amount and payment reference. Once we have matched the payment, the extra amount is returned or set against your next instalment, whichever you choose.</>],
      ['Cancelling a loan', 'Your Key Fact Statement says how many days you have to cancel after the money is paid out, and what you need to return.'],
      ['Cancelling a request', <>You can withdraw a call-back request at any time by writing to {mail}.</>],
    ],
  },
}

export default function Legal({ page }) {
  return (
    <article className="wrap legal">
      <h1>{page.title}</h1>
      {page.body.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
    </article>
  )
}
