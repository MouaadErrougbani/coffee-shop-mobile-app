// setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/CoffeeShopService',
    createProxyMiddleware({
      target: 'http://localhost:8080', // Adresse de votre serveur backend
      changeOrigin: true,
    })
  );
};
