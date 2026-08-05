let image = null;

const fileInput = document.getElementById("file");
const preview = document.getElementById("preview");
const drop = document.getElementById("drop");



// Upload

fileInput.addEventListener("change", function(e){

    loadImage(e.target.files[0]);

});



// Drag & drop

drop.addEventListener("dragover", function(e){

    e.preventDefault();

});


drop.addEventListener("drop", function(e){

    e.preventDefault();

    loadImage(e.dataTransfer.files[0]);

});




// Afbeelding laden

function loadImage(file){


    if(!file || !file.type.startsWith("image/")){

        alert("Please upload an image file");

        return;

    }



    let reader = new FileReader();



    reader.onload = function(e){


        image = new Image();


        image.onload = function(){

            preview.src = image.src;

        };


        image.src = e.target.result;


    };


    reader.readAsDataURL(file);

}





// Converter

function convert(){


    if(!image){

        alert("Upload an image first!");

        return;

    }



    let option =
    document.getElementById("format").value;



    let size = image.width;

    let output = option;



    // Minecraft modes

    if(option === "mc16"){

        size = 16;

        output = "png";

    }


    if(option === "mc32"){

        size = 32;

        output = "png";

    }


    if(option === "mc64"){

        size = 64;

        output = "png";

    }




    // Canvas maken

    let canvas =
    document.createElement("canvas");


    let ctx =
    canvas.getContext("2d");



    canvas.width = size;

    canvas.height = size;



    // Minecraft pixel look

    if(size <= 64){

        ctx.imageSmoothingEnabled = false;

    }



    // JPG achtergrond

    if(output === "jpeg"){

        ctx.fillStyle="#ffffff";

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





    let data;



    // SVG export

    if(option === "svg"){


        data =
        `
        <svg xmlns="http://www.w3.org/2000/svg"
        width="${size}"
        height="${size}">

        <image href="${canvas.toDataURL("image/png")}"
        width="${size}"
        height="${size}"/>

        </svg>
        `;


        downloadFile(
            data,
            "FileConverterProPixel.svg",
            "image/svg+xml"
        );


        return;

    }




    // HEIC waarschuwing

    if(option === "heic"){


        alert(
        "HEIC export needs an extra browser converter. PNG/JPG/WEBP work without it."
        );


        return;

    }




    let mime =
    "image/" + output;



    data =
    canvas.toDataURL(mime);



    downloadFile(
        data,
        "FileConverterProPixel."+output,
        mime
    );


}





// Download

function downloadFile(
data,
name,
type
){


    let link =
    document.getElementById("download");



    link.href = data;


    link.download = name;


    link.innerHTML =
    "⬇️ Download " + name;


}