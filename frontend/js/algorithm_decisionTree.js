/**
 * DECISION TREE ALGORITHM
 * Used to traverse support intents and route them dynamically to leaf nodes.
 * Just like minmax searches down a tree, we traverse user inputs.
 */
const decisionTreeNodes = {
    'root': {
        text: 'Hi, how can I help you today?',
        options: [
            { label: 'Issue with Order', target: 'order_issue' },
            { label: 'Payment Problem', target: 'payment' },
            { label: 'Food Recommendations', target: 'recommendations' }
        ]
    },
    'order_issue': {
        text: 'I can help with that. What exactly went wrong with your order?',
        options: [
            { label: 'Missing Item', target: 'missing' },
            { label: 'Food Quality', target: 'quality' },
            { label: 'Wrong Order', target: 'wrong' },
            { label: 'Delay in Delivery', target: 'delay' }
        ]
    },
    'missing': { 
        text: 'We sincerely apologize. Which item is missing? You can claim an instant refund or request re-delivery.', 
        options: [
            { label: 'Claim Refund', target: 'refund_success' },
            { label: 'Request Re-delivery', target: 'redelivery_success' }
        ] 
    },
    'quality': {
        text: 'We take quality very seriously. What was the issue?',
        options: [
            { label: 'Cold Food', target: 'quality_report' },
            { label: 'Stale/Tasteless', target: 'quality_report' },
            { label: 'Found something in food', target: 'escalate' }
        ]
    },
    'quality_report': {
        text: 'Apologies. We have logged this complaint against the kitchen. A partial refund of 50% has been initiated.',
        options: [{ label: 'Return to Menu', target: 'root' }]
    },
    'escalate': {
        text: 'This is a strict violation. We have escalated this to the Canteen Supervisor immediately. Full refund initiated.',
        options: [{ label: 'Return to Menu', target: 'root' }]
    },
    'wrong': {
        text: 'Oops! Looks like a mix-up at the counter. Please bring the tray back to Counter 2 for a free replacement.',
        options: [{ label: 'Return to Menu', target: 'root' }]
    },
    'delay': {
        text: 'It is peak lunch hour (12:30 PM - 1:30 PM). Your order is in the queue and will be ready in approx 8-10 minutes.',
        options: [{ label: 'Return to Menu', target: 'root' }]
    },
    'refund_success': { 
        text: '✅ Navigated to Refund Node: Your refund has been approved instantly by our algorithm. The money will hit your bank account in 2-4 hours.', 
        options: [{ label: 'End Chat', target: 'root' }] 
    },
    'redelivery_success': { 
        text: '✅ Navigated to Re-delivery Node: A fresh item is being packed. Please show your app receipt at the counter.', 
        options: [{ label: 'End Chat', target: 'root' }] 
    },
    'payment': {
        text: 'Did your payment get deducted but the app says order failed?',
        options: [
            { label: 'Yes, deducted', target: 'refund_success' },
            { label: 'UPI App not opening', target: 'upi_issue' }
        ]
    },
    'upi_issue': {
        text: 'If the UPI deep link does not work on your device, please manually send the amount to canteen@srmramapuram using GPay/PhonePe.',
        options: [{ label: 'Return to Menu', target: 'root' }]
    },
    'recommendations': {
        text: 'I can help you decide! Whats your preference today?',
        options: [
            { label: 'Vegetarian', target: 'veg' },
            { label: 'Budget Pick', target: 'budget' },
            { label: 'High Protein / Non-Veg', target: 'protein' }
        ]
    },
    'veg': { 
        text: 'Our AI recommends the Veg Thali (₹70) or the hot Chole Bhature (₹60)!', 
        options: [{ label: 'Return to Menu', target: 'root' }] 
    },
    'budget': { 
        text: 'Short on cash? The Veg Puff (₹15) or Dahi Papdi Chaat (₹45) are student-favorites.', 
        options: [{ label: 'Return to Menu', target: 'root' }] 
    },
    'protein': { 
        text: 'For high protein, the Chicken Biryani (₹110) or Chicken Puff (₹25) are excellent choices.', 
        options: [{ label: 'Return to Menu', target: 'root' }] 
    }
};
