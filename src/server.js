const { buildApp } = require('./app');

const port = process.env.PORT || 3000;
const app = buildApp();

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on ${port}`);
  });
}

module.exports = app;
