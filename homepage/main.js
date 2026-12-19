// Set the date we're counting down to
var countDownDate = new Date("Jul 14, 2027 00:00:00").getTime();

// Update the count down every 1 second
var x = setInterval(function() {

  // Get today's date and time
  var now = new Date().getTime();
    
  // Find the distance between now and the count down date
  var distance = countDownDate - now;
    
  // Time calculations for days, hours, minutes and seconds
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
  // Output the result in an element with id="demo"
  document.getElementById("bday").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";
    
  // If the count down is over, write some text 
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("bday").innerHTML = "TODAY YAY :D";
  }
}, 1000);

var playingAnimalSound;
var mobileOrTouch = window.matchMedia("(max-width: 500px), (hover: none)");

function stopAnimalSound(audio) {
  audio.pause();
  if (audio.readyState > 0) {
    audio.currentTime = 0;
  }
  if (playingAnimalSound === audio) {
    playingAnimalSound = null;
  }
}

function playAnimalSound(audio) {
  if (mobileOrTouch.matches) {
    return;
  }
  if (playingAnimalSound && playingAnimalSound !== audio) {
    stopAnimalSound(playingAnimalSound);
  }
  if (audio.readyState > 0) {
    audio.currentTime = 0;
  }
  playingAnimalSound = audio;
  audio.play().catch(function(error) {
    console.error("Could not play animal call audio:", error);
  });
}

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll("[data-animal-sound]").forEach(function(animalLink) {
    var audio = new Audio();
    audio.preload = "none";
    audio.src = animalLink.dataset.animalSound;

    animalLink.addEventListener("pointerenter", function(event) {
      if (event.pointerType !== "touch") {
        playAnimalSound(audio);
      }
    });
    animalLink.addEventListener("pointerleave", function() {
      stopAnimalSound(audio);
    });
    animalLink.addEventListener("focus", function() {
      playAnimalSound(audio);
    });
    animalLink.addEventListener("blur", function() {
      stopAnimalSound(audio);
    });
  });

  mobileOrTouch.addEventListener("change", function(event) {
    if (event.matches && playingAnimalSound) {
      stopAnimalSound(playingAnimalSound);
    }
  });
});

const toggleThemeButton = document.getElementById("theme-toggle");
let isEnabled = false;
if (toggleThemeButton) {
    toggleThemeButton.hidden = false;
    toggleThemeButton.addEventListener("click", function () {
      isEnabled = !isEnabled;
      if (isEnabled) {
        document.documentElement.style.setProperty('--primary-bg-color', '#181216');
        document.documentElement.style.setProperty('--primary-color', '#f3d9e8');
        document.documentElement.style.setProperty('--text-color', '#30202a');
        document.documentElement.style.setProperty('--secondary', '#59324f');
        document.documentElement.style.setProperty('--headings', '#f4b2e2');
      } else {
        document.documentElement.style.setProperty('--primary-bg-color', '#1A1423');
        document.documentElement.style.setProperty('--primary-color', '#C9C9EE');
        document.documentElement.style.setProperty('--text-color', '#053225');
        document.documentElement.style.setProperty('--secondary', '#336699');
        document.documentElement.style.setProperty('--headings', '#23F0C7');
      }
    });
}