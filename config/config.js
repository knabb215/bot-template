module.exports = {
    ActiveRuntime: "dev", //Valid choices: dev, prod

    WebhookDataInterception: {
      AccessTokens: {
        TestForm: "labrat",
      },
      Channels: { 
        Applications: "",
      },
      ReviewRole: "",
    },

    Administration: { 
      BotLogChannel: "", //Set to the moderation channel.
      PrimaryServer: "", //Set to Test Server #2.
    },

    Bot: { 
      RuntimePort: 3003,
      Status: "online", //Valid choices: online, idle, dnd, invisible
      StatusMessage: "for my Admin's instructions", //Set this to whatever you'd like.
      Type: 2, //0 = Playing; 1 = Streaming; 2 = Listening; 3 = Watching; 4 = Custom; 5 = Competing
    },

    Client: {
        Development: { 
          ID: "",
          PERMISSIONS: "",
          SCOPE: "bot",
          SECRET: "",
          TOKEN: "", //
        },
        Production: { 
          ID: "", 
          PERMISSIONS: "", 
          SCOPE: "bot",
          SECRET: "",
          TOKEN: "",
        },
      }, 

    Database: { 
      Host: "127.0.0.1",
      Username: "zipbot",
      Password: "password",
      Database: "zipbot"
    },

    Prefix: "$",

    Settings: {
      AnnouncementsUI: { isOn: true }, 
      SetGMN: {isOn: true},
      Stats: {isOn: true},
    },

    Users: {
      Owner: "", 
      OWNERS: ["",] // THE BOT OWNERS ID.
    },
  }
