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
            <div>
                <h2>${word.word}</h2>
                <p>${word.definition}</p>
                <img src="${word.pictureUrl}">
            </div>
            `;
            wordSectionStr += wordHtmlStr;
        }

        const htmlStr = `
        <div class="${this.color}">
            <h1>${this.emotion}</h1>
            <p>${this.description}</p>
            <div>
                ${wordSectionStr}
            </div>
        </div>
        `;

        return htmlStr;
    }

    getHtmlEmotionWordContainerString() {
        const htmlStr = `
        <div class="${this.color} text-white text-center w-full px-8 pt-4 pb-8 space-y-2 border-2 border-blue-500"">
            <h1 class="text-3xl font-bold">${this.emotion}</h1>
            <p class="text-4xl">${this.emoji}</p>
            <p class="text-sm">${this.description}</p>
            <a href="#${this.emotion}"></a>
        </div>
        `;

        return htmlStr;
    }
}

const wordEmotionHashMap = {
    "happy": new EmotionObject("happy", "feeling or showing pleasure or contentment.", "bg-pink-300", ["bling"], "🥳")
};

const emotionWordContainer = document.getElementById("emotion-word-container");
const emotionDetailContainer = document.getElementById("emotion-detail-container");
Object.keys(wordEmotionHashMap).map(key => {
    emotionWordContainer.innerHTML += wordEmotionHashMap[key].getHtmlEmotionWordContainerString();
    emotionDetailContainer.innerHTML += wordEmotionHashMap[key].getHtmlEmotionDetailContainerString();
});
