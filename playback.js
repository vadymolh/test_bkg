const video = document.querySelector('#back-video');
const btn = document.querySelector("#pause-btn");


btn.addEventListener("click", control);


function control (e){
	// console.dir(video);

	if (video.paused) {
		video.play()
		btn.innerHTML = "Pause";
	} else {
		video.pause()
		btn.innerHTML ="Play";
	}


}