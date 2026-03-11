let srt = "";

function showOptions() {
	const newCaptionInfo = document.getElementById("newCaptionInfo");
	
	if (newCaptionInfo.style.display === "block"){
		newCaptionInfo.style.display = "none";
		document.getElementById("showOptionsBtn").innerHTML = "New Caption";
	} else {
		newCaptionInfo.style.display = "block";
		document.getElementById("showOptionsBtn").innerHTML = "Close";
	}
}
 
function addCaption() {
	let startTime = document.getElementById("startTime");
	let endTime = document.getElementById("endTime");
	let captionValue = document.getElementById("captionValue");

	newSrt(startTime.value, endTime.value, captionValue.value);

	showOptions();
}

function secToSrtTime(timeInSeconds) {
    var pad = function(num, size) { return ('000' + num).slice(size * -1); },
    time = parseFloat(timeInSeconds).toFixed(3),
    hours = Math.floor(time / 60 / 60),
    minutes = Math.floor(time / 60) % 60,
    seconds = Math.floor(time - minutes * 60),
    milliseconds = time.slice(-3);

    return pad(hours, 2) + ':' + pad(minutes, 2) + ':' + pad(seconds, 2) + ',' + pad(milliseconds, 3);
}

function newSrt(st, et, cv) {
	let newLines = "";

	let srtNum = srt.split("-->").length;
	newLines = newLines.concat(srtNum.toString());
	newLines = newLines.concat("\n");

	newLines = newLines.concat(st);
	newLines = newLines.concat(" --> ");
	newLines = newLines.concat(et);
	newLines = newLines.concat("\n");

	newLines = newLines.concat(cv);
	newLines = newLines.concat("\n\n");

	srt = srt.concat(newLines);

	updateSrtCode(srt);
}

function updateSrtCode(value) {
	document.getElementById("srtCode").innerHTML = "";
	document.getElementById("srtCode").innerHTML = value;
	let srtCode = document.getElementById("srtCode");

	srtCode.style.height = "";
	srtCode.style.height = srtCode.scrollHeight + "px";
}

function srtClicked() {
	let srtCode = document.getElementById("srtCode");
	
	srtCode.style.height = "";
	srtCode.style.height = srtCode.scrollHeight + "px";

	srt = srtCode.value;
}

function copySrt() {
	let code = document.getElementById("srtCode");

	navigator.clipboard.writeText(code.value).then(() => {
        alert("Code Copied!");
    });
}

function downloadText(filename, text) {
  var element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
  element.setAttribute('download', filename);

  element.style.display = 'none';
  document.body.appendChild(element);

  element.click();

  document.body.removeChild(element);
}

function download(data, filename, type) {
    var file = new Blob([data], {type: type});
    if (window.navigator.msSaveOrOpenBlob)
        window.navigator.msSaveOrOpenBlob(file, filename);
    else {
        var a = document.createElement("a"),
                url = URL.createObjectURL(file);
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function() {
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);  
        }, 0); 
    }
}

function downloadSrt() {
	let code = document.getElementById("srtCode");

	if (confirm("Are you sure you want to download? (captions.srt)")){
		download(code.value, "captions.srt", "text/html");
	}
}

function downloadTxt() {
	let code = document.getElementById("srtCode");

	if (confirm("Are you sure you want to download? (captions.txt)")){
		downloadText("captions.txt", code.value);
	}
}

function downloadOther() {
	let code = document.getElementById("srtCode");
	let filetype = prompt("What filetype (and name)?", "captions.txt");

	if (confirm("Are you sure you want to download? (" + filetype + ")")){
		download(code.value, filetype, "text/html");
	}
}

function loadVideo() {
  	const uploadFile = document.getElementById("uploadFile");
  	const video = document.getElementById("video");
  	const hideVideoBtn = document.getElementById("hideVideoBtn");
  	const videoBr = document.getElementById("videoBr");
  	const currentTimestampBox = document.getElementById("currentTimestampBox");
  	const fs = new FileReader;

  	fs.onload = () => {
    	video.innerHTML = `<source src="${fs.result}">\n\tYour browser does not support HTML5 videos.\n</source>`;
 	 }
  	fs.readAsDataURL(uploadFile.files[0]);

  	video.style.display = "block";
  	document.getElementById("hideVideoBtn").innerHTML = "Hide Reference Video";
  	hideVideoBtn.style.display = "block";
  	currentTimestampBox.style.display = "block";
  	videoBr.removeAttribute("hidden");
  	document.getElementById("uploadLabel").innerHTML = "Change Video";

  	video.addEventListener('timeupdate', function() {
		let newStartTime = secToSrtTime(video.currentTime);

    	document.getElementById("currentTimestamp").innerHTML = newStartTime;
	});
}

function hideVideo() {
	const video = document.getElementById("video");
  	const videoBr = document.getElementById("videoBr");
	
	if (video.style.display === "none") {
		video.style.display = "block";
  		videoBr.removeAttribute("hidden");
		document.getElementById("hideVideoBtn").innerHTML = "Hide Reference Video";
	} else {
		video.style.display = "none";
		videoBr.setAttribute("hidden", "");
		document.getElementById("hideVideoBtn").innerHTML = "Show Reference Video";
	}
}

window.onbeforeunload = function(){
	return 1
};