const wordEmotionHashMap = {
    "happy": happy
};
const dictionary = {
    "bling": "flashy, ostentatious jewelry",
}
const pictureDictionary = {
    "bling": "https://cdn.pixabay.com/photo/2017/12/30/13/37/happy-new-year-3050088_1280.jpg",
}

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

    constructor(emotion, description, color, onomatopoeia) {
        this.emotion = emotion;
        this.description = description;
        this.color = color;
        this.onomatopoeia = onomatopoeia;
    }

    getOnomatopoeiaWords() {
        const wordArray = [];
        for (const word of this.onomatopoeia) {
            wordArray.push(new Word(word, dictionary[word], pictureDictionary[word]));
        }
        return wordArray;
    }

    getHtmlContainerString() {
        return "";
    }
}

const happy = new EmotionObject("happy", "feeling or showing pleasure or contentment.", "bg-red-300", ["bling", "chatter", "chant", "giggle"]);