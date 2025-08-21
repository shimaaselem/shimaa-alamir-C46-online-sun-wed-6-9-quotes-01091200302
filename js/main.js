var quotes = [
  {
    quote: "“A room without books is like a body without a soul.”",
    auther: "― Marcus Tullius Cicero"
  },
  {
    quote: "“You only live once, but if you do it right, once is enough.””",
    auther: "― Mae West"
  },
  {
    quote: "“In three words I can sum up everything I've learned about life: it goes on.”",
    auther: "― Robert Frost"
  },
  {
    quote: "“If you tell the truth, you don't have to remember anything.”",
    auther: "― Mark Twain"
  },
  {
    quote: "“To live is the rarest thing in the world. Most people exist, that is all.”",
    auther: "― Oscar Wilde"
  },
  {
    quote: "“It is better to be hated for what you are than to be loved for what you are not.”",
    auther: "― Andre Gide, Autumn Leaves"
  },
  {
    quote: "“Insanity is doing the same thing, over and over again, but expecting different results.”",
    auther: "― Narcotics Anonymous"
  },

    {
    quote: "“Without music, life would be a mistake.”",
    auther: "― Friedrich Nietzsche, Twilight of the Idols"
  },
    {
    quote: "“It is our choices, Harry, that show what we truly are, far more than our abilities.”",
    auther: "― J.K. Rowling, Harry Potter and the Chamber of Secrets"
  },

    { quote:"“As he read, I fell in love the way you fall asleep: slowly, and then all at once.”",
    auther:"― John Green, The Fault in Our Stars"
  }

]
 function getQoutes(){
  var randomNum=Math.floor(Math.random()*quotes.length)
  console.log(randomNum)
  document.getElementById("quote").innerHTML=quotes[randomNum].quote;
  document.getElementById("auther").innerHTML=quotes[randomNum].auther;
 }