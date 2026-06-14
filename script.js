

document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var search = document.getElementsByClassName("search_bar")[0];
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value !== "none") {
      search.style.display = "block";
    } else {
      search.style.display = "none";
    }
  });
});


document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var physics_t = document.getElementById("physics_t");
  
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value === "Physics") {
      physics_t.style.display = "block";
    } else {
      physics_t.style.display = "none";
    }
  });
});
document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var algabra_1_t = document.getElementById("algabra_1_t");
  
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value === "Algabra 1") {
      algabra_1_t.style.display = "block";
    } else {
      algabra_1_t.style.display = "none";
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var algabra_2_t = document.getElementById("algabra_2_t");
  
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value === "Algabra 2") {
      algabra_2_t.style.display = "block";
    } else {
      algabra_2_t.style.display = "none";
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var Geometry_t = document.getElementById("Geometry_t");
  
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value === "Geometry") {
      Geometry_t.style.display = "block";
    } else {
      Geometry_t.style.display = "none";
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  var classes = document.getElementById("class_select");
  var stats_t = document.getElementById("stats_t");
  
  classes.addEventListener("change", function() {
    var c_value = classes.value;
    if (c_value === "stats") {
      stats_t.style.display = "block";
    } else {
      stats_t.style.display = "none";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".search-input").forEach((inputField) => {
    const tableRows = inputField
      .closest("table")
      .querySelectorAll("tbody > tr");
    const headerCell = inputField.closest("th");
    const otherHeaderCells = headerCell.closest("tr").children;
    const columnIndex = Array.from(otherHeaderCells).indexOf(headerCell);
    const searchableCells = Array.from(tableRows).map(
      (row) => row.querySelectorAll("td")[columnIndex]
    );

    inputField.addEventListener("input", () => {
      const searchQuery = inputField.value.toLowerCase();

      for (const tableCell of searchableCells) {
        const row = tableCell.closest("tr");
        const value = tableCell.textContent.toLowerCase().replace(",", "");

        row.style.visibility = null;

        if (value.search(searchQuery) === -1) {
          row.style.visibility = "collapse";
        }
      }
    });
  });
});


