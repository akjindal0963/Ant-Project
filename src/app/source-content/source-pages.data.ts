/* Exact public-facing page copy extracted from A1_Website_Content_Revised.docx. */
export interface SourceContentItem { type: 'heading' | 'paragraph' | 'faq' | 'cta' | 'list'; text?: string; question?: string; items?: string[]; }
export interface SourcePageData { pageNumber: number; sourceLabel: string; slug: string; url: string; seoTitle: string; metaDescription: string; title: string; items: SourceContentItem[]; }
const rawSourcePages: SourcePageData[] = [
  {
    "pageNumber": 1,
    "sourceLabel": "Homepage",
    "slug": "home",
    "url": "/",
    "seoTitle": "Pest Control Melbourne | A1 Termite & Pest Control",
    "metaDescription": "Licensed and insured pest control across Melbourne. Residential and commercial treatments from $180, termite inspections and flexible appointments. Get a free quote.",
    "title": "Professional Termite & Pest Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Pests in your home or workplace can quickly become more than an inconvenience. Whether you're dealing with ants in the kitchen, rodents in the roof, cockroaches in your business or suspected termite activity, our technicians can help identify the problem and recommend the right treatment."
      },
      {
        "type": "paragraph",
        "text": "A1 Termite & Pest Control provides residential and commercial pest control services across Melbourne, with flexible appointments and straightforward pricing."
      },
      {
        "type": "paragraph",
        "text": "Selected pest control treatments from $180."
      },
      {
        "type": "paragraph",
        "text": "Buttons: Get a Free Quote | Call 0406 161 308"
      },
      {
        "type": "paragraph",
        "text": "Trust bar: Licensed & Insured · Residential & Commercial · Same-Day Appointments Subject to Availability · Melbourne-Wide Service"
      },
      {
        "type": "heading",
        "text": "Pest Control Services for Your Home and Business"
      },
      {
        "type": "paragraph",
        "text": "Different pests require different methods of control. Our technicians assess the type of pest, the extent of the activity and the surrounding environment before deciding how to treat the problem."
      },
      {
        "type": "heading",
        "text": "Ant Control"
      },
      {
        "type": "paragraph",
        "text": "Finding ants around your kitchen, bathroom or outdoor areas? We investigate where they are coming from and select a treatment that addresses the infestation rather than just the visible ant trails."
      },
      {
        "type": "heading",
        "text": "Cockroach Control"
      },
      {
        "type": "paragraph",
        "text": "Targeted treatments for homes, apartments, restaurants and commercial kitchens, with attention to breeding areas and hiding places."
      },
      {
        "type": "heading",
        "text": "Rodent Control"
      },
      {
        "type": "paragraph",
        "text": "Rat and mouse management, including inspection of suspected entry points, monitoring, appropriate control methods and advice on reducing future activity."
      },
      {
        "type": "heading",
        "text": "Spider Control"
      },
      {
        "type": "paragraph",
        "text": "Internal and external spider treatments, with attention to common hiding places and areas of frequent activity."
      },
      {
        "type": "heading",
        "text": "Termite Control"
      },
      {
        "type": "paragraph",
        "text": "Termite inspections, active infestation treatments and management systems to reduce the risk of concealed termite entry and damage."
      },
      {
        "type": "heading",
        "text": "Bed Bug Treatment"
      },
      {
        "type": "paragraph",
        "text": "Detailed inspection and treatment of sleeping areas, furniture and other potential hiding places, with follow-up visits where required."
      },
      {
        "type": "heading",
        "text": "Flea & Tick Control"
      },
      {
        "type": "paragraph",
        "text": "Treatment of affected areas, supported by preparation and aftercare instructions."
      },
      {
        "type": "heading",
        "text": "Wasp & Bee Management"
      },
      {
        "type": "paragraph",
        "text": "Assessment of nests and insect activity, with appropriate control or relocation options where available and authorised."
      },
      {
        "type": "heading",
        "text": "Other Pest Services"
      },
      {
        "type": "paragraph",
        "text": "We also assist with silverfish, carpet beetles, carpet moths, millipedes, mealybugs and authorised possum management."
      },
      {
        "type": "cta",
        "text": "View All Pest Control Services"
      },
      {
        "type": "heading",
        "text": "Termites Can Cause Damage Before You Notice Them"
      },
      {
        "type": "paragraph",
        "text": "Termites often remain hidden inside timber, walls and other concealed areas. By the time visible damage appears, activity may already be established elsewhere in the property."
      },
      {
        "type": "paragraph",
        "text": "Our timber pest services help property owners identify signs of termite activity, understand potential risks and decide on the appropriate next steps."
      },
      {
        "type": "paragraph",
        "text": "Termite inspections"
      },
      {
        "type": "paragraph",
        "text": "Active termite treatments"
      },
      {
        "type": "paragraph",
        "text": "Termite prevention"
      },
      {
        "type": "paragraph",
        "text": "Termite management systems"
      },
      {
        "type": "heading",
        "text": "Pre-purchase timber pest inspections"
      },
      {
        "type": "paragraph",
        "text": "If you suspect termites, avoid disturbing the affected area until it has been professionally assessed."
      },
      {
        "type": "cta",
        "text": "Explore Our Termite Services"
      },
      {
        "type": "heading",
        "text": "Residential Pest Control"
      },
      {
        "type": "paragraph",
        "text": "Your home should be a comfortable place to live, not somewhere you constantly have to deal with unwanted pests. From occasional insect problems to established infestations, our technicians assess the affected areas and recommend a suitable course of treatment. We explain preparation before our visit and provide practical advice afterwards."
      },
      {
        "type": "paragraph",
        "text": "We service houses, apartments, townhouses, investment properties and rental accommodation throughout Melbourne."
      },
      {
        "type": "cta",
        "text": "Residential Pest Control"
      },
      {
        "type": "heading",
        "text": "Commercial Pest Management"
      },
      {
        "type": "paragraph",
        "text": "Pest activity can affect business operations, stock, hygiene and customer confidence. A one-off treatment may address an immediate issue, but some premises benefit from regular inspections and monitoring."
      },
      {
        "type": "paragraph",
        "text": "We provide services for restaurants, cafés, commercial kitchens, warehouses, offices, retail premises, schools, childcare centres, property managers, owners corporations and accommodation businesses. Arrangements can be organised around your operating hours and site requirements."
      },
      {
        "type": "cta",
        "text": "Commercial Pest Control"
      },
      {
        "type": "paragraph",
        "text": "Why Choose A1 Termite & Pest Control?"
      },
      {
        "type": "heading",
        "text": "Qualified and Licensed Technicians"
      },
      {
        "type": "paragraph",
        "text": "Our technicians hold Victorian pest control authorisations for the work they undertake, including general and timber pest treatments."
      },
      {
        "type": "heading",
        "text": "Clear Pricing Before Treatment"
      },
      {
        "type": "paragraph",
        "text": "We explain the recommended work and associated costs before proceeding, so you know what is included."
      },
      {
        "type": "heading",
        "text": "The Right Treatment for the Pest"
      },
      {
        "type": "paragraph",
        "text": "We consider the species involved, infestation levels and property conditions rather than applying the same treatment to every problem."
      },
      {
        "type": "heading",
        "text": "Appointments That Work Around You"
      },
      {
        "type": "paragraph",
        "text": "Flexible bookings are available throughout the week, including weekends. Same-day and urgent appointments are subject to availability."
      },
      {
        "type": "heading",
        "text": "Practical Prevention Advice"
      },
      {
        "type": "paragraph",
        "text": "We explain what may be contributing to pest activity and what you can do to reduce the likelihood of it returning."
      },
      {
        "type": "heading",
        "text": "Appropriate Follow-up Support"
      },
      {
        "type": "paragraph",
        "text": "Some pests require monitoring or additional visits. We explain the applicable arrangements and treatment conditions before work begins."
      },
      {
        "type": "paragraph",
        "text": "How Our Pest Control Service Works"
      },
      {
        "type": "heading",
        "text": "Inspection and Identification"
      },
      {
        "type": "paragraph",
        "text": "We assess affected areas, identify signs of pest activity and investigate potential nesting sites, harbourage and entry points."
      },
      {
        "type": "heading",
        "text": "Treatment Recommendation"
      },
      {
        "type": "paragraph",
        "text": "Our technicians explain the options, expected results, preparation requirements and pricing."
      },
      {
        "type": "heading",
        "text": "Professional Treatment"
      },
      {
        "type": "paragraph",
        "text": "The agreed treatment is carried out using suitable methods and products in accordance with applicable requirements."
      },
      {
        "type": "heading",
        "text": "Prevention and Follow-up"
      },
      {
        "type": "paragraph",
        "text": "After treatment, we provide aftercare advice and explain whether further inspections or visits are recommended."
      },
      {
        "type": "heading",
        "text": "Pest Control Across Melbourne"
      },
      {
        "type": "paragraph",
        "text": "We service properties throughout metropolitan Melbourne, including the western, northern, eastern and south-eastern suburbs. Whether you're in Werribee, Tarneit, Point Cook, Craigieburn, Epping, Dandenong, Box Hill or Melbourne CBD, contact us to arrange an appointment."
      },
      {
        "type": "cta",
        "text": "View Our Service Areas"
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "faq",
        "question": "How much does pest control cost?",
        "text": "Selected general treatments start from $180. The price depends on the pest, property size, infestation level and work required."
      },
      {
        "type": "faq",
        "question": "Do you offer same-day appointments?",
        "text": "Yes, subject to technician availability and your location."
      },
      {
        "type": "faq",
        "question": "Are your technicians licensed and insured?",
        "text": "Our technicians hold relevant Victorian authorisations for their work and our business is insured."
      },
      {
        "type": "faq",
        "question": "Do I need to leave my home?",
        "text": "This depends on the products and methods used. We provide preparation and re-entry instructions."
      },
      {
        "type": "faq",
        "question": "Can you treat properties with children and pets?",
        "text": "Yes. Tell us about children, pets, aquariums and other relevant circumstances so we can explain the necessary precautions."
      },
      {
        "type": "faq",
        "question": "How often is pest control needed?",
        "text": "Frequency depends on the property, pest activity and conditions. Commercial properties may require more frequent servicing."
      },
      {
        "type": "faq",
        "question": "Do you provide a warranty?",
        "text": "Applicable periods and follow-up conditions vary by treatment and pest. We explain these before the service proceeds."
      },
      {
        "type": "faq",
        "question": "Do you provide termite inspections?",
        "text": "Yes, including inspections of existing properties and pre-purchase timber pest inspections."
      },
      {
        "type": "paragraph",
        "text": "Let's Get Your Pest Problem Sorted"
      },
      {
        "type": "paragraph",
        "text": "Tell us what pest activity you have noticed, where your property is located and when you would like us to attend. Our team will discuss the options and arrange a suitable appointment."
      },
      {
        "type": "cta",
        "text": "Request a Free Quote | Phone: 0406 161 308"
      }
    ]
  },
  {
    "pageNumber": 2,
    "sourceLabel": "About Us",
    "slug": "about-us",
    "url": "/about-us/",
    "seoTitle": "About A1 Termite & Pest Control | Melbourne",
    "metaDescription": "Meet A1 Termite & Pest Control, a Melbourne pest control business providing licensed general and timber pest services for homes and workplaces.",
    "title": "Pest Control Done With Care and Attention",
    "items": [
      {
        "type": "paragraph",
        "text": "A1 Termite & Pest Control is a locally operated Melbourne business providing pest management for homes, rental properties and commercial premises. Our approach is simple: understand the issue, explain the options and carry out the agreed work properly."
      },
      {
        "type": "paragraph",
        "text": "We know that customers do not want to spend their time chasing a pest controller, trying to understand a confusing quote or wondering what was done at their property. We aim to make each of those steps straightforward."
      },
      {
        "type": "heading",
        "text": "Our Approach to Pest Management"
      },
      {
        "type": "paragraph",
        "text": "Not every insect sighting requires chemical treatment. Sometimes the best starting point is to understand why the pest has appeared, where it is hiding and whether conditions around the property are encouraging it. Our technicians consider those factors when recommending work."
      },
      {
        "type": "paragraph",
        "text": "We hold Victorian general and timber pest authorisations and are insured. Where additional permits or specialist authorisations are required, the work is subject to those requirements."
      },
      {
        "type": "heading",
        "text": "What You Can Expect From Us"
      },
      {
        "type": "paragraph",
        "text": "An explanation of the work, a clear quotation, instructions relevant to your property and honest advice about what a treatment can achieve. If further work is needed, we explain why rather than presenting a one-off service as a permanent fix."
      },
      {
        "type": "paragraph",
        "text": "We can assist with individual household pest issues, termite concerns and ongoing pest management for businesses. Flexible appointments, including weekends, are available by arrangement."
      },
      {
        "type": "heading",
        "text": "Talk to Our Team"
      },
      {
        "type": "paragraph",
        "text": "If you're unsure which service you need, give us a description of the problem. We'll help you decide where to start."
      },
      {
        "type": "heading",
        "text": "What to tell us when you call"
      },
      {
        "type": "paragraph",
        "text": "A photo of the insect, the room or area where it appears and how long you have noticed it can be useful. You do not need to identify the species yourself. If you have already had a treatment, let us know what was done and when."
      },
      {
        "type": "cta",
        "text": "Contact Our Team"
      }
    ]
  },
  {
    "pageNumber": 3,
    "sourceLabel": "General Pest Control",
    "slug": "general-pest-control",
    "url": "/general-pest-control/",
    "seoTitle": "General Pest Control Melbourne | Treatments From $180",
    "metaDescription": "General pest control for Melbourne homes and businesses. Assessment and treatment of common household pests, with prices from $180 on selected services.",
    "title": "General Pest Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "If insects keep appearing around the house or you have several different pest concerns, a general pest control service may be a sensible starting point. We discuss what you are seeing and inspect relevant areas before deciding which treatment is suitable."
      },
      {
        "type": "paragraph",
        "text": "What Can a General Service Cover?"
      },
      {
        "type": "paragraph",
        "text": "Common concerns include ants, spiders, certain cockroaches and other crawling insects. Depending on the agreed service, our technicians may inspect internal rooms, accessible external walls, doorways, window surrounds and sheltered areas where pests congregate."
      },
      {
        "type": "paragraph",
        "text": "Bed bugs, German cockroach infestations, rodents, fleas and termites often need a separate assessment or specialist treatment. They should not be assumed to be included in a general package."
      },
      {
        "type": "paragraph",
        "text": "What Happens During the Visit?"
      },
      {
        "type": "paragraph",
        "text": "We first ask about sightings, previous treatments and any sensitive areas. Suitable products and non-chemical measures are then selected for the pests and conditions found. We explain where treatment is required, what you need to do before we start and how to care for treated areas afterwards."
      },
      {
        "type": "heading",
        "text": "Pricing and Repeat Visits"
      },
      {
        "type": "paragraph",
        "text": "Selected general pest treatments start from $180. The number of rooms, outdoor areas, accessibility and pest activity influence the quotation. If your property requires a specialist service or a later visit, we discuss the cost separately before proceeding."
      },
      {
        "type": "heading",
        "text": "Choosing the right service before you book"
      },
      {
        "type": "paragraph",
        "text": "A few spiders outside a house are a different problem from cockroaches breeding inside kitchen cupboards. Tell us which pests are present and whether they are appearing indoors, outdoors or both. We can then advise whether a general treatment is suitable or a pest-specific appointment would be better. You can also ask us to explain which areas are included in your quote."
      },
      {
        "type": "heading",
        "text": "Common Questions"
      },
      {
        "type": "faq",
        "question": "Is everything sprayed?",
        "text": "No. The approach depends on the pest and may involve targeted treatment, baiting or prevention advice rather than blanket spraying."
      },
      {
        "type": "faq",
        "question": "Can I combine multiple pest problems?",
        "text": "Tell us about each issue when booking. We will explain what can be addressed together and what requires separate work."
      },
      {
        "type": "faq",
        "question": "How long will the treatment last?",
        "text": "Weather, cleaning, pest species and property conditions can affect results. Follow-up arrangements are explained for your specific service."
      },
      {
        "type": "cta",
        "text": "Get a General Pest Control Quote"
      }
    ]
  },
  {
    "pageNumber": 4,
    "sourceLabel": "Residential Pest Control",
    "slug": "residential-pest-control",
    "url": "/residential-pest-control/",
    "seoTitle": "Residential Pest Control Melbourne | House & Apartment Treatments",
    "metaDescription": "Pest control for houses, apartments and rental properties across Melbourne. Get help with insects, rodents and termite concerns.",
    "title": "Pest Control for Melbourne Homes",
    "items": [
      {
        "type": "paragraph",
        "text": "Seeing a trail of ants across the kitchen bench or hearing scratching above the ceiling can be unsettling. The first step is working out what is happening and whether the issue is confined to one room or extends elsewhere."
      },
      {
        "type": "paragraph",
        "text": "We attend houses, units, apartments and townhouses. For tenants and property managers, we can discuss access arrangements and treatment requirements with the relevant contact."
      },
      {
        "type": "heading",
        "text": "Working Around Your Household"
      },
      {
        "type": "paragraph",
        "text": "Every household is different. Before treatment, tell us about children, pets, aquariums, health concerns or rooms that are difficult to access. We'll explain any preparation and re-entry requirements for the agreed treatment. Some services may need occupants to leave temporarily; others involve more limited areas."
      },
      {
        "type": "paragraph",
        "text": "Common Household Problems"
      },
      {
        "type": "paragraph",
        "text": "Ants around kitchens, bathrooms and outdoor paving"
      },
      {
        "type": "paragraph",
        "text": "Cockroaches in cupboards and appliance areas"
      },
      {
        "type": "paragraph",
        "text": "Rats or mice in roof spaces, garages or kitchens"
      },
      {
        "type": "paragraph",
        "text": "Spiders around windows, eaves and storage spaces"
      },
      {
        "type": "paragraph",
        "text": "Fleas, bed bugs and textile pests"
      },
      {
        "type": "paragraph",
        "text": "Suspected termite activity or timber damage"
      },
      {
        "type": "heading",
        "text": "A Visit That Suits Your Property"
      },
      {
        "type": "paragraph",
        "text": "We inspect reported areas and decide whether treatment, monitoring or further investigation is required. You receive an explanation of the work and advice on issues such as moisture, food access and gaps that could allow pests to return."
      },
      {
        "type": "heading",
        "text": "Questions From Homeowners"
      },
      {
        "type": "faq",
        "question": "Do I need to empty every cupboard?",
        "text": "Only if the planned service requires it. We will explain which areas need preparation."
      },
      {
        "type": "faq",
        "question": "Can you attend an apartment?",
        "text": "Yes, where access and any owners corporation requirements can be arranged."
      },
      {
        "type": "faq",
        "question": "Do you treat the garden too?",
        "text": "Relevant outdoor areas may be included if appropriate to the pest and quotation."
      },
      {
        "type": "paragraph",
        "text": "Renting, moving in or preparing a property for new occupants"
      },
      {
        "type": "paragraph",
        "text": "If you have recently moved into a property, tell us about any previous pest reports or treatments you know of. If you are a tenant, arrange any necessary approval and access with your property manager. Apartment infestations can sometimes involve common areas or neighbouring units; treating one unit may not address the wider source."
      },
      {
        "type": "cta",
        "text": "Arrange Home Pest Control"
      }
    ]
  },
  {
    "pageNumber": 5,
    "sourceLabel": "Commercial Pest Control",
    "slug": "commercial-pest-control",
    "url": "/commercial-pest-control/",
    "seoTitle": "Commercial Pest Control Melbourne | Business Pest Management",
    "metaDescription": "Commercial pest inspections, treatments and scheduled pest management for Melbourne restaurants, warehouses, offices and other workplaces.",
    "title": "Commercial Pest Management in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "A pest problem can disrupt a busy workplace, contaminate stock or lead to customer complaints. Businesses also need to know what was found, what action was taken and whether further visits are required."
      },
      {
        "type": "paragraph",
        "text": "We provide pest control for commercial properties, from individual call-outs to scheduled servicing arrangements. The service is designed around the site, operating hours and types of pest risk involved."
      },
      {
        "type": "paragraph",
        "text": "Services for Your Industry"
      },
      {
        "type": "heading",
        "text": "Food and hospitality"
      },
      {
        "type": "paragraph",
        "text": "Restaurants, cafés and commercial kitchens face particular risks around food preparation, waste storage and incoming deliveries. We focus on inspection, monitoring and appropriate treatments while taking food handling and access requirements into account."
      },
      {
        "type": "heading",
        "text": "Warehousing and industrial premises"
      },
      {
        "type": "paragraph",
        "text": "Large storage areas, loading doors and packaging can make pest activity difficult to detect. We assess relevant access points, storage conditions and monitoring requirements."
      },
      {
        "type": "heading",
        "text": "Offices, education and property management"
      },
      {
        "type": "paragraph",
        "text": "Office buildings, childcare centres, schools and managed properties need clear communication and careful appointment planning. We discuss occupancy, sensitive areas and access restrictions before service."
      },
      {
        "type": "heading",
        "text": "One-off Treatments or Scheduled Management"
      },
      {
        "type": "paragraph",
        "text": "For recurring activity, an ongoing programme may include agreed inspection intervals, monitoring points, treatment records, recommendations and follow-up. Frequency should reflect the site's risk, not a generic schedule."
      },
      {
        "type": "heading",
        "text": "Documentation and Communication"
      },
      {
        "type": "paragraph",
        "text": "We provide relevant service and treatment records. We can discuss site-specific reporting requirements before quoting. Pest management records support your own hygiene and compliance processes but do not replace the business's legal obligations or guarantee audit approval."
      },
      {
        "type": "heading",
        "text": "What to include when requesting a commercial quote"
      },
      {
        "type": "paragraph",
        "text": "Send us the site address, approximate floor area, opening hours, current pest concerns and any existing service records. If you need recurring visits, tell us your preferred frequency and reporting requirements. We can discuss a site plan, monitoring locations and access arrangements before agreeing on the programme. For multi-site businesses, each property can be assessed on its own risks rather than assuming every location needs identical servicing."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "faq",
        "question": "Can you attend outside business hours?",
        "text": "Yes, by arrangement and subject to availability."
      },
      {
        "type": "faq",
        "question": "Can you quote multiple locations?",
        "text": "Yes. Provide addresses, property types and any existing servicing schedule."
      },
      {
        "type": "faq",
        "question": "Can you replace our existing provider?",
        "text": "We can review the current scope and discuss a suitable handover and service plan."
      },
      {
        "type": "cta",
        "text": "Request a Commercial Pest Management Quote"
      }
    ]
  },
  {
    "pageNumber": 6,
    "sourceLabel": "Ant Control",
    "slug": "ant-control",
    "url": "/ant-control/",
    "seoTitle": "Ant Control Melbourne | Professional Ant Treatments",
    "metaDescription": "Ants returning to your kitchen or garden? A1 provides targeted ant control across Melbourne, with nest assessment, baiting and prevention advice.",
    "title": "Ant Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Wiping away a trail of ants may solve the problem for a few hours, only for another trail to appear the next day. That's because the ants you see are usually only part of a larger colony. Identifying their activity is an important part of choosing a treatment that does more than remove the visible insects."
      },
      {
        "type": "paragraph",
        "text": "Where Are the Ants Coming From?"
      },
      {
        "type": "paragraph",
        "text": "Ants can enter through gaps around doors, windows, pipes and foundations. Inside, they often search for food or moisture. Outside, nests may be established beneath paving, in garden beds or other sheltered locations. Some species also nest within buildings."
      },
      {
        "type": "paragraph",
        "text": "Common signs include repeated trails, ants gathering near food or water, and small piles of disturbed material near gaps. Winged insects or suspected white ants should be identified before treatment, because termites require a different response."
      },
      {
        "type": "heading",
        "text": "Ant Species and Treatment Choices"
      },
      {
        "type": "paragraph",
        "text": "Small black ants, including white-footed house ants, and other household species can differ in their nesting habits and food preferences. Some larger outdoor ants may sting. Our technicians assess the insect and location rather than relying on colour alone."
      },
      {
        "type": "paragraph",
        "text": "Where suitable, treatment may involve professional gel or other registered baits, targeted treatment of trails and entry areas, or work on accessible outdoor nesting sites. Bait acceptance and colony behaviour affect the result. Avoid adding household sprays around baited areas unless advised, as this can interfere with the programme."
      },
      {
        "type": "heading",
        "text": "What We Do During an Ant Treatment"
      },
      {
        "type": "paragraph",
        "text": "We inspect reported activity and accessible entry points, identify likely nesting or feeding areas, discuss any preparation needed and select the appropriate method. After treatment, we explain what to expect and whether additional monitoring or a follow-up is recommended."
      },
      {
        "type": "heading",
        "text": "Reduce the Chances of Ants Returning"
      },
      {
        "type": "paragraph",
        "text": "Keep sweet and greasy foods sealed, clean crumbs and spills, repair water leaks and consider sealing suitable entry gaps. Keep vegetation from creating easy access to the building where practical. Prevention alone may not resolve an established colony, but it can reduce new activity."
      },
      {
        "type": "heading",
        "text": "Why ant treatments sometimes need a second visit"
      },
      {
        "type": "paragraph",
        "text": "An apparent reduction in activity does not always mean the colony has been controlled. Some ants use several nesting sites, and changing food sources can alter which bait they accept. If ants reappear in a different room, note where and when you see them. Our technicians can use that information to reassess the source. Avoid cleaning away bait placements or applying your own sprays in those areas unless we have advised you to do so."
      },
      {
        "type": "heading",
        "text": "Ant Control FAQs"
      },
      {
        "type": "faq",
        "question": "Why do ants return after spraying?",
        "text": "Visible workers may represent only a small part of the colony. The source may remain untreated or new activity may enter from outside."
      },
      {
        "type": "faq",
        "question": "Will I see ants after baiting?",
        "text": "Activity may continue for a period while the bait is taken. Results depend on species and conditions."
      },
      {
        "type": "faq",
        "question": "How much does treatment cost?",
        "text": "The price is based on property size, nest accessibility and the extent of activity. Ask for a quote; eligible general treatments start from $180."
      },
      {
        "type": "cta",
        "text": "Book an Ant Inspection or Treatment"
      }
    ]
  },
  {
    "pageNumber": 7,
    "sourceLabel": "Cockroach Control",
    "slug": "cockroach-control",
    "url": "/cockroach-control/",
    "seoTitle": "Cockroach Control Melbourne | German & Household Cockroach Treatments",
    "metaDescription": "Professional cockroach treatments for Melbourne homes, apartments and commercial kitchens. Identify breeding areas and reduce recurring activity.",
    "title": "Cockroach Treatment in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "A cockroach appearing at night may be the first sign of a problem hiding behind appliances, under sinks or inside cupboard gaps. In kitchens and food businesses, persistent activity is particularly concerning because cockroaches move between waste, harbourage and food preparation areas."
      },
      {
        "type": "paragraph",
        "text": "Which Cockroach Is Causing the Problem?"
      },
      {
        "type": "paragraph",
        "text": "German cockroaches are small and often establish themselves indoors around warmth, food and water. Larger species, such as American and Australian cockroaches, can also enter buildings from outdoor or sheltered areas. The distinction matters when deciding what treatment is appropriate."
      },
      {
        "type": "paragraph",
        "text": "Look for live insects, droppings, egg cases and activity when lights are switched on. Daytime sightings may indicate established activity, but an inspection is needed to assess the extent."
      },
      {
        "type": "heading",
        "text": "Treating the Infestation, Not Just the Insects You See"
      },
      {
        "type": "paragraph",
        "text": "Our technicians inspect likely harbourage, discuss recent sightings and identify conditions that may sustain the problem. Depending on the findings, treatment may include professional baits, targeted crack-and-crevice applications and monitoring. Where necessary, further visits are scheduled to assess continuing activity."
      },
      {
        "type": "paragraph",
        "text": "In food premises we discuss food protection, operational restrictions and documentation. The treatment scope is agreed before work starts."
      },
      {
        "type": "heading",
        "text": "Before and After the Visit"
      },
      {
        "type": "paragraph",
        "text": "Reduce grease, food debris and clutter. Follow the instructions provided for cupboards, appliances and food storage. Don't apply other sprays over treated areas or bait placements unless directed. Repair leaks and keep bins closed to reduce food and water access."
      },
      {
        "type": "heading",
        "text": "Why cockroaches keep coming back"
      },
      {
        "type": "paragraph",
        "text": "In apartments and commercial buildings, cockroaches may move through shared service openings or arrive with deliveries and second-hand appliances. Removing visible insects without addressing harbourage and food residues may leave the underlying infestation intact. If activity continues, tell us whether you are seeing adults, smaller insects or egg cases and where they appear. This helps guide the next inspection."
      },
      {
        "type": "heading",
        "text": "Cockroach FAQs"
      },
      {
        "type": "faq",
        "question": "Is one treatment enough?",
        "text": "Sometimes, but established German cockroach activity often needs further assessment or visits."
      },
      {
        "type": "faq",
        "question": "Why am I seeing small cockroaches after treatment?",
        "text": "New activity can arise from surviving insects or eggs. Contact us if it persists so we can assess whether further work is needed."
      },
      {
        "type": "faq",
        "question": "Do you treat restaurants?",
        "text": "Yes, subject to agreed access, food protection requirements and service scheduling."
      },
      {
        "type": "cta",
        "text": "Request a Cockroach Treatment Quote"
      }
    ]
  },
  {
    "pageNumber": 8,
    "sourceLabel": "Rodent Control",
    "slug": "rodent-control",
    "url": "/rodent-control/",
    "seoTitle": "Rat & Mouse Control Melbourne | A1 Rodent Management",
    "metaDescription": "Help with rats and mice in Melbourne homes, roofs, warehouses and commercial premises. Inspection, monitoring and rodent control options.",
    "title": "Rat and Mouse Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Scratching sounds at night, droppings in a cupboard or gnawed food packaging can all point to rodent activity. Rats and mice can access buildings through surprisingly small openings, so identifying how they move around the property is as important as addressing the animals already inside."
      },
      {
        "type": "heading",
        "text": "Signs Worth Investigating"
      },
      {
        "type": "paragraph",
        "text": "Droppings, gnaw marks, damaged packaging, rub marks and noises in walls or ceiling spaces may indicate activity. Different rodents use different routes and nesting areas. Roof rats, Norway rats and house mice are examples of species that may be encountered."
      },
      {
        "type": "heading",
        "text": "Our Rodent Management Approach"
      },
      {
        "type": "paragraph",
        "text": "We inspect accessible areas for signs, food sources, shelter and possible entry routes. Depending on the situation, a programme may involve suitable traps, secured bait stations or monitoring. Product choice and placement take account of occupants, pets, wildlife and site conditions. Additional visits may be needed to evaluate progress and maintain control."
      },
      {
        "type": "paragraph",
        "text": "We also identify potential exclusion measures, such as repairing gaps around doors or services. Building repairs are quoted or referred separately where needed; an occupied entry point should not simply be sealed without considering animals inside."
      },
      {
        "type": "heading",
        "text": "Homes and Businesses"
      },
      {
        "type": "paragraph",
        "text": "Domestic services may focus on garages, kitchens, roof spaces and outdoor activity. Commercial premises often need a regular monitoring programme and records rather than relying on occasional call-outs."
      },
      {
        "type": "heading",
        "text": "Before you block a suspected entry point"
      },
      {
        "type": "paragraph",
        "text": "A gap near a pipe or door can explain how rodents enter, but closing it at the wrong time may leave animals inside. We assess the sequence of control and entry prevention before recommending repairs. If you find droppings, avoid sweeping or vacuuming them dry. Ask for advice on safe clean-up and keep children and pets away from affected areas."
      },
      {
        "type": "heading",
        "text": "Rodent FAQs"
      },
      {
        "type": "faq",
        "question": "Are bait stations safe around pets?",
        "text": "No rodenticide is risk-free. We assess the location and use appropriate controls, then explain precautions. Keep pets and children away from stations."
      },
      {
        "type": "faq",
        "question": "Will rodents disappear immediately?",
        "text": "Timing varies. Monitoring and follow-up are sometimes necessary."
      },
      {
        "type": "faq",
        "question": "What about dead rodents?",
        "text": "Tell us if an odour or suspected carcass occurs. Retrieval depends on access; removal and building access work may be separate."
      },
      {
        "type": "cta",
        "text": "Book a Rat or Mouse Inspection"
      }
    ]
  },
  {
    "pageNumber": 9,
    "sourceLabel": "Spider Control",
    "slug": "spider-control",
    "url": "/spider-control/",
    "seoTitle": "Spider Control Melbourne | Indoor & Outdoor Spider Treatment",
    "metaDescription": "Spider control for Melbourne homes and workplaces. Assessment of recurring activity, accessible harbourage and appropriate treatment.",
    "title": "Spider Control for Melbourne Properties",
    "items": [
      {
        "type": "paragraph",
        "text": "Spiders are a normal part of the outdoor environment, but frequent activity near entrances, play areas or indoor rooms can become a concern. Whether you're finding webs around windows or spiders in storage areas, we can assess where the activity is occurring."
      },
      {
        "type": "heading",
        "text": "Common Areas of Activity"
      },
      {
        "type": "paragraph",
        "text": "Spiders may shelter under eaves, around outdoor furniture, in sheds, near windows and in undisturbed corners. Some build noticeable webs while others hunt without a prey-catching web. Redbacks, huntsman spiders and common house spiders may be encountered in Victoria."
      },
      {
        "type": "heading",
        "text": "A Targeted Treatment"
      },
      {
        "type": "paragraph",
        "text": "We inspect the reported areas and consider the species, access, insect prey and surrounding conditions. Treatment may focus on accessible harbourage and problem areas, with web removal or housekeeping advice where appropriate. We avoid unnecessary treatment of areas where it offers little benefit."
      },
      {
        "type": "paragraph",
        "text": "Moving stored items away from walls, reducing clutter and managing insects attracted to outdoor lights may help limit future activity. Don't handle an unidentified spider or reach into a suspected hiding place."
      },
      {
        "type": "paragraph",
        "text": "Which spiders are you seeing?"
      },
      {
        "type": "paragraph",
        "text": "Huntsman spiders, redbacks and black house spiders have different habits. A single wandering spider does not necessarily indicate an infestation, while recurring webs around sheltered areas may justify closer inspection. Do not handle a spider to identify it. A photo taken from a safe distance and a description of its location are more useful."
      },
      {
        "type": "heading",
        "text": "Questions About Spider Treatments"
      },
      {
        "type": "faq",
        "question": "Can treatment stop every spider entering?",
        "text": "No. New spiders can move in from outside; prevention and monitoring are part of ongoing management."
      },
      {
        "type": "faq",
        "question": "Do you treat outdoor areas?",
        "text": "Relevant, accessible areas can be included in an agreed quote, subject to conditions and product suitability."
      },
      {
        "type": "faq",
        "question": "What if someone has been bitten?",
        "text": "Seek appropriate medical advice; for a serious reaction or medical emergency call 000. Pest treatment is not medical care."
      },
      {
        "type": "cta",
        "text": "Arrange Spider Control"
      }
    ]
  },
  {
    "pageNumber": 10,
    "sourceLabel": "Bed Bug Treatment",
    "slug": "bed-bug-control",
    "url": "/bed-bug-control/",
    "seoTitle": "Bed Bug Treatment Melbourne | Inspection & Control",
    "metaDescription": "Suspect bed bugs? Arrange a professional inspection and treatment of affected sleeping areas, with preparation and follow-up advice.",
    "title": "Bed Bug Inspection and Treatment in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Finding bites or marks on bedding can leave you wondering whether you have bed bugs. They are small, difficult to locate and often hide close to places where people sleep. It is important to establish the cause before treating a room, because bites alone cannot confirm a bed bug infestation."
      },
      {
        "type": "heading",
        "text": "What to Look For"
      },
      {
        "type": "paragraph",
        "text": "Check for small dark marks on mattresses, shed skins, eggs or live insects in seams, bed frames and nearby furniture. Bed bugs can spread between rooms or be carried on luggage, clothing and second-hand items. An infestation is not necessarily a sign of poor hygiene."
      },
      {
        "type": "heading",
        "text": "How We Approach Bed Bug Control"
      },
      {
        "type": "paragraph",
        "text": "Our technicians assess the affected rooms and accessible hiding places. The treatment plan depends on the extent of activity and the furnishings involved. It may combine appropriate non-chemical measures and targeted professional products. Because insects and eggs can be difficult to reach, further treatment and inspection may be necessary."
      },
      {
        "type": "paragraph",
        "text": "We explain the preparation requirements, which belongings need attention and the expected sequence of visits. Do not move potentially infested furniture into unaffected rooms or discard items before discussing the problem with us."
      },
      {
        "type": "heading",
        "text": "Preparing for Your Appointment"
      },
      {
        "type": "paragraph",
        "text": "Follow our instructions for bedding, clothing and belongings. Suitable items may need laundering and heat drying according to fabric care instructions. Keep prepared items separate from untreated belongings and avoid applying household sprays that may interfere with the planned treatment."
      },
      {
        "type": "heading",
        "text": "Avoid spreading bed bugs to other rooms"
      },
      {
        "type": "paragraph",
        "text": "Moving mattresses, bedding or furniture through the house can spread the problem. If you suspect bed bugs, contact us before discarding furniture or moving belongings. We will explain how to prepare the room and manage washable items for the selected treatment. For shared accommodation, notify the relevant manager so that neighbouring rooms can be assessed where appropriate."
      },
      {
        "type": "heading",
        "text": "Bed Bug FAQs"
      },
      {
        "type": "faq",
        "question": "Can I confirm bed bugs from bites?",
        "text": "No. Skin reactions have many possible causes. A physical inspection and evidence of insects are more useful."
      },
      {
        "type": "faq",
        "question": "Will one visit eliminate the infestation?",
        "text": "Not always. Follow-up inspections or treatments are often necessary."
      },
      {
        "type": "faq",
        "question": "Do you treat hotels and rental properties?",
        "text": "Yes, with agreed access, room preparation and any required coordination with occupants."
      },
      {
        "type": "cta",
        "text": "Arrange a Bed Bug Assessment"
      }
    ]
  },
  {
    "pageNumber": 11,
    "sourceLabel": "Flea & Tick Control",
    "slug": "flea-control",
    "url": "/flea-control/",
    "seoTitle": "Flea & Tick Control Melbourne | Home & Property Treatments",
    "metaDescription": "Flea and tick management for Melbourne properties. Targeted treatment, household preparation and advice to reduce recurring pest activity.",
    "title": "Flea and Tick Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Fleas can continue appearing indoors long after pets have been treated. Their immature stages may develop in carpets, bedding and sheltered areas. Tick concerns require a separate assessment because the pest, host and surrounding environment can influence the most appropriate response."
      },
      {
        "type": "heading",
        "text": "Fleas Inside and Outside the Home"
      },
      {
        "type": "paragraph",
        "text": "We ask where activity occurs, whether animals use the property and whether flea treatment has already been carried out. The inspection may include carpeted rooms, pet resting areas, furniture surrounds and relevant outdoor locations."
      },
      {
        "type": "paragraph",
        "text": "A flea treatment may include products appropriate to the different stages of the flea life cycle. Follow-up is sometimes necessary, particularly when activity is established. We provide specific preparation and cleaning instructions to support the treatment."
      },
      {
        "type": "heading",
        "text": "Tick Activity Around a Property"
      },
      {
        "type": "paragraph",
        "text": "Ticks can be associated with animal hosts and sheltered outdoor vegetation. We assess reported activity and discuss whether property management and an appropriate treatment are suitable. Veterinary or medical concerns should be addressed separately by the relevant professional."
      },
      {
        "type": "heading",
        "text": "What You Can Do Before We Attend"
      },
      {
        "type": "paragraph",
        "text": "Discuss suitable flea or tick prevention for your pets with a veterinarian. Vacuum relevant areas, wash washable pet bedding and follow our service-specific preparation instructions. Our property treatments are not treatments applied to pets or people."
      },
      {
        "type": "heading",
        "text": "Treating the property and looking after your pets"
      },
      {
        "type": "paragraph",
        "text": "A property treatment is not a substitute for veterinary flea or tick management. Arrange suitable advice for your animals and tell us where they rest, sleep or spend time outside. Following the agreed household preparation and aftercare instructions helps address pest activity beyond the insects currently visible."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Why are fleas appearing after treatment?",
        "text": "Immature stages can continue developing, so activity may not stop immediately. Follow our aftercare instructions and contact us if it persists."
      },
      {
        "type": "faq",
        "question": "Do you offer end-of-lease flea treatments?",
        "text": "Yes. Send us the agent's requirements so we can quote the appropriate service."
      },
      {
        "type": "faq",
        "question": "Can I remain inside during the treatment?",
        "text": "We will advise on preparation and re-entry based on the selected method and products."
      },
      {
        "type": "cta",
        "text": "Get a Flea or Tick Treatment Quote"
      }
    ]
  },
  {
    "pageNumber": 12,
    "sourceLabel": "Wasp Control",
    "slug": "wasp-control",
    "url": "/wasp-control/",
    "seoTitle": "Wasp Nest Control Melbourne | A1 Pest Control",
    "metaDescription": "Wasp activity around your Melbourne property? Arrange an assessment of suspected nests and suitable treatment by licensed technicians.",
    "title": "Wasp Nest Treatment in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Persistent wasp traffic around a wall opening, garden bed or roofline may indicate an active nest nearby. European wasps can become particularly defensive when a nest is disturbed, making attempts at removal risky."
      },
      {
        "type": "paragraph",
        "text": "Is There a Nest on Your Property?"
      },
      {
        "type": "paragraph",
        "text": "Watch for repeated insect movement in and out of one location from a safe distance. Nests may be concealed underground, in wall cavities or other protected spaces. Do not block a suspected entrance or attempt to disturb the nest. Keep children and pets away from the area."
      },
      {
        "type": "paragraph",
        "text": "Our technicians assess the location and identify whether the insects are wasps or another species before recommending work. Access, nest position and nearby occupants influence the treatment plan."
      },
      {
        "type": "heading",
        "text": "Treatment and Nest Access"
      },
      {
        "type": "paragraph",
        "text": "Depending on the species and site, an appropriate professional treatment may be used to control an active nest. Physical removal may be possible once the nest is inactive, but not every concealed nest can be accessed without building work. We discuss what is included and whether any additional work is necessary."
      },
      {
        "type": "heading",
        "text": "Keep the area clear until we attend"
      },
      {
        "type": "paragraph",
        "text": "If wasps are repeatedly entering a wall opening or the ground, keep people and pets away and avoid disturbing the suspected nest. Do not block an active entrance or try to remove a nest yourself. Tell us how close the activity is to doors, paths or play areas when you call so we can understand the urgency."
      },
      {
        "type": "heading",
        "text": "Common Questions"
      },
      {
        "type": "faq",
        "question": "Can you attend urgently?",
        "text": "Urgent and same-day appointments may be available. Tell us whether the activity is near a doorway, school, childcare area or other frequently used space."
      },
      {
        "type": "faq",
        "question": "Do you remove every nest?",
        "text": "Removal depends on safe access and the location. Treatment of a nest does not automatically include opening walls or roof structures."
      },
      {
        "type": "faq",
        "question": "What if someone has a severe reaction to a sting?",
        "text": "Call 000 for a medical emergency. Our service addresses pest activity, not medical treatment."
      },
      {
        "type": "cta",
        "text": "Request Wasp Nest Treatment"
      }
    ]
  },
  {
    "pageNumber": 13,
    "sourceLabel": "Bee Management",
    "slug": "bee-management",
    "url": "/bee-management/",
    "seoTitle": "Bee Management Melbourne | Swarm & Hive Assessment",
    "metaDescription": "Bees around a wall, roof or garden? Discuss bee identification, hive assessment and suitable removal or relocation options in Melbourne.",
    "title": "Bee Swarm and Hive Management in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "A cluster of bees in a tree is not necessarily the same problem as an established hive inside a building. Bees play an important role in pollination, and where practical, relocation rather than destruction may be the preferred option."
      },
      {
        "type": "paragraph",
        "text": "Swarm or Established Colony?"
      },
      {
        "type": "paragraph",
        "text": "A swarm may gather temporarily while searching for a new home. Repeated movement into a roof or wall cavity may indicate an established colony. The appropriate response depends on the species, location and whether the area can be safely accessed."
      },
      {
        "type": "heading",
        "text": "What We Can Help With"
      },
      {
        "type": "paragraph",
        "text": "Contact us with a description of the insects and where they are gathering. Photographs taken from a safe distance can be useful. We can discuss assessment and the appropriate next step, including referral to a registered beekeeper where live relocation is suitable. Any direct treatment or removal is subject to the required authorisations and available expertise."
      },
      {
        "type": "paragraph",
        "text": "Do not seal an active entrance, spray the insects yourself or approach the colony. Keep people and animals away, especially where there is known sting sensitivity."
      },
      {
        "type": "heading",
        "text": "What to tell us about the bees"
      },
      {
        "type": "paragraph",
        "text": "Tell us whether the insects are clustered on a branch, flying in and out of a wall or gathering near a roof opening. A photo from a safe distance can assist identification. Keep people away from the activity and avoid spraying or sealing the entrance. The available options depend on the species, location and access."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Can a swarm be relocated?",
        "text": "Some accessible honey bee swarms can be collected by a beekeeper. The options depend on the colony and its position."
      },
      {
        "type": "faq",
        "question": "Can you remove a hive inside a wall?",
        "text": "Access and removal of honeycomb may require additional specialist or building work. We discuss this before agreeing a scope."
      },
      {
        "type": "faq",
        "question": "Are bees the same as European wasps?",
        "text": "No. Identification matters because their behaviour and appropriate management differ."
      },
      {
        "type": "cta",
        "text": "Discuss Bee Activity at Your Property"
      }
    ]
  },
  {
    "pageNumber": 14,
    "sourceLabel": "Silverfish Control",
    "slug": "silverfish-control",
    "url": "/silverfish-control/",
    "seoTitle": "Silverfish Control Melbourne | Household Silverfish Treatment",
    "metaDescription": "Silverfish in wardrobes, bathrooms or stored belongings? A1 provides assessment, targeted treatment and prevention advice across Melbourne.",
    "title": "Silverfish Control in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Silverfish often go unnoticed until you open a cupboard, move stored boxes or switch on a light at night. They are attracted to sheltered spaces and may feed on materials containing starches, including paper, adhesives and some textiles."
      },
      {
        "type": "paragraph",
        "text": "Why Are Silverfish Appearing?"
      },
      {
        "type": "paragraph",
        "text": "Activity can occur in bathrooms, wardrobes, bookshelves, roof spaces and storage rooms. Humidity, clutter and undisturbed belongings can provide favourable conditions, although some silverfish species can tolerate drier environments."
      },
      {
        "type": "heading",
        "text": "Inspection and Treatment"
      },
      {
        "type": "paragraph",
        "text": "Our technicians examine reported areas and identify potential hiding places. A targeted treatment may be recommended for accessible harbourage, along with advice on storage, moisture and housekeeping. Treatment of the insects is only one part of protecting stored belongings."
      },
      {
        "type": "paragraph",
        "text": "Keep important papers in suitable sealed containers, investigate leaks or dampness and regularly inspect items stored for long periods. If damage is concentrated in wool, carpets or clothing, another textile pest may be involved."
      },
      {
        "type": "heading",
        "text": "Check stored belongings as well as the room"
      },
      {
        "type": "paragraph",
        "text": "Inspect cardboard boxes, books and stored clothing for damage before moving them elsewhere. Reduce unnecessary cardboard storage and address persistent dampness where practical. Tell us if you have noticed silverfish in several rooms, as treating only the bathroom may miss other harbourage."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Do silverfish damage books?",
        "text": "They can damage paper and related materials over time, particularly in undisturbed storage."
      },
      {
        "type": "faq",
        "question": "Will reducing moisture help?",
        "text": "It can help with some species and conditions, but may not resolve an established infestation by itself."
      },
      {
        "type": "faq",
        "question": "Do I need to empty my cupboards?",
        "text": "We will explain which areas need to be accessible for the agreed service."
      },
      {
        "type": "cta",
        "text": "Request Silverfish Treatment"
      }
    ]
  },
  {
    "pageNumber": 15,
    "sourceLabel": "Carpet Beetle Control",
    "slug": "carpet-beetle-control",
    "url": "/carpet-beetle-control/",
    "seoTitle": "Carpet Beetle Control Melbourne | Textile Pest Treatment",
    "metaDescription": "Holes in wool carpets or clothing? Arrange carpet beetle identification and treatment of affected areas in your Melbourne property.",
    "title": "Carpet Beetle Treatment in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Small holes in woollen clothing or irregular bare patches in carpet may be caused by carpet beetle larvae. Adult beetles sometimes appear near windows, while larvae develop in darker, undisturbed areas where suitable food is available."
      },
      {
        "type": "heading",
        "text": "Finding the Source"
      },
      {
        "type": "paragraph",
        "text": "We assess affected textiles, carpet edges, storage areas and other accessible places where larvae may feed. Natural fibres, accumulated hair, lint and other animal-derived material can support activity. Similar damage can be caused by clothes moths, so identification is important."
      },
      {
        "type": "heading",
        "text": "Protecting Your Carpets and Belongings"
      },
      {
        "type": "paragraph",
        "text": "A treatment programme may combine professional applications to suitable areas with thorough cleaning and management of affected items. We provide guidance on vacuuming carpet edges, cleaning storage spaces and handling infested textiles according to their care requirements. Treatment does not repair existing fibre damage."
      },
      {
        "type": "heading",
        "text": "Finding larvae is more useful than counting adult beetles"
      },
      {
        "type": "paragraph",
        "text": "Check undisturbed carpet edges, woollen items and areas where lint or pet hair accumulates. Shed larval skins and damage patterns can help narrow the search. Let us know if affected rugs or furnishings have recently been moved. We will advise how to prepare those items without spreading the activity."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "faq",
        "question": "Are adult beetles responsible for carpet damage?",
        "text": "The larvae are generally the damaging stage."
      },
      {
        "type": "faq",
        "question": "Does seeing one beetle mean I have an infestation?",
        "text": "Not necessarily. Evidence of larvae or damage helps determine whether treatment is needed."
      },
      {
        "type": "faq",
        "question": "Will I need to replace my carpet?",
        "text": "Not always. The extent of damage and the condition of the material will determine whether repair or replacement is worthwhile."
      },
      {
        "type": "cta",
        "text": "Arrange a Carpet Beetle Assessment"
      }
    ]
  },
  {
    "pageNumber": 16,
    "sourceLabel": "Carpet Moth Control",
    "slug": "carpet-moth-control",
    "url": "/carpet-moth-control/",
    "seoTitle": "Carpet & Clothes Moth Control Melbourne | A1 Pest Control",
    "metaDescription": "Professional assessment and treatment of carpet and clothes moth activity, including wool carpets, rugs and stored clothing.",
    "title": "Carpet and Clothes Moth Treatment in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Carpet and clothes moths can develop in places that receive little disturbance, including beneath furniture, around rug edges and inside wardrobes. The damage may not be noticed until furniture is moved or clothing is taken out of storage."
      },
      {
        "type": "paragraph",
        "text": "Is It a Textile Moth?"
      },
      {
        "type": "paragraph",
        "text": "Unlike pantry moths, textile moth larvae can feed on suitable animal-derived fibres such as wool, hair and feathers. Signs may include small moths, larval cases, webbing or irregular damage to susceptible materials. Our technicians assess the evidence before selecting a treatment."
      },
      {
        "type": "heading",
        "text": "Dealing With the Infestation"
      },
      {
        "type": "paragraph",
        "text": "We focus on accessible affected areas and potential sources. Depending on the findings, treatment may involve suitable professional products, cleaning recommendations and monitoring. Infested items may need separate laundering, professional cleaning or other appropriate handling. We explain how to avoid spreading activity to unaffected storage areas."
      },
      {
        "type": "paragraph",
        "text": "Inspect stored woollens and rugs regularly. Vacuum beneath furniture and around carpet edges, and store clean textiles in suitable containers."
      },
      {
        "type": "heading",
        "text": "Keep affected textiles separate"
      },
      {
        "type": "paragraph",
        "text": "If you notice damage in a wardrobe or along the edges of a wool rug, avoid transferring suspect items into unaffected cupboards. Note which materials are damaged and whether they were stored for long periods. We can discuss suitable cleaning and treatment options, taking care to distinguish pest damage from ordinary fabric wear."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Can moths damage synthetic carpet?",
        "text": "Natural fibres are generally more susceptible, but blends or accumulated organic material may also support activity. Identification is needed."
      },
      {
        "type": "faq",
        "question": "Will treatment repair damaged fabric?",
        "text": "No. It addresses the pest; existing damage requires separate repair or replacement."
      },
      {
        "type": "faq",
        "question": "Do you treat pantry moths too?",
        "text": "Discuss the insect with us first, because stored-food pests need a different approach."
      },
      {
        "type": "cta",
        "text": "Book a Carpet or Clothes Moth Inspection"
      }
    ]
  },
  {
    "pageNumber": 17,
    "sourceLabel": "Millipede Control",
    "slug": "millipede-control",
    "url": "/millipede-control/",
    "seoTitle": "Millipede Control Melbourne | Property Pest Management",
    "metaDescription": "Millipedes gathering around doors, garages or outdoor areas? Get advice and suitable property treatments from A1 in Melbourne.",
    "title": "Millipede Control for Melbourne Properties",
    "items": [
      {
        "type": "paragraph",
        "text": "Millipedes can gather in large numbers around entrances and garages, particularly when outdoor conditions favour their movement. They usually live outdoors and feed on decaying plant material, but may become a nuisance when they enter buildings."
      },
      {
        "type": "paragraph",
        "text": "Why Are They Coming Inside?"
      },
      {
        "type": "paragraph",
        "text": "Damp garden beds, leaf litter, sheltered areas and gaps beneath doors may contribute to activity. Portuguese millipedes are one example of a species that can become a household nuisance. Some are attracted to light at night."
      },
      {
        "type": "heading",
        "text": "Managing Seasonal Activity"
      },
      {
        "type": "paragraph",
        "text": "Our technicians assess the surrounding conditions and likely entry areas. Where suitable, targeted treatments may help reduce activity near affected parts of the property. We also discuss door seals, lighting, drainage and management of organic debris close to the building."
      },
      {
        "type": "paragraph",
        "text": "Outdoor populations can continue moving onto a property, so the goal is to reduce entry and nuisance rather than promise that every millipede will disappear permanently."
      },
      {
        "type": "heading",
        "text": "When the weather changes"
      },
      {
        "type": "paragraph",
        "text": "If activity increases after rain or during seasonal movement, tell us which entrances are affected and whether garden debris or outdoor lights are nearby. A combination of entry prevention and suitable treatment may be more useful than repeatedly treating the same indoor floor."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Do millipedes damage houses?",
        "text": "They are generally a nuisance rather than a structural timber pest. Large numbers inside can still be unpleasant."
      },
      {
        "type": "faq",
        "question": "Why do they appear again after treatment?",
        "text": "Seasonal movement, moisture and nearby populations can lead to renewed activity."
      },
      {
        "type": "faq",
        "question": "Can you treat outdoor areas?",
        "text": "We assess the relevant locations and whether treatment is appropriate."
      },
      {
        "type": "cta",
        "text": "Get Help With Millipede Activity"
      }
    ]
  },
  {
    "pageNumber": 18,
    "sourceLabel": "Mealybug Management",
    "slug": "mealybug-control",
    "url": "/mealybug-control/",
    "seoTitle": "Mealybug Management Melbourne | Ornamental Plant Assessment",
    "metaDescription": "White cotton-like insects on ornamental plants? Discuss mealybug identification and suitable management options for your Melbourne property.",
    "title": "Mealybug Assessment and Management",
    "items": [
      {
        "type": "paragraph",
        "text": "Mealybugs are sap-feeding insects that often look like small white cottony clusters on plant stems, leaf joints or sheltered parts of a plant. Heavy activity can affect plant vigour, and sticky honeydew may attract ants or encourage sooty mould."
      },
      {
        "type": "heading",
        "text": "Understanding the Plant Pest Problem"
      },
      {
        "type": "paragraph",
        "text": "Different insects can leave similar-looking deposits, so identification comes first. Tell us which plants are affected, whether they are indoors or outdoors and whether you have already applied any products."
      },
      {
        "type": "paragraph",
        "text": "For ornamental plants, we can discuss an assessment and whether a suitable management option is available. Plant species, the pest and permitted product uses determine the scope. Agricultural, horticultural and food-crop treatment requirements may differ and are not automatically included in this service."
      },
      {
        "type": "heading",
        "text": "Reducing the Spread"
      },
      {
        "type": "paragraph",
        "text": "Inspect new plants before placing them beside existing plants. Where practical, separate affected pot plants and avoid moving infested material around the property. Seek advice before applying products to sensitive plants or edible crops."
      },
      {
        "type": "heading",
        "text": "Ants around your plants"
      },
      {
        "type": "paragraph",
        "text": "If ants are also present, their activity may be associated with honeydew from sap-feeding insects. We consider the two issues together when assessing the plant. Before booking, provide a photo and the plant name if known. That helps determine whether the service is suitable for the particular plant and setting."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Why are ants visiting my plants?",
        "text": "Ants may be attracted to honeydew produced by sap-feeding insects such as mealybugs."
      },
      {
        "type": "faq",
        "question": "Can all plants be treated with the same product?",
        "text": "No. Suitability depends on the plant, pest, product directions and applicable authorisations."
      },
      {
        "type": "faq",
        "question": "Can you treat edible plants?",
        "text": "Please ask first. We must confirm whether the proposed work is permitted and within our scope."
      },
      {
        "type": "cta",
        "text": "Discuss Your Plant Pest Problem"
      }
    ]
  },
  {
    "pageNumber": 19,
    "sourceLabel": "Possum Management",
    "slug": "possum-management",
    "url": "/possum-management/",
    "seoTitle": "Possum Management Melbourne | Roof Activity Assessment",
    "metaDescription": "Hearing noises in your roof? Discuss possum activity, entry points and lawful wildlife management options with A1 in Melbourne.",
    "title": "Possum Management in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Noises in the roof at night may indicate a possum, rat or another animal. Identifying the animal is essential before attempting to prevent access, particularly because native possums are protected wildlife in Victoria."
      },
      {
        "type": "paragraph",
        "text": "Is a Possum Living in Your Roof?"
      },
      {
        "type": "paragraph",
        "text": "Repeated movement after dark, calls, droppings and visible entry points may help identify the source. We can discuss the reported activity and assess accessible areas where appropriate. If the issue is rodent-related, a different management programme is needed."
      },
      {
        "type": "heading",
        "text": "A Lawful Approach to Possum Problems"
      },
      {
        "type": "paragraph",
        "text": "Possum management is subject to Victorian wildlife legislation and the relevant licence conditions. Where work is permitted and the necessary authorisations are in place, the appropriate method may involve lawful removal and measures to prevent re-entry. We will confirm the scope, access requirements and suitable options before any work begins."
      },
      {
        "type": "paragraph",
        "text": "Do not trap, poison or relocate a possum yourself without understanding the applicable legal requirements. Sealing an opening while an animal or dependent young remain inside can cause harm and create additional problems."
      },
      {
        "type": "heading",
        "text": "Before arranging roof repairs"
      },
      {
        "type": "paragraph",
        "text": "Tell us when the noises occur, whether you have seen an animal entering the roof and whether any previous repairs have been attempted. Do not seal suspected entrances until the animal and occupancy have been assessed. Any capture, release or exclusion work must be within the applicable wildlife authorisations."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Can a possum be released far from my house?",
        "text": "Relocation is restricted in Victoria. Any handling and release must comply with the applicable wildlife rules."
      },
      {
        "type": "faq",
        "question": "Will blocking the hole solve the issue?",
        "text": "Entry prevention must be planned so animals are not trapped inside. Repairs may require a separate quote or trade."
      },
      {
        "type": "faq",
        "question": "What if the noises are caused by rats?",
        "text": "We can discuss a rodent assessment instead."
      },
      {
        "type": "cta",
        "text": "Discuss Possum Activity"
      }
    ]
  },
  {
    "pageNumber": 20,
    "sourceLabel": "Termite Inspections",
    "slug": "termite-inspections",
    "url": "/termite-inspections/",
    "seoTitle": "Termite Inspections Melbourne | Timber Pest Assessment",
    "metaDescription": "Arrange a termite inspection in Melbourne to assess accessible areas, signs of activity, damage and conditions that may increase termite risk.",
    "title": "Termite Inspections in Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "Termites can remain concealed within timber or behind building finishes for extended periods. A property may look perfectly sound from the outside while activity is developing in areas that are rarely inspected. Regular assessment is an important part of managing that risk."
      },
      {
        "type": "paragraph",
        "text": "When Should You Arrange an Inspection?"
      },
      {
        "type": "paragraph",
        "text": "Consider booking if you have noticed mud-like shelter tubes, damaged or hollow-sounding timber, discarded wings or unexplained changes to timber surfaces. These signs are not conclusive on their own, but warrant professional attention. Inspections are also useful when a property has a previous termite history or an existing management system."
      },
      {
        "type": "heading",
        "text": "What We Inspect"
      },
      {
        "type": "paragraph",
        "text": "The agreed inspection covers relevant accessible areas of the property, which may include internal rooms, accessible roof and subfloor areas, the building perimeter, visible timbers and nearby conditions that could encourage termite activity. Access, safety and the agreed scope determine what can be inspected. Concealed or obstructed areas are identified as limitations rather than assumed to be clear."
      },
      {
        "type": "paragraph",
        "text": "We look for evidence of current or previous termite activity, visible timber damage, moisture or other conducive conditions, and potential issues affecting an existing management system where observable."
      },
      {
        "type": "heading",
        "text": "Understanding Your Findings"
      },
      {
        "type": "paragraph",
        "text": "We explain our observations, limitations and recommendations, including whether further investigation, treatment or specialist building advice may be needed. The inspection report and scope are agreed before the booking. A visual inspection cannot guarantee that concealed termites are absent, and it is not a structural engineering assessment."
      },
      {
        "type": "heading",
        "text": "Help us prepare for the inspection"
      },
      {
        "type": "paragraph",
        "text": "If you have a previous termite report, management system notice or records of past treatment, have them available. Tell us about locked areas, subfloor access and recent renovations. Clear reasonable access to inspection areas without disturbing suspected termite activity. This helps us understand the property history and explain any limitations."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "faq",
        "question": "How often should I have my property inspected?",
        "text": "Regular inspections, often at intervals of no more than 12 months, are recommended, with shorter intervals where risk or system requirements justify them."
      },
      {
        "type": "faq",
        "question": "Can you find termites inside every wall?",
        "text": "No. Areas that cannot be safely accessed or observed may conceal activity. Further investigation may be recommended."
      },
      {
        "type": "faq",
        "question": "Is an inspection the same as a treatment?",
        "text": "No. If activity is identified, treatment options are assessed and quoted separately."
      },
      {
        "type": "cta",
        "text": "Book a Termite Inspection"
      }
    ]
  },
  {
    "pageNumber": 21,
    "sourceLabel": "Termite Treatments",
    "slug": "termite-treatment",
    "url": "/termite-treatment/",
    "seoTitle": "Termite Treatment Melbourne | Active Termite Control",
    "metaDescription": "Suspect active termites in your Melbourne property? A1 assesses activity and recommends suitable treatment, monitoring and management options.",
    "title": "Treatment for Active Termite Infestations",
    "items": [
      {
        "type": "paragraph",
        "text": "Finding termites in your home can be alarming, especially when you do not know how far the activity extends. Avoid pulling apart damaged timber, breaking shelter tubes or applying household insecticides. An undisturbed site can provide valuable information during an inspection."
      },
      {
        "type": "paragraph",
        "text": "What Happens After Termites Are Found?"
      },
      {
        "type": "paragraph",
        "text": "Before recommending a treatment, we assess the evidence of activity, the construction of the building and accessible areas around the infestation. The objective is to understand how termites may be entering and what options are appropriate for the site. If structural damage is suspected, we may recommend a separate assessment by a suitably qualified building professional."
      },
      {
        "type": "heading",
        "text": "Choosing a Termite Treatment"
      },
      {
        "type": "paragraph",
        "text": "Depending on the species, activity and property, suitable options may include professional termite baiting, targeted treatment of active areas or a treatment designed to reduce concealed entry. Some approaches require monitoring over time. We explain why the proposed method is suitable, how progress will be assessed and which follow-up visits are included in the quotation."
      },
      {
        "type": "paragraph",
        "text": "An active infestation treatment and a long-term termite management system serve related but different purposes. Addressing current activity does not automatically protect the entire building from future entry. We discuss ongoing inspection and management requirements separately."
      },
      {
        "type": "heading",
        "text": "After Treatment"
      },
      {
        "type": "paragraph",
        "text": "Keep inspection areas accessible and let us know if you notice renewed activity. We will explain when further assessment is needed and any conditions attached to the treatment or warranty. Termite damage that already exists may require repair by an appropriate trade."
      },
      {
        "type": "paragraph",
        "text": "Found suspected live termites?"
      },
      {
        "type": "paragraph",
        "text": "Leave the affected timber, shelter tubes or other evidence undisturbed. Do not apply household insect spray, remove damaged material or attempt to chase the insects through the wall. If safe, note the location and take a photo without disturbing the area. Contact us to discuss an assessment; the treatment choice depends on the findings."
      },
      {
        "type": "heading",
        "text": "Termite Treatment FAQs"
      },
      {
        "type": "faq",
        "question": "Can I spray the termites myself?",
        "text": "We recommend leaving suspected activity undisturbed until it has been assessed."
      },
      {
        "type": "faq",
        "question": "How long does termite treatment take?",
        "text": "Timing varies considerably with the method, infestation and site. Some programmes require ongoing visits."
      },
      {
        "type": "faq",
        "question": "What does treatment cost?",
        "text": "It is quoted after assessment of the site and recommended approach. General pest control starting prices do not apply."
      },
      {
        "type": "cta",
        "text": "Request an Urgent Termite Assessment"
      }
    ]
  },
  {
    "pageNumber": 22,
    "sourceLabel": "Termite Prevention",
    "slug": "termite-prevention",
    "url": "/termite-prevention/",
    "seoTitle": "Termite Prevention Melbourne | Reduce Your Property's Termite Risk",
    "metaDescription": "Learn how to reduce termite risk at your Melbourne property through inspections, maintenance and suitable termite management options.",
    "title": "Reduce the Risk of Termite Damage",
    "items": [
      {
        "type": "paragraph",
        "text": "You do not need to wait until termites are found to take action. Property maintenance, regular inspections and an appropriate termite management system can help reduce the chances of concealed termite activity going unnoticed."
      },
      {
        "type": "paragraph",
        "text": "Is Your Property Vulnerable?"
      },
      {
        "type": "paragraph",
        "text": "Timber in contact with soil, leaking plumbing, poor drainage and obstructed inspection zones can contribute to termite risk or make activity harder to detect. Renovations, landscaping and new paving can also affect existing management systems. A steel-framed building is not immune: other materials and timber inside the property can still be attacked."
      },
      {
        "type": "heading",
        "text": "Practical Prevention Measures"
      },
      {
        "type": "paragraph",
        "text": "Keep inspection zones clear where applicable, repair leaks, avoid storing untreated timber against the building and maintain access to areas that need inspection. Do not alter or cover a termite management system without checking its requirements."
      },
      {
        "type": "paragraph",
        "text": "Our technicians can assess accessible areas and advise whether further inspection, maintenance or a termite management system should be considered. Recommendations depend on the construction, site conditions and existing protection."
      },
      {
        "type": "heading",
        "text": "Plan Ahead Rather Than React to Damage"
      },
      {
        "type": "paragraph",
        "text": "If you have recently moved house, carried out renovations or do not know the condition of the existing system, an inspection is a useful starting point. The recommended inspection interval will depend on the property and any applicable system conditions."
      },
      {
        "type": "heading",
        "text": "After landscaping or building work"
      },
      {
        "type": "paragraph",
        "text": "New paving, garden beds, soil levels and additions can change the way a termite management system is inspected or maintained. Keep installation records and check the system requirements before altering the perimeter. An inspection following significant changes may help identify new risks."
      },
      {
        "type": "heading",
        "text": "FAQs"
      },
      {
        "type": "faq",
        "question": "Does a termite management system make a home termite-proof?",
        "text": "No. Systems reduce risk and can help reveal entry; regular inspections remain important."
      },
      {
        "type": "faq",
        "question": "Can I prevent termites with general insect spraying?",
        "text": "General pest treatment is not a substitute for a properly assessed termite management programme."
      },
      {
        "type": "faq",
        "question": "Should I arrange an inspection even if I see no termites?",
        "text": "Yes, regular inspection is sensible because activity can be concealed."
      },
      {
        "type": "cta",
        "text": "Discuss Termite Protection for Your Property"
      }
    ]
  },
  {
    "pageNumber": 23,
    "sourceLabel": "Termite Management Systems",
    "slug": "termite-barriers",
    "url": "/termite-barriers/",
    "seoTitle": "Termite Management Systems Melbourne | Barriers & Monitoring",
    "metaDescription": "Discuss termite barriers, monitoring systems and protection options for Melbourne properties, including existing buildings and new construction.",
    "title": "Termite Management Systems for Melbourne Properties",
    "items": [
      {
        "type": "paragraph",
        "text": "A termite management system is not a one-size-fits-all product. The building design, foundation, access, site conditions and stage of construction influence which systems may be suitable. Our technicians can assess your requirements and discuss the available options."
      },
      {
        "type": "heading",
        "text": "Protection for Existing Buildings"
      },
      {
        "type": "paragraph",
        "text": "For existing properties, the approach may involve an appropriate chemical management system or monitoring and baiting arrangement, depending on the building and infestation status. We review accessible perimeter conditions and any existing system information before recommending work. Active termite activity may require separate treatment."
      },
      {
        "type": "heading",
        "text": "New Homes, Extensions and Renovations"
      },
      {
        "type": "paragraph",
        "text": "Termite management requirements for construction depend on the site, building design, applicable building rules and approved construction details. We discuss the project scope and coordinate with the relevant builder or building professional where required. Installation is subject to the system's specifications and installer requirements."
      },
      {
        "type": "paragraph",
        "text": "What Happens After Installation?"
      },
      {
        "type": "paragraph",
        "text": "Different systems have different inspection, maintenance and renewal requirements. We explain the relevant documentation, recommended inspection schedule and conditions that can affect ongoing performance. Keep any installation notices and records with your property information, and seek advice before alterations or landscaping that may interfere with the system."
      },
      {
        "type": "heading",
        "text": "Information we need for a system quotation"
      },
      {
        "type": "paragraph",
        "text": "For an existing property, tell us the foundation type if known, any previous termite activity and whether a system is already installed. For new construction, send the relevant plans, construction stage and builder contact. The installation scope, system specifications and documentation must be agreed before work begins."
      },
      {
        "type": "heading",
        "text": "Management System FAQs"
      },
      {
        "type": "faq",
        "question": "Which barrier is best?",
        "text": "There is no universal answer. We need to assess the construction, site and objectives."
      },
      {
        "type": "faq",
        "question": "How long does a barrier last?",
        "text": "It depends on the product, installation conditions and maintenance requirements. We do not quote a universal lifespan."
      },
      {
        "type": "faq",
        "question": "Can you work with my builder?",
        "text": "Tell us about the project and construction stage. We will confirm whether the requested installation is within our scope and authorisations."
      },
      {
        "type": "cta",
        "text": "Request a Termite Management System Quote"
      }
    ]
  },
  {
    "pageNumber": 24,
    "sourceLabel": "Pre-purchase Timber Pest Inspections",
    "slug": "pre-purchase-inspection",
    "url": "/pre-purchase-inspection/",
    "seoTitle": "Pre-purchase Timber Pest Inspection Melbourne | A1",
    "metaDescription": "Buying a Melbourne property? Arrange a pre-purchase timber pest inspection to understand visible activity, damage, risk and inspection limitations.",
    "title": "Know More About the Property Before You Buy",
    "items": [
      {
        "type": "paragraph",
        "text": "A fresh coat of paint and a well-presented house do not tell you everything about its timber condition. Before committing to a property, a timber pest inspection can help identify visible evidence of activity or damage and conditions that may increase future risk."
      },
      {
        "type": "paragraph",
        "text": "What Is Included in a Timber Pest Inspection?"
      },
      {
        "type": "paragraph",
        "text": "The inspection scope is agreed before the booking. Our technicians assess relevant accessible areas for evidence of timber pests, which may include subterranean termites, timber-boring insects and fungal decay within the agreed scope. We also consider observable conditions that may increase risk. We explain any limitations, including areas that cannot be accessed because of furnishings, construction or safety restrictions."
      },
      {
        "type": "heading",
        "text": "Making Sense of the Report"
      },
      {
        "type": "paragraph",
        "text": "The findings can help you decide whether further investigation, treatment or specialist building advice is warranted. An inspection does not establish that concealed areas are free from pests, nor does it determine structural adequacy. A separate building inspection may be appropriate, especially when damage is suspected."
      },
      {
        "type": "heading",
        "text": "Arranging Access Before Settlement or Auction"
      },
      {
        "type": "paragraph",
        "text": "Let us know the property address, whether you have an agent's contact details, and your inspection deadline. Where possible, organise the inspection before committing to the purchase, particularly before an auction. Appointment availability and report timing will be confirmed before booking."
      },
      {
        "type": "heading",
        "text": "Questions to ask before booking"
      },
      {
        "type": "paragraph",
        "text": "Confirm your purchase deadline, access arrangements, the report scope and expected delivery time. If you are also concerned about structural defects, arrange the appropriate building inspection separately. Where an inspection identifies a limitation or recommendation for further investigation, discuss it with your relevant property adviser before relying on the report for a purchase decision."
      },
      {
        "type": "heading",
        "text": "Buyer FAQs"
      },
      {
        "type": "faq",
        "question": "Is this a combined building and pest inspection?",
        "text": "Our service is a timber pest inspection. A building inspection is a separate service unless specifically arranged."
      },
      {
        "type": "faq",
        "question": "Will I receive a report?",
        "text": "We confirm the inspection and report scope before accepting the booking, including findings, limitations and recommendations."
      },
      {
        "type": "faq",
        "question": "Can it guarantee there are no termites?",
        "text": "No. Concealed activity and inaccessible areas are limitations of non-invasive inspection."
      },
      {
        "type": "cta",
        "text": "Request a Pre-purchase Inspection Quote"
      }
    ]
  },
  {
    "pageNumber": 25,
    "sourceLabel": "End-of-Lease Pest Control",
    "slug": "end-of-lease-pest-control",
    "url": "/end-of-lease-pest-control/",
    "seoTitle": "End-of-Lease Pest Control Melbourne | Flea Treatments for Rentals",
    "metaDescription": "Moving out of a rental property in Melbourne? Request an end-of-lease pest or flea treatment based on your property's agreed requirements.",
    "title": "End-of-Lease Pest and Flea Treatments",
    "items": [
      {
        "type": "paragraph",
        "text": "Moving out of a rental property often involves coordinating cleaning, key return and final inspections. If a pest treatment has been requested or is required in your circumstances, we can help arrange the appropriate service around your move-out date."
      },
      {
        "type": "heading",
        "text": "Match the Treatment to Your Requirements"
      },
      {
        "type": "paragraph",
        "text": "Send us the relevant rental agreement condition or written request from your property manager, along with details of the property and any pets or existing pest activity. Not every renter requires pest control, and a standard flea treatment is different from a service for an established infestation."
      },
      {
        "type": "paragraph",
        "text": "We will explain what can be included, which areas need access and when the appointment should take place in relation to cleaning and vacating. Where treatment is required, we provide the relevant service record and invoice."
      },
      {
        "type": "heading",
        "text": "Before We Attend"
      },
      {
        "type": "paragraph",
        "text": "Ensure the agreed areas are accessible and follow our preparation instructions. Let us know if the property is still occupied, furniture remains or animals are present. Arrange any required pet treatment through your veterinarian."
      },
      {
        "type": "heading",
        "text": "Coordinate the appointment with your move"
      },
      {
        "type": "paragraph",
        "text": "Send us the property manager’s requested service and the date keys are due back. Let us know whether pets lived at the property and whether cleaning or carpet work is scheduled. We can advise on the appropriate sequence and access requirements for the agreed treatment."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "faq",
        "question": "Does every tenant need an end-of-lease pest treatment?",
        "text": "No. Requirements depend on the circumstances and applicable tenancy rules. Ask your property manager or seek independent tenancy advice if unsure."
      },
      {
        "type": "faq",
        "question": "Can you supply proof of service?",
        "text": "We provide the relevant service documentation for completed work."
      },
      {
        "type": "faq",
        "question": "Does pest treatment guarantee my bond return?",
        "text": "No. Bond matters depend on the tenancy and other property conditions."
      },
      {
        "type": "cta",
        "text": "Book an End-of-Lease Treatment"
      }
    ]
  },
  {
    "pageNumber": 26,
    "sourceLabel": "Service Areas",
    "slug": "service-areas",
    "url": "/service-areas/",
    "seoTitle": "Melbourne Pest Control Service Areas | A1 Termite & Pest Control",
    "metaDescription": "A1 provides residential and commercial pest control throughout metropolitan Melbourne. Check coverage in the western, northern, eastern and south-eastern suburbs.",
    "title": "Pest Control Across Metropolitan Melbourne",
    "items": [
      {
        "type": "paragraph",
        "text": "We provide pest control and timber pest services for homes and workplaces across metropolitan Melbourne. Our coverage includes established suburbs, newer residential developments, industrial areas and commercial precincts. Contact us with your postcode to confirm service availability and an appointment."
      },
      {
        "type": "heading",
        "text": "Western Suburbs"
      },
      {
        "type": "paragraph",
        "text": "Werribee, Hoppers Crossing, Tarneit, Truganina, Point Cook, Williams Landing, Sunshine, Altona, Footscray and Melton."
      },
      {
        "type": "heading",
        "text": "Northern Suburbs"
      },
      {
        "type": "paragraph",
        "text": "Craigieburn, Epping, Thomastown, Reservoir, Preston, Bundoora, South Morang, Mill Park and surrounding areas."
      },
      {
        "type": "heading",
        "text": "Eastern Suburbs"
      },
      {
        "type": "paragraph",
        "text": "Box Hill, Doncaster, Blackburn, Ringwood, Bayswater, Croydon, Glen Waverley and nearby suburbs."
      },
      {
        "type": "heading",
        "text": "South-Eastern Suburbs"
      },
      {
        "type": "paragraph",
        "text": "Dandenong, Clayton, Springvale, Noble Park, Cranbourne, Berwick, Pakenham, Frankston and surrounding areas."
      },
      {
        "type": "heading",
        "text": "Inner Melbourne"
      },
      {
        "type": "paragraph",
        "text": "Melbourne CBD, Docklands, Southbank, Carlton, Richmond, Brunswick, St Kilda and Port Melbourne."
      },
      {
        "type": "heading",
        "text": "Find an Appointment Near You"
      },
      {
        "type": "paragraph",
        "text": "Tell us the type of pest, your suburb and the property type. We can confirm whether we cover the address, available appointments and the quoted price. Same-day or weekend appointments depend on technician availability and location."
      },
      {
        "type": "paragraph",
        "text": "Not sure whether we cover your address?"
      },
      {
        "type": "paragraph",
        "text": "Give us your suburb or postcode and the type of service required. Appointment availability can vary by location and the work involved. For a commercial property with multiple addresses, send the full site list so we can discuss the most practical servicing arrangements."
      },
      {
        "type": "cta",
        "text": "Check Availability in Your Suburb"
      }
    ]
  },
  {
    "pageNumber": 27,
    "sourceLabel": "Frequently Asked Questions",
    "slug": "faqs",
    "url": "/faqs/",
    "seoTitle": "Pest Control FAQs Melbourne | Pricing, Preparation & Treatment",
    "metaDescription": "Answers to common Melbourne pest control questions, including costs, appointment availability, preparation, pets, termites and follow-up.",
    "title": "Pest Control Questions, Answered",
    "items": [
      {
        "type": "paragraph",
        "text": "If this is your first time arranging pest control, you may have questions about cost, preparation or what happens afterwards. Here are answers to common enquiries. For instructions specific to your property, speak to our technicians before the appointment."
      },
      {
        "type": "heading",
        "text": "Bookings and Pricing"
      },
      {
        "type": "faq",
        "question": "How much does pest control cost?",
        "text": "Selected general treatments start from $180. The actual price depends on the pest, property size, activity, access and number of visits required. Specialist services are quoted separately."
      },
      {
        "type": "faq",
        "question": "Do you charge for a quote?",
        "text": "You can request a free quote. Where an on-site inspection is required as a separate paid service, its cost will be explained before booking."
      },
      {
        "type": "faq",
        "question": "Can you come today or on the weekend?",
        "text": "Same-day and flexible weekend appointments may be available. Contact us to check."
      },
      {
        "type": "heading",
        "text": "Before and After Treatment"
      },
      {
        "type": "faq",
        "question": "Do I need to leave the building?",
        "text": "The instructions depend on the product and treatment. We will tell you whether people or animals need to leave and when it is appropriate to re-enter."
      },
      {
        "type": "faq",
        "question": "Should I clean before the service?",
        "text": "Some services benefit from cleaning beforehand, while others need evidence left undisturbed. Follow the instructions for your specific pest."
      },
      {
        "type": "faq",
        "question": "What about pets or aquariums?",
        "text": "Tell us before treatment. Animals and aquariums may need to be removed, protected or otherwise managed according to the treatment requirements."
      },
      {
        "type": "faq",
        "question": "Why can I still see insects after a treatment?",
        "text": "Some methods take time, and new insects can emerge or enter the property. Contact us if you are concerned about the level of activity."
      },
      {
        "type": "heading",
        "text": "Termites, Follow-up and Commercial Work"
      },
      {
        "type": "faq",
        "question": "Can I treat suspected termites myself?",
        "text": "Leave the area undisturbed and arrange an assessment. General insect sprays are not a substitute for termite management."
      },
      {
        "type": "faq",
        "question": "Do you offer a warranty?",
        "text": "Any applicable warranty or follow-up arrangement depends on the pest, method and conditions. We explain it before work starts. Your rights under Australian Consumer Law are not excluded."
      },
      {
        "type": "faq",
        "question": "Do you offer ongoing commercial servicing?",
        "text": "Yes. We can discuss suitable inspection, monitoring and treatment intervals for the premises."
      },
      {
        "type": "heading",
        "text": "Before you accept a quote"
      },
      {
        "type": "faq",
        "question": "What is included in the price?",
        "text": "Ask which pests, rooms, outdoor areas and visits are included. We will explain any separate inspection or specialist service before you accept the quote."
      },
      {
        "type": "faq",
        "question": "Can I send a photo of the pest?",
        "text": "Yes. A clear photo taken safely can help us understand your enquiry, although it may not replace an inspection."
      },
      {
        "type": "cta",
        "text": "Ask Us a Question or Request a Quote"
      }
    ]
  },
  {
    "pageNumber": 28,
    "sourceLabel": "Contact Us",
    "slug": "contact-us",
    "url": "/contact-us/",
    "seoTitle": "Contact A1 Termite & Pest Control | Melbourne Quotes & Bookings",
    "metaDescription": "Contact A1 Termite & Pest Control for a free quote, pest treatment enquiry or termite inspection booking across metropolitan Melbourne.",
    "title": "Get in Touch With A1 Termite & Pest Control",
    "items": [
      {
        "type": "paragraph",
        "text": "Need help identifying a pest, arranging a treatment or getting a price for ongoing commercial servicing? Tell us what is happening at your property and we'll discuss the next step."
      },
      {
        "type": "paragraph",
        "text": "Call: 0406 161 308"
      },
      {
        "type": "paragraph",
        "text": "Business email: ____________________ (owner to complete; hide until supplied)"
      },
      {
        "type": "heading",
        "text": "Service area: Metropolitan Melbourne, Victoria"
      },
      {
        "type": "paragraph",
        "text": "Appointments: Flexible bookings, including weekends and urgent appointments by arrangement. Same-day service is subject to availability."
      },
      {
        "type": "heading",
        "text": "Help us quote the right work"
      },
      {
        "type": "paragraph",
        "text": "If you are contacting us about termites, mention whether you have found suspected live activity or need a routine inspection. For commercial premises, include the business type and whether you require a one-off visit or recurring service. You do not need to know the exact pest species before contacting us."
      },
      {
        "type": "heading",
        "text": "Request a Free Quote"
      },
      {
        "type": "paragraph",
        "text": "Complete the form below and let us know which suburb you are in. A brief description of the pest activity helps us determine what kind of appointment you may need."
      },
      {
        "type": "heading",
        "text": "Need an Urgent Appointment?"
      },
      {
        "type": "paragraph",
        "text": "If you have found suspected active termites, a wasp nest near a busy entry or another urgent pest issue, call us to discuss availability and appropriate precautions. For a medical emergency, call 000."
      }
    ]
  },
  {
    "pageNumber": 29,
    "sourceLabel": "Privacy Policy — draft for business/legal review",
    "slug": "privacy-policy",
    "url": "/privacy-policy/",
    "seoTitle": "Privacy Policy | A1 Termite & Pest Control",
    "metaDescription": "Information about how A1 Termite & Pest Control handles personal information provided through enquiries and service bookings.",
    "title": "Privacy Policy",
    "items": [
      {
        "type": "paragraph",
        "text": "A1 Termite & Pest Control respects the privacy of customers and people who enquire about our services. This policy explains how we handle information in connection with our website, enquiries and service bookings."
      },
      {
        "type": "heading",
        "text": "Information We Collect and Why"
      },
      {
        "type": "paragraph",
        "text": "When you contact us, we may collect your name, contact information, property location, details about the pest problem and information necessary to arrange or deliver a service. We may also keep records of quotations, appointments, invoices and treatments."
      },
      {
        "type": "paragraph",
        "text": "We use relevant information to respond to enquiries, arrange appointments, deliver services, manage customer records, meet applicable record-keeping obligations and respond to concerns. Please avoid providing unnecessary sensitive information through a general enquiry form."
      },
      {
        "type": "heading",
        "text": "Website and Service Providers"
      },
      {
        "type": "paragraph",
        "text": "We may use service providers to operate the website, manage communications, store records and process payments. Any website analytics, advertising technologies, cookies or other tracking tools actually used should be described here before publication, including their purposes and available choices. Information may be disclosed where reasonably necessary for service delivery or as required by law."
      },
      {
        "type": "heading",
        "text": "Information Security and Retention"
      },
      {
        "type": "paragraph",
        "text": "We take reasonable steps to protect information against unauthorised access, loss or misuse. Information is retained according to legitimate service, business and applicable legal record-keeping requirements. Our actual retention and disposal practices should be reflected in the published policy."
      },
      {
        "type": "heading",
        "text": "Access, Corrections and Questions"
      },
      {
        "type": "paragraph",
        "text": "If you want to ask about information we hold, request a correction or raise a privacy concern, contact A1 Termite & Pest Control through our website or by phone on 0406 161 308. We will consider the request in accordance with applicable obligations."
      },
      {
        "type": "heading",
        "text": "Updates"
      },
      {
        "type": "paragraph",
        "text": "This policy may be updated when our services, website or information-handling practices change."
      }
    ]
  },
  {
    "pageNumber": 30,
    "sourceLabel": "Terms and Conditions — draft for business/legal review",
    "slug": "terms-and-conditions",
    "url": "/terms-and-conditions/",
    "seoTitle": "Service Terms & Conditions | A1 Termite & Pest Control",
    "metaDescription": "Draft general service terms covering quotations, access, treatment preparation, follow-up and consumer rights for A1 pest control services.",
    "title": "Service Terms and Conditions",
    "items": [
      {
        "type": "paragraph",
        "text": "These general terms describe how A1 Termite & Pest Control arranges and delivers pest control services. The agreed quotation, inspection agreement or service-specific conditions provide the details of the work to be undertaken."
      },
      {
        "type": "heading",
        "text": "Quotations and Scope"
      },
      {
        "type": "paragraph",
        "text": "A quotation is based on the information available at the time and the agreed service scope. If site conditions, accessibility or pest activity differ materially from the information supplied, we will explain any proposed variation and obtain agreement before carrying out additional chargeable work. Applicable fees and the total price will be communicated before the relevant service is accepted."
      },
      {
        "type": "heading",
        "text": "Appointments and Access"
      },
      {
        "type": "paragraph",
        "text": "Customers should arrange suitable access and provide relevant information about occupants, pets, sensitive areas and site restrictions. If an appointment cannot proceed safely or as agreed, we will discuss suitable alternatives. Any cancellation, rescheduling or failed-access fees must be disclosed and agreed in advance."
      },
      {
        "type": "heading",
        "text": "Treatment Preparation and Results"
      },
      {
        "type": "paragraph",
        "text": "Customers should follow the preparation and aftercare instructions provided for their service. Outcomes may be influenced by pest species, infestation extent, building conditions, access, neighbouring activity and other factors. Some infestations require repeat visits. We explain the agreed work and expected follow-up arrangements."
      },
      {
        "type": "heading",
        "text": "Inspection Limitations and Follow-up"
      },
      {
        "type": "paragraph",
        "text": "Inspection services are limited to the agreed scope and relevant accessible areas. Concealed or inaccessible activity may not be identified. Any warranty, monitoring schedule, follow-up conditions and exclusions specific to a service will be set out in the applicable written quotation or agreement. These arrangements do not remove or limit rights that cannot lawfully be excluded."
      },
      {
        "type": "heading",
        "text": "Payments and Concerns"
      },
      {
        "type": "paragraph",
        "text": "Payment arrangements are set out in the agreed quotation or invoice. If you have a concern about work carried out, please contact us so that we can assess the issue and discuss the appropriate response."
      },
      {
        "type": "heading",
        "text": "Australian Consumer Law"
      },
      {
        "type": "paragraph",
        "text": "Nothing in these terms excludes, restricts or modifies consumer guarantees or remedies that cannot lawfully be excluded under Australian Consumer Law."
      }
    ]
  }
];

function convertSourceLists(items: SourceContentItem[]): SourceContentItem[] {
  const result: SourceContentItem[] = [];
  for (let index = 0; index < items.length;) {
    const item = items[index];
    const looksLikeListItem = (candidate: SourceContentItem | undefined): candidate is SourceContentItem & { text: string } =>
      candidate?.type === 'paragraph' && !!candidate.text && candidate.text.length < 100 && !/[.!?]$/.test(candidate.text);
    if (!looksLikeListItem(item)) { result.push(item); index++; continue; }
    const run: string[] = [];
    while (index < items.length) {
      const candidate = items[index];
      if (!looksLikeListItem(candidate)) break;
      run.push(candidate.text);
      index++;
    }
    if (run.length >= 3) result.push({ type: 'list', items: run });
    else run.forEach(text => result.push({ type: 'paragraph', text }));
  }
  return result;
}

export const sourcePages = rawSourcePages.map(page => ({ ...page, items: convertSourceLists(page.items) }));
