class Tarea{
    constructor(titulo, descripcion){
      this.titulo = titulo;
      this.descripcion = descripcion;
      this.completa = false;
    }

    marcarCompleta(){
      this.completa = true;
    }

    marcarPendiente(){
      this.completa = false;
    }
  }

  class GestorTareas{
    constructor(){
      this.tareas = [];
      this.cargar();
    }

    agregar(tarea){
      this.tareas.push(tarea);
      this.guardar();
    }

    eliminar(indice){
      this.tareas.splice(indice, 1);
      this.guardar();
    }

    guardar(){
      localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }

    cargar(){
      let datos = localStorage.getItem("tareas");
      if(datos){
        let arreglo = JSON.parse(datos);
        this.tareas = [];
        for(let i = 0; i < arreglo.length; i++){
          let t = new Tarea(arreglo[i].titulo, arreglo[i].descripcion);
          t.completa = arreglo[i].completa;
          this.tareas.push(t);
        }
      }
    }
  }
  let gestor = new GestorTareas();

  function agregarTarea(){
    let titulo = document.getElementById("titulo").value;
    let descripcion = document.getElementById("descripcion").value;

    if(titulo === ""){
      alert("Escriba un título");
      return;
    }

    let nueva = new Tarea(titulo, descripcion);
    gestor.agregar(nueva);

    document.getElementById("titulo").value = "";
    document.getElementById("descripcion").value = "";

    mostrarTareas();
  }

  function mostrarTareas(){
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for(let i = 0; i < gestor.tareas.length; i++){
      let tarea = gestor.tareas[i];

      let div = document.createElement("div");
      div.className = "tarea";

      if(tarea.completa){
        div.classList.add("completa");
      }

      div.innerHTML = "<strong>" + tarea.titulo + "</strong><br>" + tarea.descripcion;

      let btnCompleta = document.createElement("button");
      btnCompleta.textContent = "Completar";
      btnCompleta.onclick = function(){
        tarea.marcarCompleta();
        gestor.guardar();
        mostrarTareas();
      };

      let btnEliminar = document.createElement("button");
      btnEliminar.textContent = "Eliminar";
      btnEliminar.onclick = function(){
        gestor.eliminar(i);
        mostrarTareas();
      };

      div.appendChild(btnCompleta);
      div.appendChild(btnEliminar);
      lista.appendChild(div);
    }
  }

  mostrarTareas();