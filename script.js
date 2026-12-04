
function openSurprise() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("mainContent").classList.remove("hidden");

    makeHearts();
}

function makeHearts() {
    const container = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.innerHTML = ["💜", "♡", "💕", "🌸", "✨"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 7500);
    }
}

// Photo enlargement
function showPhoto(photo) {
    document.getElementById("expandedPhoto").src = photo.src;
    document.getElementById("photoModal").style.display = "flex";
}

function closePhoto() {
    document.getElementById("photoModal").style.display = "none";
}

// Background music
function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");
    const record = document.getElementById("record");

    if (music.paused) {
        music.play().then(() => {
            button.textContent = "⏸ pause music";
            record.classList.add("playing");
        }).catch(() => {
            alert("Please check that your music file is in the music folder!");
        });
    } else {
        music.pause();
        button.textContent = "▶ play music";
        record.classList.remove("playing");
    }
}

// Automatically keep the heart animation going
setInterval(makeHearts, 3500);

const loveMessage = `happy 24th birthday NADIA AQILAHHMANN. ❤️

first of all, i hope that when you read this, you know just how special you are to me. i know a birthday is supposed to be about celebrating another year of life, receiving presents, eating cake and making memories, but today, i want to take a little moment to remind you of something that i probably don't say enough. you are someone worth celebrating, not just today, but every single day. i know i could have gotten you flowers, or written you a another letter or prepared something more conventional, but i wanted to do something different this time. i wanted to create something that you could keep, something that would always be here whenever you feel like reading it again. so instead of putting my thoughts on a piece of paper, i decided to put them into something a little more personal. something i could build with my own hands, using the same field of study that nasiraMAN is pursuing. i thought it would be a little special to create something through applications development, especially knowing that it is something that connects both of us in a small way. i hope you don't see the absence of gifts, flowers or a handwritten letter as a lack of effort or affection. because behind this little webpage is someone who genuinely wanted to make your birthday different from the usual. perhaps one day, when you look back at this, you will remember that someone once built an entire little corner of the internet just to make you smile. funny how life works, isn't it? who would have thought that two people who didn't even know each other at the beginning of august would end up here? all because of mr heartbreaker. if someone had told me back then that you would become someone so important in my life, i probably wouldn't have believed them. but somehow, through the most ordinary introduction, life brought someone extraordinary into my world. and i think that's one of the things i appreciate most about getting to know you. you came into my life without me knowing how much of a difference you would eventually make. i got to discover little things about you, your personality, your habits, your thoughts, your strengths and even the parts of yourself that you might not always be comfortable showing. and the more i got to know you, the more i realised that there is so much more to you than what people see on the surface. aqilah, i hope you never underestimate the kind of person you are. you are wonderful in ways that you might not even recognise. although you might not have everything figured out about your future, i hope you never feel pressured to have all the answers right now. you are allowed to be uncertain. you are allowed to change your mind. you are allowed to explore different paths until you find something that makes your heart happy. you don't have to have your entire life planned out at 24. you don't have to compete with anyone else's achievements or measure your progress against somebody else's timeline. i hope you give yourself the same patience that you so often deserve from other people. i hope you continue studying, growing, learning and becoming the woman you want to be. and even on the days when things get difficult, when assignments pile up, when work gets tiring or when you start questioning whether you are doing enough, please remember that you are already doing more than you give yourself credit for. i am proud of you, not just for what you achieve, but for the person you are becoming. i also know that life hasn't always been easy for you. there are things from your past that you probably wish you never had to experience, and there are moments when you might feel like you have to look over your shoulder even when all you want is peace. i hope that as you enter another year of your life, you slowly find the freedom to live without being defined by what happened before. you deserve peace. you deserve privacy. you deserve to feel safe. you deserve to wake up without having to worry about someone else's actions affecting your day. your past does not own you, and nobody should have the power to make you feel like you cannot move forward. i hope this new chapter brings you more happiness than the previous ones ever did. i want to acknowledge something else too. i know i haven't always made things easy between us. i know there have been times when i've upset you, especially when it comes to my girl best friends and the way i interact with them. i know that there have been moments when my actions or the way i handled certain situations made you feel like you had to fight for your place in my life. and honestly, i am sorry. i am sorry for the times when i made you question where you stood with me. i am sorry for the times when you felt like you had to compete for attention, reassurance or affection. i am sorry if i ever made you feel like being important to me was something you had to earn. i don't want you to feel that way. you should never have to fight to be heard, fight to be understood or constantly prove that you deserve to matter. i understand that saying sorry alone doesn't change how you feel, and i know that trust and reassurance are built through actions, not just words written in a birthday letter. i don't expect you to forget the things that have hurt you just because today is your birthday. but i want you to know that i recognise where i've fallen short, and i want to do better. i want to learn how to love you in ways that make you feel secure rather than uncertain. i want to become someone whose actions bring you peace instead of questions. i want you to feel appreciated without having to ask, reassured without having to beg and valued without having to compare yourself to anyone else. you are not in a competition, aqilah. you are not fighting for a position on a leaderboard. you are a person with your own feelings, your own needs and your own heart, and you deserve to be treated with care. i cannot promise that i will never make mistakes because i am human too, and there will probably be days when i get things wrong. but i can promise that i want to keep learning, listening and understanding you better. i want us to become two people who can grow together instead of two people who constantly have to defend themselves against each other. i want us to be able to talk about the difficult things without feeling like loving each other has to be difficult. and most importantly, i want you to know that your feelings will never be something i should simply dismiss. please don't ever think that you are too sensitive for wanting reassurance or too demanding for wanting to feel loved. your feelings matter. you matter. as you turn 24, i hope you become even kinder to yourself. i hope you stop being so hard on yourself when you make mistakes. i hope you learn to appreciate the little things you accomplish instead of only focusing on the things you haven't achieved. i hope you look in the mirror and see someone who is worthy of love, respect and happiness. i hope you never allow the people who hurt you to convince you that you are difficult to love. i hope you never shrink yourself just to make other people comfortable. and i hope that no matter how much life changes you, you never lose the beautiful parts of yourself that make you aqilah. i also hope that you continue growing closer to allah. i know that becoming a better person is something that takes time, and nobody becomes perfect overnight. there will be good days and difficult days, moments when your iman feels strong and moments when you might struggle. but please don't ever give up on yourself. every small effort matters. every sincere intention matters. every time you choose to improve yourself, even when nobody is watching, it matters. don't let your mistakes make you feel like you cannot return to allah. his mercy is greater than our shortcomings, and there is always room to start again. i hope you find comfort in your prayers, strength in your faith and peace in knowing that whatever is written for you will never miss you. and if there is one thing i wish for you in this new chapter, it is that you become genuinely happy. not just happy because someone bought you something, not just happy because everything is going according to plan, but happy in a way that comes from within. the kind of happiness where you can sit quietly, take a deep breath and feel grateful for the life you are living. the kind where you don't have to question your worth, compare your journey or carry the weight of things that are no longer yours to carry. i hope you get to travel to places you've always wanted to visit, eat all the food you love, achieve the things you've been working towards and experience moments that make you forget to check your phone because you're too busy enjoying life. i hope you receive opportunities you never expected and blessings you never thought to ask for. i hope 24 treats you gently. i hope it gives you more reasons to smile, more reasons to laugh until your stomach hurts and more memories that you will look back on with the biggest smile. and if life ever becomes overwhelming, i hope you remember that you don't always have to be strong. you don't always have to have everything together. you are allowed to cry, to rest, to take a break and to ask for help. you are allowed to be a work in progress. please don't forget that. i may not know every dream you have or exactly where you see yourself five or ten years from now, but i genuinely hope you get to become everything you've ever wanted to be. whether that means continuing in pharm science, pursuing something completely different or discovering a passion you haven't even thought about yet, i hope you find fulfilment in whatever path you choose. and if one day you look back at your younger self, i hope you feel proud of how far you've come. thank you for coming into my life, aqilah. thank you for the conversations, the laughter, the little moments, the memories and even the difficult conversations that have taught me things about myself. thank you for allowing me to get to know you, for letting me see different sides of you and for being someone who has given me reasons to reflect on the kind of person i want to become. i know we haven't known each other for years and years, and perhaps we still have so much to discover about one another. but i don't think the length of time we've known someone determines how much they can mean to us. sometimes, a person enters your life unexpectedly and makes you realise that there are still so many beautiful things waiting to happen. i don't know what every chapter ahead of us will look like, but i hope we continue to learn about each other, celebrate each other's achievements, support each other through difficult days and create memories that we can laugh about years from now. i hope that when you think about this birthday, you remember how someone took the time to build you something from scratch rather than simply buying something off a shelf. and i hope that whenever you revisit this page, you remember that the words here came from a genuine place in my heart. lastly, i want to make a little doa for you. may allah bless you with a long life filled with barakah, good health, happiness and peace. protect you from every harm, from people who wish to disturb your peace and from difficulties that may weigh heavily on your heart. may allah ease every hardship youre facing, guide you through every uncertainty and open doors of opportunities that are good for your dunya and akhirah. grant you success in your studies, your career and every sincere ambition you carry in your heart. bless your knowledge, increase your understanding and make your efforts fruitful. when you feel tired, may allah grant you strength. when you feels lost, guide you. when you feel sad, may allah comfort you. when you doubt yourself, may allah remind you of the beautiful potential He have placed within you. ya allah, forgive her shortcomings, accept her repentance, strengthen her iman and make her among those who continuously strive to become better muslims. protect her heart from unnecessary sadness, jealousy, fear and disappointment. surround her with sincere people who bring goodness into her life, who remind her of you and who encourage her to become a better person. grant her parents and family good health, happiness and protection, and bless the people she holds close to her heart. if there are beautiful things written for her, bring them closer to her, and if there are things that are not good for her, distance them from her and replace them with something better. ya allah, grant her the kind of happiness that brings her closer to you, the kind of peace that no worldly problem can take away and the kind of success that benefits her in this life and the hereafter. ameen ya rabbal alamin. aqilah, happy 24th birthday once again. i hope this year is kinder to you. i hope you smile more, worry less, love yourself a little harder and never forget how much you are worth. you deserve beautiful things, beautiful experiences and a beautiful future. please take care of yourself, keep chasing your dreams and never stop becoming the person you want to be. and whenever you feel like the world is a little too heavy, come back to this page and read these words again. because even if the days change, the birthday passes and another year comes around, i hope this little corner of the internet will always remind you of one thing: you are someone worth celebrating, someone worth choosing, someone worth appreciating and someone who deserves to feel loved without having to question it. happy birthday, sweetie. may allah bless your 24th year and every year after this. ❤️♡
I love you, always. 💜`;

function typeLoveLetter() {
    const letter = document.getElementById("loveNote");

    if (!letter || letter.dataset.started === "true") return;

    letter.dataset.started = "true";

    let index = 0;

    function type() {
        if (index < loveMessage.length) {
            letter.textContent += loveMessage.charAt(index);
            index++;
            setTimeout(type, 45);
        }
    }

    type();
}
typeLoveLetter();
