import { stores } from '../data/stores';

/**
 * Direct WhatsApp Click-to-Chat handler.
 * Immediately opens the shop owner's WhatsApp chat with a pre-filled product enquiry message.
 * Strictly avoids Web Share API, native share sheets, AirDrop, or intermediate screens.
 * 
 * @param {Object} product - Selected product object (id, name, category, price)
 */
export function handleWhatsAppEnquiry(product) {
  if (!product) return;

  // Primary store phone: 6005907831 in international format without +, spaces, or dashes (916005907831)
  const rawPhone = stores[0]?.whatsapp || '916005907831';
  const phone = rawPhone.replace(/\D/g, '');

  // Format price string safely
  const formattedPrice = typeof product.price === 'number' 
    ? `₹${product.price.toLocaleString('en-IN')}` 
    : (product.price || 'On Request');

  // Dynamically generate the structured product enquiry message
  const enquiryMessage = `Hi Narsingh Wholesaler 👋

I'm interested in this product:

Product: ${product.name}
Category: ${product.category || 'Clothing'}
Price: ${formattedPrice}
Product ID: ${product.id || 'N/A'}

Could you please share the available sizes and other details?

Thank you!`;

  // Construct direct wa.me click-to-chat URL
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(enquiryMessage)}`;

  // Directly navigate to WhatsApp to ensure smooth app handoff on mobile without leaving blank tabs
  window.location.href = whatsappUrl;
}
