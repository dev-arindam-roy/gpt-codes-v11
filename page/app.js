window.onload = function() {

// Initialize JointJS graph and paper
var graph = new joint.dia.Graph();

var paper = new joint.dia.Paper({
    el: document.getElementById('paper'),
    model: graph,
    width: window.innerWidth - 320,
    height: window.innerHeight,
    gridSize: 10,
    drawGrid: true,
    background: { color: '#f0f0f0' }
});

// Tables data
var currentTable = { name: '', fields: [] };
var tables = [];

// DOM elements
var tableNameInput = document.getElementById('tableName');
var fieldNameInput = document.getElementById('fieldName');
var fieldTypeSelect = document.getElementById('fieldType');
var currentFieldsList = document.getElementById('currentFields');
var addFieldBtn = document.getElementById('addField');
var createTableBtn = document.getElementById('createTable');
var exportSVGBtn = document.getElementById('exportSVG');
var exportHTMLBtn = document.getElementById('exportHTML');

// Add field to current table
addFieldBtn.onclick = function() {
    var fieldName = fieldNameInput.value.trim();
    var fieldType = fieldTypeSelect.value;
    if (!fieldName) { alert('Field name required'); return; }
    currentTable.fields.push({ name: fieldName, type: fieldType });
    renderCurrentFields();
    fieldNameInput.value = '';
};

// Render current fields list
function renderCurrentFields() {
    currentFieldsList.innerHTML = '';
    currentTable.fields.forEach(function(f) {
        var li = document.createElement('li');
        li.textContent = f.name + " (" + f.type + ")";
        currentFieldsList.appendChild(li);
    });
}

// Create table element in JointJS
function createTableElement(table, index) {
    var tableHeight = 30 + table.fields.length * 25;

    var tableRect = new joint.shapes.basic.Rect({
        position: { x: 50 + index * 250, y: 50 },
        size: { width: 200, height: tableHeight },
        attrs: {
            rect: { fill: '#ffffff', stroke: '#007bff', 'stroke-width': 2 },
            text: { text: table.name, 'ref-x': .5, 'ref-y': 0.2, 'y-alignment': 'middle', 'x-alignment': 'middle', 'font-weight': 'bold', fill: '#007bff' }
        }
    });
    graph.addCell(tableRect);

    table.fields.forEach(function(f, i){
        var fieldRect = new joint.shapes.basic.Rect({
            position: { x: 50 + index * 250, y: 50 + 30 + i*25 },
            size: { width: 200, height: 25 },
            attrs: {
                rect: { fill: '#e9f0ff', stroke: '#cccccc', 'stroke-width': 1 },
                text: { text: f.name + ": " + f.type, 'ref-x': .5, 'ref-y': 0.5, 'y-alignment': 'middle', 'x-alignment': 'middle', fill: '#000000', 'font-size': 12 }
            }
        });
        graph.addCell(fieldRect);
    });
}

// Create table button click
createTableBtn.onclick = function() {
    var tableName = tableNameInput.value.trim();
    if (!tableName) { alert('Table name required'); return; }
    if (currentTable.fields.length === 0) { alert('Add at least one field'); return; }

    currentTable.name = tableName;
    tables.push(JSON.parse(JSON.stringify(currentTable)));
    createTableElement(currentTable, tables.length - 1);

    // Reset current table
    currentTable = { name: '', fields: [] };
    renderCurrentFields();
    tableNameInput.value = '';
};

// Export SVG
exportSVGBtn.onclick = function() {
    var svgContent = paper.svg.outerHTML;
    var blob = new Blob([svgContent], { type: 'image/svg+xml' });
    saveAs(blob, 'diagram.svg');
};

// Export HTML
exportHTMLBtn.onclick = function() {
    var html = `
    <!DOCTYPE html>
    <html>
    <head><title>ERD Export</title></head>
    <body>
    <h1>Entity Relationship Diagram</h1>
    ${paper.svg.outerHTML}
    </body>
    </html>`;
    var blob = new Blob([html], { type: 'text/html' });
    saveAs(blob, 'erd.html');
};
}