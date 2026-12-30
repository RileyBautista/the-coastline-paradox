const partitionSlider = document.getElementById("curve-slider");
const curveSliderOutput = document.getElementById("curve-slider-output");
const adjustableCurveImage = document.getElementById("adjustable-curve");

let numPartitions, approxTotalLength, partitionLength;

curveDemo();

partitionSlider.oninput = function(){
    curveDemo();
    console.log(partitionSlider.value);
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