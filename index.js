const { Bot } = require("grammy");

const bot = new Bot("8499871315:AAEAs3d1OEywPZ3sp95viCtz3g1qBdKPLFA");


//команда start
bot.command('start', (ctx) => {
    console.log(ctx.from);
    
    ctx.reply('в этом боте вы сможете научиться программировать', ctx.from.first_name);
    ctx.react('💋');
});


//команда help
bot.command('help', (ctx) => {
    ctx.reply("доступные команднды бота: \n/help: помощь \n/start: старт бота \n/image: рандомные картинки \n/describsion: описание");
    ctx.react('🆒')
});


//команда describsion
bot.command('describsion', (ctx) => {
    ctx.reply("Твой персональный помощник по программированию \nУчи Java srcript, Python и другие языки прямо в тг. \nЗадавай вопросы, получай объяснения, примеры и практические занятия");
    ctx.react('✍')
});


//картинки
const images = [
  'https://avatars.mds.yandex.net/i?id=954b11f00f6521354dafea10aceee5f58cdc57f9-10952687-images-thumbs&n=13',
  'https://i.pinimg.com/originals/b8/1c/b6/b81cb66949d8857992d772f29fc84b87.jpg',
];


//команда для выбора рандомной картинки
bot.command('image', async (ctx) => {
  const randomImage = images[Math.floor(Math.random() * images.length)];
  await ctx.replyWithPhoto(randomImage);
});


//команда для ответа текста в обратном порядке 
bot.on("message:text", (ctx) => {
    const text = ctx.message.text;
    const reversed = text.split("").reverse().join("");
    ctx.reply(reversed);
});


//если отправили пустое сообщение выдается ошибка
bot.on('message:text', async (ctx) => {
  const text = ctx.message.text;

  const cleanedText = text.trim();

  if (!cleanedText) {
    return ctx.reply('Пожалуйста, введите текст');
  }

  await ctx.reply(`Вы написали: ${cleanedText}`);
});


bot.start();