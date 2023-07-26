"use strict";

require("dotenv-flow").config();
const { Client } = require("discord.js-selfbot-v13");
const { channelID, messageIDs } = require("./config.json");

const client = new Client({ checkUpdate: false });

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	client.user.setPresence({ status: "invisible" });

	setInterval(() => {repin()}, 5000);
});

async function repin() {
	let channel = client.channels.cache.get(channelID);
	for (let i = 0; i < messageIDs.length; i++) {
		let message = await channel.messages.fetch(messageIDs[i]);
		try {
			if (!message.pinned) {
				message.pin();
			}
		} catch (error) {
			console.log(error);
		}
	}
}

client.login(process.env.CLIENT_TOKEN);
