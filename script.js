const qoutes=["'It always seems impossible until it's done'.",
    "'The only way to do great work is to love what you do'.",
    "'Life is really simple,but we insist on making it complicated'.",
    "'Choose to be optimistic, it feels better'.",
    "'Choose to be optimistic, it feels better'.",
    "'The journey of a thousand miles begins with a single step'.",
    "'In the beginning, God created the heavens and the earth'."
]
function newQoute(){
    const randomText=Math.floor(Math.random()*qoutes.length);
   document.getElementById("qoute").innerText=qoutes[randomText];
}