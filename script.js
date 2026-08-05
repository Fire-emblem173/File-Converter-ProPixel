let image = null;


const file =
document.getElementById("file");


const preview =
document.getElementById("preview");


const drop =
document.getElementById("drop");



file.addEventListener(
"change",
function(e){

loadImage(e.target.files[0]);

});



drop.addEventListener(
"dragover",
function(e){

e.preventDefault();

});



drop.addEventListener(
"drop",
function(e){

e.preventDefault();

loadImage(e.dataTransfer.files[0]);

});




function loadImage(file){


if(!file) return;



let reader =
new FileReader();



reader.onload=function(e){


image=new Image();


image.onload=function(){

preview.src=image.src;

};


image.src=e.target.result;


};


reader.readAsDataURL(file);


}





function convert(){


if(!image){

alert("Upload an image first!");

return;

}



let option =
document.getElementById("format").value;



let size=image.width;



let type="png";



if(option==="mc16"){

size=16;

}



if(option==="mc32"){

size=32;

}



if(option==="mc64"){

size=64;

}



if(option==="jpeg"){

type="jpeg";

}



if(option==="webp"){

type="webp";

}



let canvas =
document.createElement("canvas");



canvas.width=size;

canvas.height=size;



let ctx =
canvas.getContext("2d");



ctx.imageSmoothingEnabled=false;



if(type==="jpeg"){

ctx.fillStyle="white";

ctx.fillRect(
0,
0,
size,
size
);

}



ctx.drawImage(
image,
0,
0,
size,
size
);



let data =
canvas.toDataURL(
"image/"+type
);



let download =
document.getElementById("download");



download.href=data;


download.download =
"PixelConvert_"+size+"x"+size+"."+type;



download.innerHTML =
"⬇️ Download image";


}