import { abn } from '../../business-details';
import { PageContent } from '../page-content.model';

/** Facebook and Instagram lead forms link to this page, so its address must stay /privacy-policy. */
export const page: PageContent = {
  pageNumber: 29, label: 'Privacy policy', title: 'Privacy policy',
  seoTitle: 'Privacy Policy | A1 Termite & Pest Control',
  metaDescription: 'How A1 Termite & Pest Control collects, uses and protects the personal information you share on our website, by phone or in our Facebook and Instagram forms.',
  parent: null,
  hero: { lead: 'How we collect, use and protect your personal information.' },
  sections: [
    {
      blocks: [
        {
          type: 'text',
          text: `Updated 25 December 2026. This policy explains how A1 Termite & Pest Control (ABN ${abn}) handles personal information. It covers this website, our calls and visits, and the forms you complete in our Facebook and Instagram ads.`
        }
      ]
    },
    {
      title: 'Information we collect',
      blocks: [
        {
          type: 'list',
          items: [
            '**Contact details:** your name, phone number and, if you give it, your email address.',
            '**Property details:** your suburb or address, the type of property and how to access it.',
            '**Details of the job:** the pest problem, photos you send us, and what we need to know to plan a safe treatment, such as children, pets or health concerns.',
            '**Service records:** quotes, bookings, inspection findings, treatments and payments.',
            '**Website information:** the pages visited, the type of device and browser, approximate location, and the ad or link that brought you here.'
          ]
        },
        { type: 'text', text: 'If you tell us about a health concern, we use it only to plan a safe treatment.' }
      ]
    },
    {
      title: 'How we collect it',
      blocks: [
        {
          type: 'text',
          text: 'We collect most information directly from you, when you complete a form, call, message or meet us. Sometimes it comes from a person arranging the work, such as a property manager, landlord or tenant.'
        }
      ]
    },
    {
      id: 'facebook-instagram-forms',
      title: 'Facebook and Instagram forms',
      blocks: [
        {
          type: 'text',
          text: 'When you complete one of our forms on Facebook or Instagram, Meta sends us the answers you submit, such as your name, phone number, email address and suburb. This policy governs that information once we receive it. We use it to contact you about your enquiry, prepare a quote and provide the service you asked about.'
        },
        { type: 'text', text: 'Meta handles the information it keeps under [its own privacy policy](https://www.facebook.com/privacy/policy/).' }
      ]
    },
    {
      title: 'How we use it',
      blocks: [
        {
          type: 'text',
          text: 'We use personal information to reply to you, prepare quotes, arrange appointments, carry out inspections and treatments safely, take payment, follow up on our work and keep the records the law requires. We also use it to understand how our website and ads are working.'
        },
        { type: 'text', text: 'We do not sell personal information. If we send you reminders or offers, you can ask us to stop at any time.' }
      ]
    },
    {
      title: 'Analytics, cookies and advertising',
      blocks: [
        { type: 'text', text: 'We use Cloudflare Web Analytics to count visits to this website. It does not use cookies.' },
        {
          type: 'text',
          text: 'We may advertise through Google and Meta, which owns Facebook and Instagram. They may use cookies, pixels and similar tools on this website to record that you visited or sent an enquiry. This helps us measure our ads and show them to people who may need pest control. We may also give them limited enquiry details in scrambled form, such as a phone number or email address, to check whether an ad led to the enquiry.'
        },
        {
          type: 'text',
          text: 'You can limit this in [Google’s My Ad Center](https://myadcenter.google.com/) and [Meta’s ad preferences](https://www.facebook.com/adpreferences/), or block cookies in your browser. This website still works without them.'
        }
      ]
    },
    {
      title: 'Who we share it with',
      blocks: [
        { type: 'text', text: 'We share personal information only where it is needed, with:' },
        {
          type: 'list',
          items: [
            'our technicians and contractors, so they can do the work',
            'companies that run our website, email, phone, booking and payment systems',
            'the property manager, owner or tenant involved in the booking',
            'Google and Meta, as described above',
            'government agencies, insurers and advisers, where the law requires or allows it.'
          ]
        },
        { type: 'text', text: 'Some of these companies, including Cloudflare, Google and Meta, may store or process information outside Australia, including in the United States.' }
      ]
    },
    {
      title: 'Keeping it secure',
      blocks: [
        {
          type: 'text',
          text: 'We limit access to people who need it and take reasonable steps to protect personal information from misuse and loss. No website or email is completely secure, so please leave out anything you would not want to send online.'
        },
        { type: 'text', text: 'We keep information only for as long as we need it for the service, follow-up, tax or legal reasons. Then we delete it or remove the details that identify you.' }
      ]
    },
    {
      title: 'See, correct or delete your information',
      blocks: [
        {
          type: 'text',
          text: 'You can ask what information we hold about you, and ask us to correct or delete it. Call [0406 161 308](tel:+61406161308) or [send us a message](/content/contact-us#quote). We may need to confirm who you are first, and we aim to reply within 30 days. If the law requires us to keep something, we will tell you.'
        }
      ]
    },
    {
      title: 'Questions and complaints',
      blocks: [
        {
          type: 'text',
          text: 'If you are unhappy with how we have handled your information, please tell us first so we can put it right. If we have not resolved it within 30 days, you can [complain to the Office of the Australian Information Commissioner](https://www.oaic.gov.au/privacy/privacy-complaints/lodge-a-privacy-complaint-with-us) or call its enquiries line on [1300 363 992](tel:1300363992).'
        }
      ]
    },
    {
      title: 'Changes to this policy',
      blocks: [{ type: 'text', text: 'If the way we handle information changes, we will update this page and the date at the top.' }]
    }
  ]
};
