alert("Hello")


$.get($("#myChart").data("url"), function(data) {
    var ctx = $("#myChart").get(0).getContext("2d");
    new Chart(ctx, {
        type: 'line', data: data
    });
});