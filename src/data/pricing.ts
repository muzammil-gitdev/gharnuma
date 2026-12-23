/** Edit the plan here: price, billing note and the list of inclusions. */
export const plan = {
  name: 'Complete Hosting Support',
  price: 'Rs. 5,000',
  period: '/ month',
  unit: 'Per property',
  badge: 'Fixed monthly pricing',
  note: 'Have multiple properties? Contact us for customized pricing.',
  heading: "What's Included in Your Plan",
  groups: [
    {
      title: 'Guest Support',
      items: [
        '24/7 guest messaging support',
        'Dedicated telephone support for guests',
        '2-minute message response target',
        'Booking and availability inquiries',
        'Pre-booking guest assistance',
        'Guest complaints and issue handling',
        'Property information and house rules assistance',
      ],
    },
    {
      title: 'Booking & Stay Coordination',
      items: [
        'Guest check-in and check-out coordination',
        'Check-in instructions and arrival assistance',
        'Early check-in and late check-out requests',
        'Booking modification and cancellation assistance',
        'Guest communication throughout their stay',
      ],
    },
    {
      title: 'Property & Staff Coordination',
      items: [
        'Direct coordination with property hosts',
        'Coordination with housekeeping and domestic staff',
        'Post-checkout cleaning coordination',
        'Property readiness confirmation before guest arrival',
        'Maintenance issue reporting and escalation',
        'Lost and found coordination',
      ],
    },
    {
      title: 'Guest Experience',
      items: [
        'Proactive guest follow-ups',
        'Special guest request coordination',
        'Post-stay feedback and review reminders',
        'Guest issue escalation to the host',
      ],
    },
  ],
}
