import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Frequently asked questions', parent: null, title: 'Pest control questions, answered',
  seoTitle: 'Pest Control FAQs Melbourne | Pricing, Preparation & Treatment',
  metaDescription: 'Answers to common Melbourne pest control questions, including costs, appointment availability, preparation, pets, termites and follow-up.',
  hero: {},
  sections: [
    {
      blocks: [
        {
          type: 'text',
          text: 'If this is your first time arranging pest control, you may have questions about cost, preparation or what happens afterwards. Here are answers to common enquiries. For instructions specific to your property, speak to our technicians before the appointment.'
        }
      ]
    },
    {
      title: 'Bookings and pricing',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does pest control cost?',
              answer: ['All services start from $180, except termite and commercial work, which are by free quote. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.']
            },
            {
              question: 'Do you charge for a quote?',
              answer: ['You can request a free quote. Where an on-site inspection is required as a separate paid service, its cost will be explained before booking.']
            },
            {
              question: 'Can you come today or on the weekend?',
              answer: ['Same-day and flexible weekend appointments may be available. Contact us to check.']
            }
          ]
        }
      ]
    },
    {
      title: 'Before and after treatment',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'Do I need to leave the building?',
              answer: ['The instructions depend on the product and treatment. We will tell you whether people or animals need to leave and when it is appropriate to re-enter.']
            },
            {
              question: 'Should I clean before the service?',
              answer: ['Some services benefit from cleaning beforehand, while others need evidence left undisturbed. Follow the instructions for your specific pest.']
            },
            {
              question: 'What about pets or aquariums?',
              answer: ['Tell us before treatment. Animals and aquariums may need to be removed, protected or otherwise managed according to the treatment requirements.']
            },
            {
              question: 'Why can I still see insects after a treatment?',
              answer: ['Some methods take time, and new insects can emerge or enter the property. Contact us if you are concerned about the level of activity.']
            }
          ]
        }
      ]
    },
    {
      title: 'Termites, follow-up and commercial work',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'Can I treat suspected termites myself?',
              answer: ['Leave the area undisturbed and arrange an assessment. General insect sprays are not a substitute for termite management.']
            },
            {
              question: 'Do you offer a warranty?',
              answer: ['Any applicable warranty or follow-up arrangement depends on the pest, method and conditions. We explain it before work starts. Your rights under Australian Consumer Law are not excluded.']
            },
            {
              question: 'Do you offer ongoing commercial servicing?',
              answer: ['Yes. We can discuss suitable inspection, monitoring and treatment intervals for the premises.']
            }
          ]
        }
      ]
    },
    {
      title: 'Before you accept a quote',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'What is included in the price?',
              answer: ['Ask which pests, rooms, outdoor areas and visits are included. We will explain any separate inspection or specialist service before you accept the quote.']
            },
            {
              question: 'Can I send a photo of the pest?',
              answer: ['Yes. A clear photo taken safely can help us understand your enquiry, although it may not replace an inspection.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Ask us a question or request a quote', href: '/contact' }] }
      ]
    }
  ],
  related: [{ label: 'Contact A1', href: '/contact' }, { label: 'Request a quote', href: '/contact#quote' }]
};
