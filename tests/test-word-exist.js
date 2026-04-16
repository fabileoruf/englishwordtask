import {wordExist} from '../index.js';

// defining values for sentence and word
var sentence = "I speak enGlish";
var word = "english";

// executing the word search with case sensitive
var exist =  sentence.includes(word);
console.log(exist);

//executing the search with case insensitive
var existWithFunc = wordExist(sentence, word);
console.log(existWithFunc);


//verificar se a palavra existe na sentença
word="futebol";
existWithFunc = wordExist(sentence, word);
console.log(existWithFunc); 