const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

async function analyzeImage(imagePath) {
  const form = new FormData();
  form.append('file', fs.createReadStream(imagePath));
  const { data } = await axios.post(`${AI_URL}/detect`, form, {
    headers: form.getHeaders(), timeout: 30000
  });
  return {
    damageType:  data.damage_type,
    confidence:  data.confidence,
    severity:    data.severity,
    urgency:     data.urgency,
    boundingBox: data.bounding_box,
    description: data.description,
  };
}

async function predictFailure(assetData) {
  const { data } = await axios.post(`${AI_URL}/predict-failure`, assetData, { timeout: 10000 });
  return data;
}

module.exports = { analyzeImage, predictFailure };
