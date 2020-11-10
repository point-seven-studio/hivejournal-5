/* esversion: 6 */
const _inv = {
  DEV: {
    auth0: {
      domain: 'hive-point-seven.auth0.com',
      clientId: 'dYpmvExNnJ3kMxD6XOFuY0wfOfiOIxd5',
    },
    tone_analyzer: {
      url:
        'https://api.us-south.tone-analyzer.watson.cloud.ibm.com/instances/387b2db2-e829-4ddf-8c76-666e85543690',
      key: 'P49X2B3yGMAgjiFnG_mJn5PTTQtq2PbnLeNIS-wGec8T',
      version: '2020-11-04',
    },
    personality_insights: {
      url:
        'https://api.us-south.personality-insights.watson.cloud.ibm.com/instances/05609b0b-f1bd-4c51-af6a-283646736c3e',
      key: 'xEHnXJRjV1zWsuTDBtrFvUgg3CTPb2gpW_05Wb7mx6dp',
      version: '2020-11-04',
    },
    spotify: {
      url: 'https://api.spotify.com/v1',
      client_id: '71585070a1b541f09580c9521bb20a97',
      client_secret: 'e54b703eeeae42eb816e4485486e9a74',
    },
    mongo: {
      url:
        'https://webhooks.mongodb-stitch.com/api/client/v2.0/app/stitch-app-1-cdzgt/service/',
      secret: 'gmu4V2Mgmu4V2MCzST5CzST5',
    },
    ipstack: {
      url: 'http://api.ipstack.com/',
      key: '512bb80e1eca1b8c5e024d4ed26412e8',
    },
  },
  PRODUCTION: {
    auth0: {
      domain: 'hive-point-seven.auth0.com',
      clientId: 'plxNHCej610iIwzoFrAKbpwzwW1T9wVI',
    },
    tone_analyzer: {
      url:
        'https://api.us-south.tone-analyzer.watson.cloud.ibm.com/instances/387b2db2-e829-4ddf-8c76-666e85543690',
      key: 'P49X2B3yGMAgjiFnG_mJn5PTTQtq2PbnLeNIS-wGec8T',
      version: '2020-11-04',
    },
    personality_insights: {
      url:
        'https://api.us-south.personality-insights.watson.cloud.ibm.com/instances/05609b0b-f1bd-4c51-af6a-283646736c3e',
      key: 'xEHnXJRjV1zWsuTDBtrFvUgg3CTPb2gpW_05Wb7mx6dp',
      version: '2020-11-04',
    },
    spotify: {
      url: 'https://api.spotify.com/v1',
      client_id: '71585070a1b541f09580c9521bb20a97',
      client_secret: 'e54b703eeeae42eb816e4485486e9a74',
    },
    mongo: {
      url:
        'https://webhooks.mongodb-stitch.com/api/client/v2.0/app/stitch-app-1-cdzgt/service/',
      secret: 'gmu4V2Mgmu4V2MCzST5CzST5',
    },
    ipstack: {
      url: 'http://api.ipstack.com/',
      key: '512bb80e1eca1b8c5e024d4ed26412e8',
    },
  },
  ENVIRONMENT: 'DEV',
};

module.exports = {
  getToneAnalyzerApi: () => {
    const data = _inv[_inv.ENVIRONMENT].tone_analyzer;
    return data;
  },
  getPersonalityInsightsApi: () => {
    const data = _inv[_inv.ENVIRONMENT].personality_insights;
    return data;
  },
  getSpotifyApi: () => {
    const data = _inv[_inv.ENVIRONMENT].spotify;
    return data;
  },
  getAuthApi: () => {
    const data = _inv[_inv.ENVIRONMENT].auth0;
    return data;
  },
  getMongoApi: () => {
    const data = _inv[_inv.ENVIRONMENT].mongo;
    return data;
  },
  getIpStackApi: () => {
    const data = _inv[_inv.ENVIRONMENT].ipstack;
    return data;
  },
};
