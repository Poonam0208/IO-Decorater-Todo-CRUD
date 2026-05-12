import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { UuiService } from '../services/uuid.services';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges{


  @ViewChild('todoItem') todoItem !: ElementRef
  @ViewChild('isComplted') isComplted !: ElementRef

  @Input() getEditObj !: Itodo
  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitUpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  isEditMode : boolean = false


  constructor(
    private _uuiService : UuiService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
    if(!!changes['getEditObj'].currentValue){
          this.isEditMode = true
          this.todoItem.nativeElement.value = this.getEditObj.todoItem
          this.isComplted.nativeElement.value = this.getEditObj.isComplted
    }
  }

  ngOnInit(): void {
    console.log(this.getEditObj)
  }

  onTodoAdd(){
     let val :string = this.todoItem.nativeElement.value

    if(val.length > 0){
    let NEW_TODO : Itodo ={
      todoItem : this.todoItem.nativeElement.value,
      isComplted : this.isComplted.nativeElement.value === 'true' ? true : false,
      todoId :  this._uuiService.uuid()
    }

    this.todoItem.nativeElement.value = ''
    this.isComplted.nativeElement.value = 'true'
    this.emitNewTodo.emit(NEW_TODO)
    console.log(NEW_TODO)
  }

  }

   onTodoUpdate(){
   let  UPDATE_OBJ : Itodo ={
    todoItem : this.todoItem.nativeElement.value,
    isComplted : this.isComplted.nativeElement.value,
    todoId : this.getEditObj.todoId
   } 
   this.emitUpdateTodo.emit(UPDATE_OBJ)
   this.todoItem.nativeElement.value = ''
   this.isComplted.nativeElement.value = true
   this.isEditMode = false
  }

  
}



