import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 29, label: 'Privacy information', title: 'Privacy information',
  seoTitle: 'Privacy Information | A1 Termite & Pest Control',
  metaDescription: 'How A1 Termite & Pest Control handles customer enquiries and personal information.', hero: {},
  sections: [
    {
      blocks: [
        {
          type: 'text',
          text: 'Updated 22 December 2026. This page explains how A1 Termite & Pest Control handles information you provide when contacting us through this website.'
        }
      ]
    },
    {
      title: 'Information we collect',
      blocks: [
        {
          type: 'text',
          text: 'When you request a quote or contact us, we may collect your name, contact details, property or site address, and information you provide about the pest problem. Website service providers may also process technical information needed to operate the site and form and to measure visits.'
        }
      ]
    },
    {
      title: 'Why we use it',
      blocks: [
        {
          type: 'text',
          text: 'We use enquiry information to respond, discuss a suitable pest-control service, prepare quotes, organise appointments and keep records relevant to those services.'
        }
      ]
    },
    {
      title: 'Service providers',
      blocks: [
        {
          type: 'text',
          text: 'We use website, form and email services to help receive and manage enquiries. Other providers may be involved in hosting, administration or business communications. Their systems may process or store information outside Australia.'
        }
      ]
    },
    {
      title: 'Keeping information secure',
      blocks: [
        {
          type: 'text',
          text: 'We take reasonable steps to handle personal information appropriately and limit access to those who need it for providing or administering our services. No internet transmission can be guaranteed completely secure.'
        }
      ]
    },
    {
      title: 'Access, correction and questions',
      blocks: [
        {
          type: 'text',
          text: 'To ask about information you have provided, request a correction or raise a privacy concern, please call [0406 161 308](tel:+61406161308). We will review the request and respond as appropriate.'
        }
      ]
    },
    {
      title: 'Updates',
      blocks: [{ type: 'text', text: 'We may update this notice as the services and website change. Please check this page for the latest version.' }]
    }
  ]
};
