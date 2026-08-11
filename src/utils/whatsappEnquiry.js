import { stores } from '../data/stores';

/**
 * Handles product inquiry via Web Share API (with native image sharing where supported)
 * or falls back gracefully to standard WhatsApp wa.me click-to-chat URL.
 * 
 * @param {Object} product - Product details object (id, name, category, price, image)
 */
export async function handleWhatsAppEnquiry(product) {
  if (!product) return;

  const phone = stores[0]?.whatsapp || '916005907831';
  
  // Format price string safely
  const formattedPrice = typeof product.price === 'number' 
    ? `₹${product.price.toLocaleString('en-IN')}` 
    : (product.price || 'On Request');

  // Format clean, professional enquiry message
  const enquiryMessage = `Hi Narsingh Wholesaler 👋

I'm interested in this product:

*${product.name}*

Category: ${product.category || 'Clothing'}
Price: ${formattedPrice}
Product ID: ${product.id || 'N/A'}

Could you please share the available sizes and other details?

Thank you!`;

  // Fallback URL for direct WhatsApp web / app link
  const fallbackWhatsAppUrl = `https://wa.me/${phone}?text=${encodeURIComponent(enquiryMessage)}`;

  // 1. Check if browser supports Web Share API with files
  if (product.image && typeof window !== 'undefined' && navigator.share && navigator.canShare) {
    try {
      // Resolve absolute URL for image if relative
      const imageUrl = product.image.startsWith('http') 
        ? product.image 
        : `${window.location.origin}${product.image}`;

      // Fetch image asset & convert to File
      const response = await fetch(imageUrl);
      if (response.ok) {
        const blob = await response.blob();
        const ext = blob.type.split('/')[1] || 'jpg';
        const file = new File([blob], `${product.id || 'product'}.${ext}`, {
          type: blob.type || 'image/jpeg',
        });

        // Test if sharing file array is supported on this browser/device
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: product.name,
            text: enquiryMessage,
          });
          return; // Successfully shared via native share sheet!
        }
      }
    } catch (err) {
      // If user cancelled the share sheet dialog (AbortError), exit quietly
      if (err.name === 'AbortError') {
        return;
      }
      console.warn('Web Share API with image file failed, falling back to direct WhatsApp link:', err);
    }
  }

  // 2. Fallback: Direct WhatsApp Click-to-Chat URL
  window.open(fallbackWhatsAppUrl, '_blank');
}
