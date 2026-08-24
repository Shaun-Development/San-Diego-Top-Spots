$(document).ready(function () {
    
    $.getJSON("data.json", function buildTable(data) {
        for (let spot of data) {
            let newRow = `
                <tr>
                    <td>${spot.name}</td>
                    <td>${spot.description}</td>
                    <td><a href="https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}" target="-blank">Open in Google Maps</a></td>
                </tr>
            `;
            $("#table-body").append(newRow);
        }
    });
});