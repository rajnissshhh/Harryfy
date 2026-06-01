console.log('Welcome to spotify');

// Songs array
//hello
let songs = [
    {songName:"Watermelon Sugar", filepath:'Harry Styles - Watermelon Sugar (Official Video).mp3', coverpath:'Watermelon_Sugar_-_Harry_Styles.png'},
    {songName:"Watermelon Sugar", filepath:'Harry Styles - Watermelon Sugar (Official Video).mp3', coverpath:'Watermelon_Sugar_-_Harry_Styles.png'}
];

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio(songs[songIndex].filepath); // start with first song
let masterPlay = document.getElementById('masterplay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let songitems = Array.from(document.getElementsByClassName('songitem'));

// Play / Pause
masterPlay.addEventListener('click', () => {
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        gif.style.opacity = 0;
    }
});

// Set song data in UI
songitems.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverpath;
    element.getElementsByClassName('songname')[0].innerText = songs[i].songName;
    // Ensure each play button has the correct class
    let playBtn = element.querySelector('i');
    playBtn.classList.add('songitemplay');
    playBtn.id = i; // assign id for index
});

// Progress bar update
audioElement.addEventListener('timeupdate', () => {
    if(audioElement.duration){
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myprogressbar.value = progress;
    }
});

// Seek
myprogressbar.addEventListener('change', () => {
    audioElement.currentTime = myprogressbar.value * audioElement.duration / 100;
});

// Reset all play buttons
const makeAllPlay = () => {
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element) => {
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
    });
};

// Individual song play
Array.from(document.getElementsByClassName('songitemplay')).forEach((element) => {
    element.addEventListener('click', (e) => {

        makeAllPlay();

        songIndex = parseInt(e.target.id); // set current song index

        e.target.classList.remove('fa-play');
        e.target.classList.add('fa-pause');

        audioElement.src = songs[songIndex].filepath; // use real song file path
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;

        // Update song info in bottom bar
        document.querySelector('.songinfo').innerHTML = `
            <img src="${songs[songIndex].coverpath}" width="50px" id="gif"> ${songs[songIndex].songName}
        `;
    });
});