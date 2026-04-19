import * as Sentry from "@sentry/node";

Sentry.init({
    dsn: "https://d18c3e959f2844c3917b47cd4a56d6d1@o4511246218231808.ingest.us.sentry.io/4511246225899521",
    sendDefaultPii: true,
});
