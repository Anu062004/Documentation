# Authentication

Hawkeye API uses API keys for authentication.

## Getting an API Key

1. Sign up at your Hawkeye dashboard
2. Navigate to API Settings
3. Generate a new API key
4. Store it securely

## Using API Keys

### Header Authentication

Include your API key in the `Authorization` header:

```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
  https://api.hawkeye.com/predict
```

### JavaScript/TypeScript

```typescript
const response = await fetch('https://api.hawkeye.com/predict', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(data),
});
```

### Python

```python
import requests

headers = {
    'Authorization': f'Bearer {API_KEY}',
    'Content-Type': 'application/json',
}

response = requests.post(
    'https://api.hawkeye.com/predict',
    headers=headers,
    json=data
)
```

## Environment Variables

Store your API key securely:

```bash
# .env
HAWKEYE_API_KEY=your_api_key_here
```

```typescript
// In your code
const API_KEY = process.env.HAWKEYE_API_KEY;
```

## Security Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** for storage
3. **Rotate keys regularly**
4. **Use different keys** for development and production
5. **Revoke compromised keys** immediately

## Error Responses

### Invalid API Key

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid API key"
  }
}
```

### Missing API Key

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "API key required"
  }
}
```

## Next Steps

- [Endpoints](/docs/api/endpoints) - API reference
- [Examples](/docs/api/examples) - Integration examples

