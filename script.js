const partitionSlider = document.getElementById("curve-slider");
const curveSliderOutput = document.getElementById("curve-slider-output");
const adjustableCurveImage = document.getElementById("adjustable-curve");
const coastlineSlider = document.getElementById("coastline-slider");
const coastlineOutput = document.getElementById("coastline-output");
const coastlineImage = document.getElementById("coastline-image");

let numPartitions, approxTotalLength, partitionLength;
let coastlineLength, coastlinePartitionLength;

curveDemo();
coastlineDemo();

partitionSlider.oninput = function(){
    curveDemo();
    console.log(partitionSlider.value);
}

coastlineSlider.oninput = function(){
    coastlineDemo();
}

function coastlineDemo(){
    switch (Number(coastlineSlider.value)){
        case 1:
            coastlineLength = 2350;
            coastlinePartitionLength = 200;
            break;
        case 2: 
            coastlineLength = 2775;
            coastlinePartitionLength = 100;
            break;
        case 3: 
            coastlineLength = 3425;
            coastlinePartitionLength = 50;
            break;
    }

    coastlineOutput.innerHTML = `Coastline Length: ` + coastlineLength + `km <br>
                                 Partition Length: ` + coastlinePartitionLength + `km`;
    coastlineImage.src = `assets/uk/` + coastlineSlider.value + `.png`;
}

function curveDemo(){
    switch (Number(partitionSlider.value)){
        case 0:
            numPartitions = 1;
            approxTotalLength = 23;
            partitionLength = 23;
            break;
        
        case 2:
            numPartitions = 3;
            approxTotalLength = 24;
            partitionLength = 11;
            break;

        case 4:
            numPartitions = 4;
            approxTotalLength = 26;
            partitionLength = 8;
            break;
        
        case 6:
            numPartitions = 6;
            approxTotalLength = 28;
            partitionLength = 5;
            break;

        case 8:
            numPartitions = 10;
            approxTotalLength = 29;
            partitionLength = 3;
            break;
    }
    curveSliderOutput.innerHTML = ` Number of Partitions: `+ numPartitions +`<br>
                                    Partition Length: `+ partitionLength +` <br>
                                    Approximate Size: `+ approxTotalLength  
    adjustableCurveImage.src = `assets/different-arcs/` + Number(partitionSlider.value) + `.png`;
}