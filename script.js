let image = null;

let fileSize = 0;


const fileInput =
document.getElementById("file");


const dropZone =
document.getElementById("dropZone");


const originalPreview =
document.getElementById("originalPreview");


const resultPreview =
document.getElementById("resultPreview");


const info =
document.getElementById("info");





fileInput.addEventListener(
"change",
e=>{

loadImage(e.target.files[0]);

});





dropZone.addEventListener(
"dragover",
e=>{

e.preventDefault();

});





dropZone.addEventListener(
"drop",
e=>{

e.preventDefault();


loadImage(
e.dataTransfer.files[0]
);

});






function loadImage(file){


if(!file)return;


fileSize=file.size;



let reader =
new FileReader();



reader.onload=e=>{


image=new Image();



image.onload=()=>{


originalPreview.src=image.src;


info.innerHTML=
"Original: "
+image.width+
"x"+
image.height;


};



image.src=e.target.result;


};



reader.readAsDataURL(file);


}






function convert(){


if(!image){

alert(
"Upload an image first!"
);

return;

}



let option =
document.getElementById("format").value;



let size=image.width;


let format=option;




if(option==="mc16"){

size=16;

format="png";

}


if(option==="mc32"){

size=32;

format="png";

}


if(option==="mc64"){

size=64;

format="png";

}





let canvas =
document.createElement("canvas");


canvas.width=size;

canvas.height=size;



let ctx =
canvas.getContext("2d");


ctx.imageSmoothingEnabled=false;





let bg =
document.getElementById("background").value;



if(bg==="white"){

ctx.fillStyle="white";

ctx.fillRect(0,0,size,size);

}



if(bg==="black"){

ctx.fillStyle="black";

ctx.fillRect(0,0,size,size);

}



if(bg==="custom"){

ctx.fillStyle=
document.getElementById("color").value;


ctx.fillRect(0,0,size,size);

}





ctx.drawImage(
image,
0,
0,
size,
size
);





let mime="image/png";


if(format==="jpeg")
mime="image/jpeg";


if(format==="webp")
mime="image/webp";




let data =
canvas.toDataURL(mime);



resultPreview.src=data;




info.innerHTML=

"Original: "
+image.width+
"x"+
image.height+

"<br>Converted: "
+size+
"x"+
size+

"<br>Size: "
+Math.round(fileSize/1024)
+" KB";





let download =
document.getElementById("download");


download.href=data;


download.download=
"FileConverterProPixel."+format;


download.innerHTML=
"⬇️ Download "
+format.toUpperCase();



}