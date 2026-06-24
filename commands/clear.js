module.exports = {
    name: "مسح",

    async execute(message, args) {

        if (!message.member.permissions.has("ManageMessages")) {
            return message.reply("❌ ما عندك صلاحية مسح الرسائل.");
        }

        const amount = Number(args[0]);

        if (!amount || amount < 1 || amount > 100) {
            return message.reply("❌ اكتب رقم بين 1 و 100.");
        }

        await message.channel.bulkDelete(amount, true);

        const msg = await message.channel.send(`🧹 تم مسح ${amount} رسالة.`);

        setTimeout(() => {
            msg.delete().catch(() => {});
        }, 3000);
    }
};
