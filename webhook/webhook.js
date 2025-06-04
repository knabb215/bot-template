const express = require('express');
const bodyParser = require('body-parser');
const moment = require('moment');
require('moment-timezone');
const c = require('../config/config');

const app = express();
app.use(bodyParser.json());

const appliedon = moment(new Date()).tz('UTC').format('ddd, MMM Do, YYYY @ HH:mm:ss z');

// Custom logging middleware
function logServerActivity(req, res, next) {
    if(req.body.access_token) {
      console.log(`[WDI]: ${req.method} ${req.url} - Access Token: ${req.body.access_token}`);
      next();
    } else {
      console.log(`[WDI]: ${req.method} ${req.url}`);
      next();
    }
}
  
app.use(logServerActivity);

app.post('/webhook', (req, res) => {
  const embed = req.body.embed;
  const access_token = req.body.access_token;

  if (access_token === c.WebhookDataInterception.AccessTokens.ArchivistApplication) {
    console.log(`[WDI] Received submission from Archivist Application`);
    console.log(`[WDI] Attempting to create thread in #archivist-test-chan`);
    const channel = getClient().channels.cache.get(c.WebhookDataInterception.Channels.Applications); // Get client from a function
    const threadName = embed.title.replace('New Archivist Application: ', '');
    channel.threads.create({
        name: threadName,
        type: 11,
        message: `Archivist Application submitted on ${appliedon} and is ready for review by an ${reviewRole}.`,
        autoArchiveDuration: 1440,
    }).then(thread => {
    thread.send({embeds: [embed] });
    });
    res.sendStatus(200);
  } 
  
  else if (access_token === c.WebhookDataInterception.AccessTokens.SupervisorApplication) {
    console.log(`[WDI] Received submission from Supervisor Application`);
    console.log(`[WDI] Attempting to create thread in #archivist-test-chan`);
    const channelId = '1120754096253714544';
    const channel = getClient().channels.cache.get(c.WebhookDataInterception.Channels.Applications); // Get client from a function
    const threadName = embed.title.replace('New Supervisor Application: ', '');
    channel.threads.create({
        name: threadName,
        type: 11,
        message: `Supervisor Application submitted on ${appliedon} and is ready for review by an ${reviewRole}.`,
        autoArchiveDuration: 1440,
    }).then(thread => {
    thread.send({embeds: [embed] });
    });
    res.sendStatus(200);
  } 
  
  else if (access_token === c.WebhookDataInterception.AccessTokens.TestForm) {
    console.log(`[WDI] Received submission from Test Form`);
    console.log(`[WDI] Attempting to create thread in #⟬🧪🥼⟭scilab`);
    const channelId = '1161522423280173137';
    const channel = getClient().channels.cache.get(channelId); // Get client from a function
    const threadName = embed.title.toString();
    channel.threads.create({
        name: threadName,
        type: 11,
        message: `Test Form submitted on: ${appliedon}`,
        autoArchiveDuration: 1440,
    }).then(thread => {
    thread.send({embeds: [embed] });
    });
    res.sendStatus(200);
  } 
  
  else {
    res.sendStatus(403);
  }
});

app.post('/webhook/eula', (req, res) => {
  const embed = req.body.embed;
  const access_token = req.body.access_token;

  if (access_token === c.WebhookDataInterception.AccessTokens.ArchivistApplication) {
    console.log(`[WDI] Received submission from Archivist Application`);
    console.log(`[WDI] Attempting to create thread in #archivist-test-chan`);
    const channel = getClient().channels.cache.get(c.WebhookDataInterception.Channels.Applications); // Get client from a function
    const threadName = embed.title.replace('New Archivist Application: ', '');
    channel.threads.create({
        name: threadName,
        type: 11,
        message: `Archivist Application submitted on ${appliedon} and is ready for review by an ${reviewRole}.`,
        autoArchiveDuration: 1440,
    }).then(thread => {
    thread.send({embeds: [embed] });
    });
    res.sendStatus(200);
  }   else {
    res.sendStatus(403);
  }
});

function getClient() {
  return require("../index");
}

console.log('[WDI] Webhook Data Interception is ready to intercept.');
module.exports = app;
