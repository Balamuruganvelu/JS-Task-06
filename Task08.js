function* playlist(){
    yield "Video 1";
    yield "Video 2";
    yield "Video 3";
    yield "video 4";
    yield "Video 5";
    return "playlist Completed";
}
let gen = playlist();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);