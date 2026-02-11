/**
 * Anti-Rug Badge Generator
 * Generates embeddable safety rating badges
 */

export default async function handler(req, res) {
  const { chain, address } = req.query;

  if (!chain || !address) {
    return res.status(400).json({ error: 'Missing chain or address' });
  }

  // Fetch cached rating or analyze
  try {
    const ratingData = await getRating(chain, address);
    
    // Generate SVG badge
    const badge = generateBadgeSVG(ratingData.rating, ratingData.safe);
    
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(badge);
  } catch (error) {
    console.error('Badge error:', error);
    return res.status(500).send(generateErrorBadge());
  }
}

async function getRating(chain, address) {
  // In production, fetch from cache/database
  // For now, return default safe rating
  return {
    rating: 'A',
    safe: true,
    chain,
    address
  };
}

function generateBadgeSVG(rating, safe) {
  const colors = {
    A: { bg: '#00ff88', text: '#000', label: 'Safe' },
    B: { bg: '#ffaa00', text: '#000', label: 'Good' },
    C: { bg: '#ff6b35', text: '#fff', label: 'Fair' },
    D: { bg: '#ff3333', text: '#fff', label: 'Risky' },
    F: { bg: '#990000', text: '#fff', label: 'Danger' }
  };

  const color = colors[rating] || colors.C;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="40">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${color.bg};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color.bg};stop-opacity:0.8" />
        </linearGradient>
      </defs>
      <rect width="150" height="40" fill="url(#grad)" rx="6"/>
      <text x="75" y="25" font-family="Arial,sans-serif" font-size="14" font-weight="bold" 
            text-anchor="middle" fill="${color.text}">
        🛡️ ${rating} - ${color.label}
      </text>
    </svg>
  `;
}

function generateErrorBadge() {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="40">
      <rect width="150" height="40" fill="#999" rx="6"/>
      <text x="75" y="25" font-family="Arial,sans-serif" font-size="12" font-weight="bold" 
            text-anchor="middle" fill="#fff">
        ? - Unknown
      </text>
    </svg>
  `;
}
