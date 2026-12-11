$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

    
ListaH.forEach(function (ele, index, array){
    
      var fila ="<tr data-letra="+ele.letra+"><td data-index="+index+">"+ele.Titulo+"</td><td class='text-center text-danger tiempo'>"+ele.hVictoria+"</td>";
            fila+="<td>"+ele.Tono+" <button class='btn btn-sm btn-outline-warning ms-2 btnSH' data-toggle='tooltip' data-bs-placement='right' title='Agregar'><i class='fa fa-sticky-note'></i></button></td>"
    fila+="</tr>";
      $(".tabla-himnario tbody").append(fila);

    });

    $(".tabla-himnario").dataTable({  
        dom: 'Bfrtip',
        language :{'url':'js/Spanish.json'}
        // paging:false,
        // searching: false,
        // ordering: false,
        // info:false,
        //buttons: [
        //  {
            //extend: 'excelHtml5',
            //title: '',
            //filename: `Reporte ${nameFile}`,
            //className: 'btn btn-success',
            //text:'Descargar Reporte <i class="fa fa-file-excel-o"></i>',
            //titleAttr: 'Excel'
        //  },
          //{ extend: 'copyHtml5', text: 'Copiar', title: ''}
        //]
      });

        $(".tabla-himnario tbody tr td:first-child").click(function(event) {
            var index = $(this).attr("data-index");
            
            fetch("himnos/himno"+index+".html?v=1.1")
              .then(response => response.text())
              .then(data => {
                document.getElementById("contenedor").innerHTML = data;
                $("p.coro span").html("<i>CORO</i>")
                himno();
              });
        });

function himno(){
  $(".botonesHimno button").click(function(event) {
    var verso = $(this).attr("data-verso");
    console.log(verso)
    $(this).addClass('active').siblings('button').removeClass('active');
    $("p[data-verso=v"+verso+"]").removeClass('d-none').siblings('p.estrofa').addClass('d-none');
  });

}

himno();

$(".btnSH").click(function(event) {
  let padre = $(this).parents("tr")
  let titulo = $(padre).children('td:first-child').text();
  let indexP = $(padre).children('td:first-child').attr("data-index");
  $(".himnos-dia").append("<div class='btn-group'><i class='btn btn-sm btn-dark fa fa-trash text-danger'></i><button class='btn btn-sm btn-dark btn-list' data-index='"+indexP+"'>"+titulo+"</button></div>")
  //console.log(titulo+" - "+indexP);
    $(".btn-list").click(function(event) {
      /* Act on the event */
      let indexL = $(this).attr("data-index");
      fetch("himnos/himno"+indexL+".html?v=2")
      .then(response => response.text())
      .then(data => {
        document.getElementById("contenedor").innerHTML = data;
        $("p.coro span").html("<i>CORO</i>")
        himno();
      });
    });

    $(".btn-group i").click(function(event) {
      /* Act on the event */
      let div = $(this).parent("div.btn-group");
      $(div).remove()
    });
});