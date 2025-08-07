import { dictionary, pictureDictionary } from './module.js';

// 各感情をあらわす単語（ex. happyの場合、bling, chant, chatter)
class Word {
    word;
    definition;
    pictureUrl;

    constructor(word, definition, pictureUrl) {
        this.word = word;
        this.definition = definition;
        this.pictureUrl = pictureUrl;
    }
}

class EmotionObject {
    emotion;
    description;
    color;
    onomatopoeia;
    emoji;

    constructor(emotion, description, color, onomatopoeia, emoji) {
        this.emotion = emotion;
        this.description = description;
        this.color = color;
        this.onomatopoeia = onomatopoeia;
        this.emoji = emoji;
    }

    getOnomatopoeiaWords() {
        const wordArray = [];
        for (const word of this.onomatopoeia) {
            wordArray.push(new Word(word, dictionary[word], pictureDictionary[word]));
        }
        return wordArray;
    }

    getHtmlEmotionDetailContainerString() {
        let wordSectionStr = "";
        for (const word of this.getOnomatopoeiaWords()) {
            const wordHtmlStr = `
            <div class="bg-white text-black flex flex-row p-1 items-center lg:w-5/12">
                <div class="w-8/12 p-3">
                    <h2 class="text-2xl mb-4 font-semibold">${word.word}</h2>
                    <p>${word.definition}</p>
                </div>
                <div class="w-4/12">
                    <img src="${word.pictureUrl}">
                </div>
            </div>
            `;
            wordSectionStr += wordHtmlStr;
        }

        const htmlStr = `
        <div class="${this.color} text-white px-4 py-6" id="${this.emotion}">
            <div class="px-4 mb-8">
                <h1 class="text-3xl font-bold mb-2">${this.emotion}</h1>
                <p>${this.description}</p>
            </div>
            <div class="space-y-4 lg:flex lg:flex-row lg:flex-wrap lg:justify-between lg:items-strech lg:space-y-0 lg:gap-4">
                ${wordSectionStr}
            </div>
        </div>
        `;

        return htmlStr;
    }

    getHtmlEmotionWordContainerString() {
        const htmlStr = `
        <a href="#${this.emotion}" class="block lg:w-3/12 lg:max-w-full lg:min-h-60">
            <div class="${this.color} text-white text-center w-full px-8 pt-6 pb-8 h-full flex flex-col justify-center gap-4">
                <h1 class="text-3xl font-bold">${this.emotion}</h1>
                <p class="text-4xl">${this.emoji}</p>
                <p class="text-sm">${this.description}</p>
            </div>
        </a>
        `;

        return htmlStr;
    }
}

const wordEmotionHashMap = {
    "happy": new EmotionObject("happy", "feeling or showing pleasure or contentment.", "bg-pink-300", ["bling", "chatter", "chant", "giggle"], "🥳"),
    "bad": new EmotionObject("bad", "not such as to be hoped for or desired; unpleasant or unwelcome.", "bg-blue-300", ["ahem", "clatter", "clunk"], "😰"),
    "fearful": new EmotionObject("fearful", "feeling afraid; showing fear or anxiety.", "bg-green-500", ["buzz", "caw", "crawl"], "😖"),
    "angry": new EmotionObject("angry", "feeling or showing strong annoyance, displeasure, or hostility; full of anger.", "bg-red-500", ["bark", "grunt", "roar", "whack", "smack", "hiss"], "😠"),
    "surprised": new EmotionObject("surprised", "to feel mild astonishment or shock.", "bg-purple-500", ["boom", "honk", "zing"], "😲"),
    "sad": new EmotionObject("sad", "feeling or showing sorrow; unhappy.", "bg-gray-300", ["bawl", "whine", "waah"], "🥺"),
    "disgusted": new EmotionObject("disgusted", "feeling or showing strong annoyance, displeasure, or hostility; full of anger.", "bg-orange-300", ["flick", "gargle", "oink"], "😒")
};

const emotionWordContainer = document.getElementById("emotion-word-container");
const emotionDetailContainer = document.getElementById("emotion-detail-container");
Object.keys(wordEmotionHashMap).map(key => {
    emotionWordContainer.innerHTML += wordEmotionHashMap[key].getHtmlEmotionWordContainerString();
    emotionDetailContainer.innerHTML += wordEmotionHashMap[key].getHtmlEmotionDetailContainerString();
});
