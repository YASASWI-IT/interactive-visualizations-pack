const grid = document.getElementById("grid");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");

const rows = 20;
const cols = 20;

let cells = [];
let startNode = null;
let endNode = null;

let draggingStart = false;
let draggingEnd = false;

// Create grid
function createGrid() {
    grid.innerHTML = "";
    cells = [];

    for (let i = 0; i < rows * cols; i++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");

        cell.addEventListener("mousedown", () => handleMouseDown(cell));
        cell.addEventListener("mouseover", () => handleMouseOver(cell));

        grid.appendChild(cell);
        cells.push(cell);
    }

    startNode = cells[0];
    endNode = cells[cells.length - 1];

    startNode.classList.add("start");
    endNode.classList.add("end");
}

// Mouse controls
function handleMouseDown(cell) {
    if (cell === startNode) draggingStart = true;
    else if (cell === endNode) draggingEnd = true;
    else toggleWall(cell);
}

function handleMouseOver(cell) {
    if (draggingStart && cell !== endNode && !cell.classList.contains("wall")) {
        startNode.classList.remove("start");
        startNode = cell;
        startNode.classList.add("start");
    }

    if (draggingEnd && cell !== startNode && !cell.classList.contains("wall")) {
        endNode.classList.remove("end");
        endNode = cell;
        endNode.classList.add("end");
    }
}

window.addEventListener("mouseup", () => {
    draggingStart = false;
    draggingEnd = false;
});

// Toggle wall
function toggleWall(cell) {
    if (cell === startNode || cell === endNode) return;
    cell.classList.toggle("wall");
}

// Dijkstra Algorithm
async function dijkstra() {
    let unvisited = new Set(cells);
    let distances = new Map();
    let previous = new Map();

    cells.forEach(cell => distances.set(cell, Infinity));
    distances.set(startNode, 0);

    while (unvisited.size > 0) {

        let current = getLowestDistanceNode(unvisited, distances);

        if (!current) break;

        unvisited.delete(current);

        if (current === endNode) break;

        let neighbors = getNeighbors(current);

        for (let neighbor of neighbors) {
            if (neighbor.classList.contains("wall")) continue;

            let alt = distances.get(current) + 1;

            if (alt < distances.get(neighbor)) {
                distances.set(neighbor, alt);
                previous.set(neighbor, current);
            }

            if (neighbor !== startNode && neighbor !== endNode) {
                neighbor.classList.add("visited");
            }
        }

        await sleep(15);
    }

    drawPath(previous);
}

// lowest node
function getLowestDistanceNode(unvisited, distances) {
    let lowest = null;
    let lowestDist = Infinity;

    for (let node of unvisited) {
        let dist = distances.get(node);
        if (dist < lowestDist) {
            lowestDist = dist;
            lowest = node;
        }
    }

    return lowest;
}

// neighbors
function getNeighbors(cell) {
    let index = cells.indexOf(cell);
    let neighbors = [];

    let directions = [-1, 1, -cols, cols];

    for (let d of directions) {
        let newIndex = index + d;
        if (newIndex >= 0 && newIndex < cells.length) {
            neighbors.push(cells[newIndex]);
        }
    }

    return neighbors;
}

// draw path
function drawPath(previous) {
    let current = endNode;

    while (previous.has(current)) {
        current = previous.get(current);

        if (current !== startNode) {
            current.classList.add("path");
        }
    }
}

// sleep
function sleep(ms) {
    return new Promise(res => setTimeout(res, ms));
}

// reset
function resetGrid() {
    createGrid();
}

// events
startBtn.addEventListener("click", dijkstra);
resetBtn.addEventListener("click", resetGrid);

createGrid();