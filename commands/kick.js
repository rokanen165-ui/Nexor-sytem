module.exports = {
    name: "طرد",

    async execute(message, args) {

        if (!message.member.permissions.has("KickMembers")) {
            return message.reply("❌ ما عندك صلاحية طرد الأعضاء.");
        }

        const member = message.mentions.members.first();

        if (!member) {
            return message.reply("❌ منشن العضو اللي بدك تطرده.");
        }

        if (!member.kickable) {
            return message.reply("❌ ما بقدر أطرد هذا العضو.");
        }

        await member.kick();

        message.reply(`👢 تم طرد ${member.user.tag}`);
    }
};
