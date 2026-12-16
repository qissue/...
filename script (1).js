const message = `assalamualaikum nyell..i hope you read this even though I know you won't reply to me .

maybe one day, i'll get used to not having you around. maybe one day, it won't hurt as much as it does now. but no matter how much time passes, i'll never forget you or the memories we made together. every little moment, every laugh, every conversation, and every memory we shared will always mean something to me. thank you because you choose to stay with me at my lowest .though you left me without a words.

i genuinely appreciate every single moment i got to spend with you. thank you for being a part of my life, even if it was only for a little while.

i'll always wish you the best, and if life ever brings us back to each other, i hope it'll be at a time when we can finally make things right.

until then, take care of yourself. you will always have a special place in my heart. i love you .happy birthday .`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
