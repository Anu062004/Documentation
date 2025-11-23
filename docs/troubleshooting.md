# Troubleshooting

Common issues and solutions when using Hawkeye.

## Model Loading Issues

### Issue: Model file not found

**Error:**
```
Error: Model file not found: xgb_advanced/xgboost_advanced_model.joblib
```

**Solution:**
1. Verify model files are in the `xgb_advanced/` directory
2. Check file permissions
3. Verify `ML_MODEL_PATH` environment variable

### Issue: Model loading timeout

**Error:**
```
Error: Model loading timeout
```

**Solution:**
1. Check model file size (should be ~169MB)
2. Verify sufficient memory available
3. Consider lazy loading model on first request

## API Issues

### Issue: 401 Unauthorized

**Error:**
```json
{
  "success": false,
  "error": "Unauthorized"
}
```

**Solution:**
1. Verify API key is correct
2. Check `Authorization` header format: `Bearer YOUR_API_KEY`
3. Ensure API key is set in environment variables

### Issue: 400 Bad Request

**Error:**
```json
{
  "success": false,
  "error": "Invalid input"
}
```

**Solution:**
1. Verify request body format
2. Check required fields are present
3. Validate feature values match expected schema

### Issue: 500 Internal Server Error

**Error:**
```json
{
  "success": false,
  "error": "Internal server error"
}
```

**Solution:**
1. Check server logs for detailed error
2. Verify model files are accessible
3. Check Python dependencies are installed
4. Verify sufficient memory/CPU resources

## Performance Issues

### Issue: Slow predictions

**Symptoms:**
- Predictions take > 1 second
- High latency

**Solution:**
1. Enable model caching
2. Use batch predictions for multiple incidents
3. Optimize feature extraction
4. Consider using faster hardware

### Issue: High memory usage

**Symptoms:**
- Application uses excessive memory
- Out of memory errors

**Solution:**
1. Implement model lazy loading
2. Clear model cache periodically
3. Use smaller batch sizes
4. Consider model quantization

## Integration Issues

### Issue: CORS errors

**Error:**
```
Access to fetch at '...' from origin '...' has been blocked by CORS policy
```

**Solution:**
1. Configure CORS in Next.js API routes
2. Add allowed origins to CORS configuration
3. Verify preflight requests are handled

### Issue: Webhook not receiving events

**Symptoms:**
- Webhooks not triggered
- No events received

**Solution:**
1. Verify webhook URL is accessible
2. Check webhook signature verification
3. Verify webhook endpoint returns 200 OK
4. Check webhook configuration in dashboard

## Model Issues

### Issue: Low prediction confidence

**Symptoms:**
- Predictions have low confidence scores
- Inconsistent results

**Solution:**
1. Verify input features match training data distribution
2. Check for data drift
3. Consider retraining model with new data
4. Review feature importance analysis

### Issue: Incorrect predictions

**Symptoms:**
- Predictions don't match expectations
- Model accuracy degraded

**Solution:**
1. Verify feature preprocessing matches training
2. Check feature values are in expected ranges
3. Review model performance metrics
4. Consider model retraining

## Getting Help

If you're still experiencing issues:

1. **Check Logs**: Review application logs for detailed errors
2. **GitHub Issues**: Open an issue on [GitHub](https://github.com/SCARPxVeNOM/hawkeye/issues)
3. **Documentation**: Review relevant documentation sections
4. **Community**: Ask in discussions or Discord

## Common Solutions

### Clear Cache

```bash
# Clear Next.js cache
rm -rf .next

# Clear node modules
rm -rf node_modules
npm install
```

### Reset Environment

```bash
# Remove environment files
rm .env.local

# Recreate with correct values
cp .env.example .env.local
# Edit .env.local with your values
```

### Verify Installation

```bash
# Check Node.js version
node --version  # Should be 18+

# Check Python version
python --version  # Should be 3.8+

# Verify dependencies
npm list
pip list
```

---

Still need help? Check the [API Reference](/docs/api/overview) or open a [GitHub issue](https://github.com/SCARPxVeNOM/hawkeye/issues).

