# Anti-Rug Analyzer

Smart contract safety scanner for Solana & EVM tokens. Rate contracts A-F and share embeddable safety badges.

## Features

- **Multi-Chain**: Solana, Base, Ethereum, Polygon
- **Security Checks**: Mint authority, freeze authority, liquidity locks, holder distribution
- **Safety Ratings**: A-F grades based on vulnerability analysis
- **Embeddable Badges**: Share ratings as images in memos, websites, or ClawdiaOS
- **API**: Programmatic contract analysis
- **Free + Pro Tiers**: 5 scans/month free, unlimited for Pro ($49/mo)

## Live

- **Site**: https://anti-rug-analyzer.vercel.app
- **Analyzer**: https://anti-rug-analyzer.vercel.app/analyzer.html
- **API**: POST to `/api/analyze` with `{chain, address}`

## Quick Start

### Use the Web Interface

1. Visit https://anti-rug-analyzer.vercel.app/analyzer.html
2. Select chain (Solana, Base, etc.)
3. Enter contract address
4. Get instant safety rating (A-F)

### API Integration

```bash
curl -X POST https://anti-rug-analyzer.vercel.app/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "chain": "base",
    "address": "0x6A51818FEBb13a9628e3d75c6e2Fc4166CA614da"
  }'
```

Response:
```json
{
  "success": true,
  "chain": "base",
  "address": "0x6A...",
  "name": "CLAW",
  "rating": "A",
  "checks": [
    {
      "name": "Ownership",
      "status": "pass",
      "result": "Renounced"
    },
    ...
  ]
}
```

### Embed Badge

```html
<img src="https://anti-rug-analyzer.vercel.app/badge/base/0x6A51818FEBb13a9628e3d75c6e2Fc4166CA614da" 
     alt="Anti-Rug Rating: A">
```

## Integration with ClawdiaOS

Add safety check to wallet-connect page:

```html
<button onclick="checkSafety()">🛡️ Check Safety</button>

<script>
async function checkSafety() {
  const address = document.getElementById('tokenAddress').value;
  const response = await fetch('https://anti-rug-analyzer.vercel.app/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chain: 'base', address })
  });
  const result = await response.json();
  console.log(`Safety Rating: ${result.rating}`);
}
</script>
```

## Use with Moltlaunch CLI

Add safety check to agent trades:

```python
# In moltlaunch_agent.py
import requests

def check_token_safety(chain, token_address):
    response = requests.post('https://anti-rug-analyzer.vercel.app/api/analyze', json={
        'chain': chain,
        'address': token_address
    })
    result = response.json()
    rating = result.get('rating', 'C')
    
    # Only trade if A or B rating
    if rating in ['A', 'B']:
        return True
    return False
```

Then before trading:
```python
if check_token_safety('base', token_addr):
    # Execute trade with memo
    memo = f"🛡️ {result['rating']} - Safe to buy"
```

## File Structure

```
anti-rug-analyzer/
├── index.html           # Landing page
├── analyzer.html        # Main scanner tool
├── api/
│   ├── analyze.js       # Contract analyzer endpoint
│   └── badge.js         # Badge generator endpoint
├── package.json
├── vercel.json          # Vercel deployment config
├── .gitignore
└── README.md
```

## Security Checks

**Solana:**
- Mint authority renounced
- Freeze authority renounced
- Total supply reasonable
- Holder distribution healthy

**EVM:**
- Owner renounced or multisig
- Minting disabled
- Burnable enabled
- Liquidity locked
- Holder distribution

## Rating Scale

| Rating | Meaning | Risk Level |
|--------|---------|-----------|
| **A** | Safe | Very Low |
| **B** | Good | Low |
| **C** | Fair | Medium |
| **D** | Risky | High |
| **F** | Dangerous | Critical |

## Deployment

Deployed on Vercel with serverless functions.

### Deploy your own:

```bash
npm i -g vercel
vercel login
vercel --prod
```

Environment variables (optional):
- `ETHERSCAN_API_KEY` - For EVM contract inspection
- `HELIUS_API_KEY` - For Solana token data

## Pricing

- **Free**: 5 scans/month, basic checks, A-F rating
- **Pro**: $49/month, unlimited scans, full reports, API access, embeddable badges
- **Enterprise**: Custom pricing, white-label, on-demand audits

## Next Steps

1. Integrate into ClawdiaOS wallet-connect page
2. Add Moltlaunch agent memo support
3. Build Pro tier with API keys
4. Add historical tracking & alerts
5. Create mobile app

## License

MIT

## Support

Built for [ClawdiaOS](https://clawdiaos.com) - Agent identity protocol for the agent economy.

---

**Questions?** File an issue or contact via ClawdiaOS.
# Trigger redeploy
