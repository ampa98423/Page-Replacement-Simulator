function run() {

    var input = document.getElementById("input").value.trim();
    var frameSize = parseInt(document.getElementById("framesize").value);
    var algo = document.getElementById("algo").value;

    var pages = input.split(/\s+/);

    var frames = [];
    var pointer = 0;
    var lastUsed = {};

    var output = document.getElementById("output");
    output.innerHTML = "";

    var hits = 0;
    var faults = 0;

    for (var i = 0; i < pages.length; i++) {

        var page = pages[i];
        var found = false;

        for (var j = 0; j < frames.length; j++) {
            if (frames[j] == page) {
                found = true;
                break;
            }
        }

        if (algo == "LRU") {
            lastUsed[page] = i;
        }

        if (found) {
            hits++;
        } else {
            faults++;

            if (frames.length < frameSize) {
                frames.push(page);
            } else {

                if (algo == "FIFO") {

                    frames[pointer] = page;
                    pointer = (pointer + 1) % frameSize;
                }

                else if (algo == "LRU") {

                    var lruIndex = 0;
                    var min = Infinity;

                    for (var x = 0; x < frames.length; x++) {
                        var p = frames[x];

                        if (lastUsed[p] < min) {
                            min = lastUsed[p];
                            lruIndex = x;
                        }
                    }

                    frames[lruIndex] = page;
                }

                else if (algo == "OPT") {

                    var replaceIndex = 0;
                    var farthest = -1;

                    for (var x = 0; x < frames.length; x++) {

                        var p = frames[x];
                        var nextUse = Infinity;

                        for (var y = i + 1; y < pages.length; y++) {
                            if (pages[y] == p) {
                                nextUse = y;
                                break;
                            }
                        }

                        if (nextUse > farthest) {
                            farthest = nextUse;
                            replaceIndex = x;
                        }
                    }

                    frames[replaceIndex] = page;
                }
            }
        }

        var line = document.createElement("div");
        line.className = "line";

        var pageCol = document.createElement("span");
        pageCol.className = "col";
        pageCol.innerHTML = page;

        var frameCol = document.createElement("span");
        frameCol.className = "col";
        frameCol.innerHTML = frames.join(",");

        var statusCol = document.createElement("span");
        statusCol.className = "col " + (found ? "hit" : "fault");
        statusCol.innerHTML = found ? "HIT" : "FAULT";

        line.appendChild(pageCol);
        line.appendChild(frameCol);
        line.appendChild(statusCol);

        output.appendChild(line);
    }

    var hitLine = document.createElement("p");
    hitLine.className = "summary";
    hitLine.innerHTML = "Total Hits: " + hits;

    var faultLine = document.createElement("p");
    faultLine.className = "summary";
    faultLine.innerHTML = "Total Faults: " + faults;

    output.appendChild(hitLine);
    output.appendChild(faultLine);
}