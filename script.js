
document.addEventListener("DOMContentLoaded", function () {

  // ==================================
  // 1. PASSWORD WEBSITE
  // ==================================

  const correctPassword = "sayang15";

  const passwordPage = document.getElementById("password-page");
  const passwordInput = document.getElementById("password-input");
  const openButton = document.getElementById("open-button");
  const errorMessage = document.getElementById("error-message");
  const mainWebsite = document.getElementById("main-website");

  function openWebsite() {
    if (!passwordInput || !mainWebsite || !passwordPage) return;

    if (passwordInput.value === correctPassword) {
      passwordPage.style.display = "none";
      mainWebsite.style.display = "block";

      showChapter(0);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      if (errorMessage) {
        errorMessage.textContent = "";
      }

    } else {
      if (errorMessage) {
        errorMessage.textContent = "Password salah. Coba lagi ya ♡";
      }

      passwordInput.value = "";
      passwordInput.focus();
    }
  }

  if (openButton) {
    openButton.addEventListener("click", openWebsite);
  }

  if (passwordInput) {
    passwordInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        openWebsite();
      }
    });
  }


  // ==================================
  // 2. NAVIGASI CHAPTER
  // ==================================

  const chapters = document.querySelectorAll(".chapter");
  const backButton = document.getElementById("back-button");
  const nextButton = document.getElementById("next-button");
  const chapterNumber = document.getElementById("chapter-number");

  let currentChapter = 0;

  function showChapter(index) {
    if (chapters.length === 0) return;

    if (index < 0 || index >= chapters.length) return;

    chapters.forEach(function (chapter, i) {
      chapter.classList.remove("active");

      if (i === index) {
        chapter.classList.add("active");
      }
    });

    currentChapter = index;

    if (chapterNumber) {
      chapterNumber.textContent =
        (index + 1) + " / " + chapters.length;
    }

    if (backButton) {
      backButton.disabled = index === 0;
    }

    if (nextButton) {
      nextButton.disabled = index === chapters.length - 1;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  if (backButton) {
    backButton.addEventListener("click", function () {
      showChapter(currentChapter - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      showChapter(currentChapter + 1);
    });
  }


  // ==================================
  // 3. SLIDE CERITA CHAPTER 2
  // ==================================

  const storySlides = document.querySelectorAll(".story-slide");
  const storyPrev = document.getElementById("story-prev");
  const storyNext = document.getElementById("story-next");
  const storyCounter = document.getElementById("story-counter");

  let currentStorySlide = 0;

  function showStorySlide(index) {
    if (storySlides.length === 0) return;

    if (index < 0 || index >= storySlides.length) return;

    storySlides.forEach(function (slide, i) {
      slide.classList.remove("active");

      if (i === index) {
        slide.classList.add("active");
      }
    });

    currentStorySlide = index;

    if (storyCounter) {
      storyCounter.textContent =
        (index + 1) + " / " + storySlides.length;
    }

    if (storyPrev) {
      storyPrev.disabled = index === 0;
    }

    if (storyNext) {
      storyNext.disabled = index === storySlides.length - 1;
    }
  }

  if (storyNext) {
    storyNext.addEventListener("click", function () {
      showStorySlide(currentStorySlide + 1);
    });
  }

  if (storyPrev) {
    storyPrev.addEventListener("click", function () {
      showStorySlide(currentStorySlide - 1);
    });
  }

  showStorySlide(0);


  // ==================================
  // 4. GALERI FOTO CHAPTER 3
  // ==================================

  const memoryImages = document.querySelectorAll(".memory-card img");
  const photoModal = document.getElementById("photo-modal");
  const expandedPhoto = document.getElementById("expanded-photo");
  const photoCaption = document.getElementById("photo-caption");
  const closePhoto = document.getElementById("close-photo");

  memoryImages.forEach(function (img) {

    img.addEventListener("click", function () {

      if (!photoModal || !expandedPhoto) return;

      expandedPhoto.src = img.src;
      expandedPhoto.alt = img.alt;

      if (photoCaption) {
        const caption = img.parentElement.querySelector("p");

        photoCaption.textContent = caption
          ? caption.textContent
          : "";
      }

      photoModal.classList.add("show");
    });

  });

  function closePhotoModal() {
    if (photoModal) {
      photoModal.classList.remove("show");
    }
  }

  if (closePhoto) {
    closePhoto.addEventListener("click", closePhotoModal);
  }

  if (photoModal) {
    photoModal.addEventListener("click", function (event) {
      if (event.target === photoModal) {
        closePhotoModal();
      }
    });
  }


  // ==================================
  // 5. AMPLOP SURAT CHAPTER 4
  // ==================================

  const envelope = document.getElementById("envelope");
  const openLetterButton = document.getElementById("open-letter-button");

  if (envelope && openLetterButton) {

    openLetterButton.addEventListener("click", function () {

      envelope.classList.toggle("open");

      if (envelope.classList.contains("open")) {
        openLetterButton.textContent = "Close My Letter ♡";
      } else {
        openLetterButton.textContent = "Open My Letter ♡";
      }

    });

  }


  // ==================================
  // 6. COUNTDOWN ULANG TAHUN
  // ==================================

  function updateCountdown() {

    const birthday = new Date(2026, 11, 15, 0, 0, 0);
    const now = new Date();

    const difference = birthday - now;

    const countdownBox = document.querySelector(".countdown-box");

    if (difference <= 0) {

      if (countdownBox) {
        countdownBox.innerHTML =
          "<h2>Happy Birthday, Sayang! ♡</h2>";
      }

      return;
    }

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement) {
      daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
      hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
      minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }
  }

  updateCountdown();

  setInterval(updateCountdown, 1000);

  // ==================================
  // 7. BACKGROUND MUSIC
  // ==================================

  const backgroundMusic = document.getElementById("background-music");
  const musicButton = document.getElementById("music-button");

  if (backgroundMusic && musicButton) {

    musicButton.addEventListener("click", function () {

      if (backgroundMusic.paused) {

        backgroundMusic.play()
          .then(function () {
            musicButton.textContent = "♫ Pause Music";
          })
          .catch(function () {
            musicButton.textContent = "♫ Play Music";
            alert("Musik belum bisa diputar. Periksa file music.mp3 ya!");
          });

      } else {

        backgroundMusic.pause();
        musicButton.textContent = "♫ Play Music";

      }

    });

  }

  
// ===================================
// CHAPTER 6 - A HUNDRED LITTLE REASONS
// ===================================

const reasons = [
  "Karena senyummu selalu punya cara untuk membuat hariku terasa lebih baik.",
  "Karena tawamu menjadi salah satu suara yang ingin selalu kudengar.",
  "Karena caramu bercerita membuatku senang mendengarkan.",
  "Karena kamu memiliki keunikan yang tidak bisa digantikan siapa pun.",
  "Karena kehadiranmu membuat banyak hal sederhana terasa istimewa.",
  "Karena kamu adalah seseorang yang ingin terus kukenal lebih dalam.",
  "Karena aku senang melihatmu bahagia.",
  "Karena setiap foto dirimu menyimpan cerita yang kusukai.",
  "Karena ekspresi lucumu selalu berhasil membuatku tersenyum.",
  "Karena kamu punya cara sendiri untuk membuatku rindu.",
  "Karena aku suka mendengar cerita tentang harimu.",
  "Karena obrolan sederhana denganmu bisa menjadi kenangan.",
  "Karena kamu membuat waktu terasa berjalan begitu cepat.",
  "Karena aku suka mengetahui hal-hal kecil tentang dirimu.",
  "Karena kamu adalah bagian indah dari cerita hidupku.",
  "Karena aku menyukai caramu menjadi dirimu sendiri.",
  "Karena kamu punya banyak sisi menarik untuk kukenal.",
  "Karena aku senang ketika kamu menceritakan sesuatu dengan antusias.",
  "Karena setiap momen bersamamu terasa berharga.",
  "Karena kamu membuatku punya banyak alasan untuk tersenyum.",
  "Karena aku suka melihatmu tertawa lepas.",
  "Karena kamu tetap menjadi seseorang yang istimewa dalam hari-hariku.",
  "Karena aku menyukai caramu memandang sesuatu.",
  "Karena kamu punya cerita yang ingin terus kudengarkan.",
  "Karena aku ingin mengenal lebih banyak tentang duniamu.",
  "Karena kamu membuat kenangan sederhana terasa luar biasa.",
  "Karena aku suka ketika kita saling berbagi cerita.",
  "Karena kamu adalah seseorang yang ingin kusambut dalam setiap kabar baik.",
  "Karena aku senang bisa mengenalmu sejauh ini.",
  "Karena kamu punya tempat tersendiri dalam ceritaku.",
  "Karena aku menyukai setiap kesempatan untuk bertemu denganmu.",
  "Karena perjalanan kita memiliki banyak cerita berharga.",
  "Karena kita pernah melewati banyak hal untuk sampai di sini.",
  "Karena kesempatan mengenalmu kembali terasa begitu berarti.",
  "Karena ada banyak kenangan yang ingin kusimpan bersamamu.",
  "Karena aku suka mengingat awal mula cerita kita.",
  "Karena perjalanan kita tidak harus selalu sempurna untuk tetap berharga.",
  "Karena setiap pertemuan punya cerita tersendiri.",
  "Karena aku bersyukur atas kesempatan yang membawa kita bersama.",
  "Karena kamu adalah bagian dari bab yang ingin terus kutulis.",
  "Karena aku suka caramu menunjukkan perhatian.",
  "Karena hal kecil darimu bisa berarti besar bagiku.",
  "Karena aku menghargai waktu yang kamu luangkan.",
  "Karena kamu mau berbagi isi pikiranmu denganku.",
  "Karena aku suka ketika kamu mengingat hal-hal kecil.",
  "Karena kamu membuatku belajar memahami seseorang lebih baik.",
  "Karena kamu mengajarkanku arti menghargai kehadiran.",
  "Karena aku ingin menjadi pendengar yang baik untukmu.",
  "Karena aku ingin melihatmu mencapai hal-hal yang kamu impikan.",
  "Karena aku ingin mendukung langkah baik yang kamu pilih.",
  "Karena kamu pantas mendapatkan banyak kebahagiaan.",
  "Karena aku menyukai caramu berusaha.",
  "Karena kamu tetap punya hal-hal indah untuk diperjuangkan.",
  "Karena aku ingin merayakan pencapaian kecil maupun besarmu.",
  "Karena aku ingin mendengar cerita tentang keberhasilanmu.",
  "Karena aku suka melihatmu bersemangat tentang sesuatu.",
  "Karena kamu punya impian yang layak diperjuangkan.",
  "Karena aku ingin menjadi bagian dari orang-orang yang mendukungmu.",
  "Karena aku ingin melihatmu tumbuh menjadi versi dirimu yang kamu banggakan.",
  "Karena kamu tidak harus menjadi sempurna untuk disayangi.",
  "Karena dirimu yang apa adanya sudah begitu berarti.",
  "Karena aku menyukai caramu membuat hal sederhana menjadi menyenangkan.",
  "Karena aku suka berbagi waktu meski tanpa rencana istimewa.",
  "Karena bersamamu, diam pun tidak selalu terasa canggung.",
  "Karena aku ingin membuat lebih banyak kenangan bersamamu.",
  "Karena aku suka membayangkan cerita-cerita baik yang masih menunggu kita.",
  "Karena kamu membuat tanggal-tanggal tertentu punya arti.",
  "Karena ada banyak hal yang mengingatkanku kepadamu.",
  "Karena aku suka menyimpan foto dan kenangan tentang kita.",
  "Karena aku ingin mengenang perjalanan ini dengan senyuman.",
  "Karena kamu membuatku menghargai sebuah pertemuan.",
  "Karena aku suka caramu hadir dalam keseharianku.",
  "Karena kabar darimu selalu punya arti tersendiri.",
  "Karena aku senang mengetahui kamu baik-baik saja.",
  "Karena aku ingin mendengar lebih banyak cerita darimu.",
  "Karena aku suka ketika kita menemukan sesuatu untuk ditertawakan bersama.",
  "Karena kamu punya cara unik untuk membuat suasana lebih hidup.",
  "Karena aku ingin terus belajar tentang hal-hal yang kamu sukai.",
  "Karena aku menghargai setiap usaha kecil yang kamu lakukan.",
  "Karena aku ingin selalu menghormati perasaanmu.",
  "Karena aku ingin belajar menjadi pasangan yang lebih baik.",
  "Karena aku ingin kita saling memahami, bukan sekadar saling memiliki.",
  "Karena aku ingin tumbuh bersama tanpa kehilangan diri masing-masing.",
  "Karena aku ingin kita saling mendukung dalam keadaan apa pun.",
  "Karena aku ingin menjaga kepercayaan yang kita bangun.",
  "Karena aku ingin terus memperbaiki hal-hal yang perlu diperbaiki.",
  "Karena aku percaya cerita kita masih punya banyak halaman.",
  "Karena aku ingin mengenalmu bukan hanya hari ini, tetapi juga esok.",
  "Karena aku ingin tetap memilih untuk saling menghargai.",
  "Karena aku ingin merayakan lebih banyak ulang tahunmu.",
  "Karena aku ingin menjadi salah satu orang yang mendoakan kebahagiaanmu.",
  "Karena aku ingin melihat lebih banyak senyum di wajahmu.",
  "Karena aku bersyukur pernah dipertemukan denganmu.",
  "Karena aku bahagia memiliki kesempatan untuk menyayangimu.",
  "Karena cerita kita begitu berarti bagiku.",
  "Karena kamu adalah seseorang yang ingin terus kuperjuangkan dengan cara yang baik.",
  "Karena aku ingin terus menciptakan kenangan yang bisa kita ceritakan kembali.",
  "Karena aku menyayangimu dengan segala hal sederhana yang membuatmu menjadi dirimu.",
  "Karena dari sekian banyak alasan, satu hal yang paling sederhana adalah: kamu adalah kamu.",
  "Karena jika harus mengulang seratus alasan ini sekali lagi, aku tetap akan memilih alasan yang sama: aku menyayangimu, Sayang."
];

const reasonsGrid = document.getElementById("reasons-grid");
const reasonModal = document.getElementById("reason-modal");
const reasonNumber = document.getElementById("reason-number");
const reasonText = document.getElementById("reason-text");
const closeReason = document.getElementById("close-reason");
const reasonsProgress = document.getElementById("reasons-progress");

let openedReasons = new Set();

reasons.forEach((reason, index) => {
  const card = document.createElement("button");

  card.type = "button";
  card.className = "reason-card";
  card.textContent = String(index + 1).padStart(2, "0");

  card.addEventListener("click", function () {
    reasonNumber.textContent = String(index + 1).padStart(2, "0");
    reasonText.textContent = reason;

    reasonModal.classList.add("show");

    openedReasons.add(index);

    card.classList.add("opened");

    reasonsProgress.textContent =
      openedReasons.size + " / 100";
  });

  reasonsGrid.appendChild(card);
});

closeReason.addEventListener("click", function () {
  reasonModal.classList.remove("show");
});

reasonModal.addEventListener("click", function (event) {
  if (event.target === reasonModal) {
    reasonModal.classList.remove("show");
  }
});

  
/* =================================
   A JAR FULL OF WISHES
================================= */

const wishes = [
  "Semoga setiap pagi menyambutmu dengan alasan baru untuk tersenyum.",
  "Semoga semua impian kecil yang kamu simpan perlahan menjadi nyata.",
  "Semoga dunia selalu memperlakukanmu dengan lembut.",
  "Semoga langkahmu selalu menemukan jalan menuju kebahagiaan.",
  "Semoga kamu tidak pernah kehabisan alasan untuk percaya pada dirimu sendiri.",
  "Semoga hal-hal baik selalu menemukan jalan menuju hidupmu.",
  "Semoga hatimu selalu dipenuhi ketenangan.",
  "Semoga kamu selalu dikelilingi orang-orang yang tulus.",
  "Semoga setiap usahamu mendapatkan hasil yang indah.",
  "Semoga kamu selalu punya tempat untuk pulang dan bercerita.",
  "Semoga hari-hari sulit segera berganti dengan hari yang menyenangkan.",
  "Semoga tawamu selalu lebih banyak daripada kesedihanmu.",
  "Semoga kamu selalu merasa cukup dan berharga.",
  "Semoga semua doa baikmu menemukan jalannya.",
  "Semoga kamu selalu diberi kesehatan.",
  "Semoga setiap langkah kecilmu membawamu lebih dekat pada impian.",
  "Semoga kamu tidak kehilangan semangat untuk mencoba lagi.",
  "Semoga selalu ada kejutan manis di tengah hari-harimu.",
  "Semoga kamu bertemu banyak hal yang membuatmu bahagia.",
  "Semoga kamu selalu bangga pada dirimu sendiri.",
  "Semoga semua yang sedang kamu perjuangkan membuahkan hasil.",
  "Semoga kamu tidak terlalu keras pada dirimu sendiri.",
  "Semoga selalu ada cahaya bahkan ketika hari terasa mendung.",
  "Semoga kamu bisa menikmati setiap proses kehidupan.",
  "Semoga kebahagiaan sederhana selalu menyertaimu.",
  "Semoga kamu selalu punya keberanian untuk bermimpi.",
  "Semoga segala kekhawatiranmu perlahan menemukan jawaban.",
  "Semoga kamu bertumbuh tanpa kehilangan hal-hal indah dalam dirimu.",
  "Semoga setiap langkahmu dipenuhi keberanian.",
  "Semoga kamu selalu dikelilingi cinta yang tulus.",
  "Semoga kamu mendapatkan banyak kesempatan baik.",
  "Semoga semua perjalananmu dipenuhi cerita menyenangkan.",
  "Semoga kamu selalu punya alasan untuk bersyukur.",
  "Semoga hal yang kamu tunggu datang pada waktu terbaik.",
  "Semoga kamu tidak pernah merasa sendirian menghadapi dunia.",
  "Semoga senyummu selalu menemukan jalannya kembali.",
  "Semoga kamu bisa melihat betapa berharganya dirimu.",
  "Semoga semua rencana baikmu dimudahkan.",
  "Semoga setiap ulang tahun membawa kebahagiaan baru.",
  "Semoga kamu selalu punya mimpi yang ingin dikejar.",
  "Semoga kita bisa mengunjungi banyak tempat bersama.",
  "Semoga kita punya lebih banyak foto untuk dikenang.",
  "Semoga kita selalu punya cerita baru untuk dibagikan.",
  "Semoga kita tidak pernah bosan saling mengenal.",
  "Semoga kita bisa tertawa bersama lebih sering.",
  "Semoga setiap pertemuan kita menjadi kenangan indah.",
  "Semoga kita selalu belajar memahami satu sama lain.",
  "Semoga kita bisa merayakan banyak hal kecil bersama.",
  "Semoga hubungan ini selalu dipenuhi rasa saling menghargai.",
  "Semoga kita tetap saling mendukung dalam mengejar mimpi.",
  "Semoga kita punya banyak kesempatan untuk berjalan bersama.",
  "Semoga setiap percakapan kita selalu punya cerita.",
  "Semoga kita bisa melewati hari-hari dengan penuh pengertian.",
  "Semoga kita tidak kehabisan alasan untuk saling tersenyum.",
  "Semoga kita bisa terus menciptakan kenangan baru.",
  "Semoga kita selalu menjaga kepercayaan satu sama lain.",
  "Semoga kita tumbuh menjadi pribadi yang lebih baik bersama.",
  "Semoga ada banyak ulang tahun yang bisa kita rayakan bersama.",
  "Semoga cerita kita selalu punya halaman baru.",
  "Semoga kita tetap memilih komunikasi ketika ada kesalahpahaman.",
  "Semoga kita selalu menemukan jalan untuk saling memahami.",
  "Semoga kamu selalu merasa dihargai.",
  "Semoga kamu tidak pernah meragukan bahwa dirimu layak bahagia.",
  "Semoga kamu selalu mendapatkan istirahat yang cukup.",
  "Semoga makanan favoritmu selalu terasa lebih nikmat.",
  "Semoga lagu kesukaanmu selalu menemani hari yang baik.",
  "Semoga foto-foto yang kamu ambil menyimpan kenangan indah.",
  "Semoga kamu selalu menemukan hal baru yang kamu sukai.",
  "Semoga setiap tempat yang kamu kunjungi memberi cerita baik.",
  "Semoga kamu punya banyak waktu untuk melakukan hal yang kamu cintai.",
  "Semoga hal sederhana selalu bisa membuatmu bahagia.",
  "Semoga kamu selalu punya keberanian untuk menjadi diri sendiri.",
  "Semoga kamu tidak takut memulai sesuatu yang baru.",
  "Semoga kamu selalu menemukan alasan untuk tersenyum hari ini.",
  "Semoga kamu diberi kekuatan menghadapi setiap tantangan.",
  "Semoga kamu selalu percaya bahwa usahamu berarti.",
  "Semoga semua hal yang membuatmu khawatir perlahan membaik.",
  "Semoga kamu mendapatkan kesempatan untuk mencoba banyak hal.",
  "Semoga kamu selalu punya ruang untuk berkembang.",
  "Semoga setiap keputusan baik membawamu pada hal yang lebih indah.",
  "Semoga kamu selalu dikelilingi energi yang positif.",
  "Semoga kamu bisa menikmati masa muda dengan banyak kenangan.",
  "Semoga kamu selalu diberi kemudahan dalam belajar dan berkarya.",
  "Semoga cita-citamu semakin dekat setiap harinya.",
  "Semoga kamu selalu menemukan kebahagiaan dalam hal sederhana.",
  "Semoga kamu tidak lupa merayakan pencapaian kecilmu.",
  "Semoga kamu selalu punya alasan untuk mencintai kehidupan.",
  "Semoga hari esok membawa kabar baik untukmu.",
  "Semoga kamu selalu merasa aman menjadi dirimu sendiri.",
  "Semoga semua kebaikan yang kamu berikan kembali kepadamu.",
  "Semoga kamu selalu diberi kesempatan untuk bahagia.",
  "Semoga hidupmu dipenuhi momen yang layak dikenang.",
  "Semoga kamu terus menemukan hal-hal baru yang membuatmu kagum.",
  "Semoga semua harapan baikmu satu per satu menjadi kenyataan.",
  "Semoga kamu selalu tahu bahwa keberadaanmu berarti.",
  "Semoga perjalananmu ke depan dipenuhi hal-hal indah.",
  "Semoga kita masih bisa menulis banyak cerita bersama.",
  "Semoga aku bisa terus melihatmu tersenyum.",
  "Dan semoga, di antara semua harapan itu, kita masih diberi waktu untuk saling menemani."
];

const wishButton = document.getElementById("wish-button");
const wishResult = document.getElementById("wish-result");
const wishText = document.getElementById("wish-text");

let remainingWishes = [...wishes];

if (wishButton && wishResult && wishText) {

  wishButton.addEventListener("click", function () {

    if (remainingWishes.length === 0) {
      wishText.textContent =
        "Seratus harapan telah terbuka. Namun, masih ada begitu banyak doa baik yang ingin Abill berikan untukmu. ♡";

      wishResult.classList.add("show");
      wishButton.textContent = "All Wishes Opened ♡";
      wishButton.disabled = true;
      return;
    }

    const randomIndex = Math.floor(
      Math.random() * remainingWishes.length
    );

    const selectedWish = remainingWishes.splice(
      randomIndex, 1
    )[0];

    
// ANIMASI KERTAS KELUAR DARI TOPLES
const papers = document.querySelectorAll(".jar-paper");

const randomPaper = papers[
  Math.floor(Math.random() * papers.length)
];

randomPaper.classList.remove("flying");

void randomPaper.offsetWidth;

randomPaper.classList.add("flying");

setTimeout(function () {
  randomPaper.classList.remove("flying");
}, 1000);

// ANIMASI HATI
const jarSection = document.querySelector(".wish-jar-section");

const heart = document.createElement("span");

heart.className = "wish-floating-heart";
heart.textContent = "♡";
heart.style.left = "50%";
heart.style.top = "120px";

jarSection.appendChild(heart);

setTimeout(function () {
  heart.remove();
}, 1600);


    wishText.textContent = selectedWish;
    wishResult.classList.remove("show");

    void wishResult.offsetWidth;

    wishResult.classList.add("show");

    if (remainingWishes.length === 0) {
      wishButton.textContent = "Last Little Wish ♡";
    }

  });

}

});
