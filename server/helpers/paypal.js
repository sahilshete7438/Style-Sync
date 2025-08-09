const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AetDDOnBf0pZtk0oMbUtcGjc2WJEfpjrOnUUJ1pnNTjCdge-H7niUS75RPQVgFAKi9xg3077YguIrv5h",
  client_secret: "EEpUfCEgECODmsLZ_r5rvK8PUEQy2JLDK6X-qdV4fOKLHKFYnJWssNgiA0YNzho2roZlLANCClXlhFi_",
});

module.exports = paypal;