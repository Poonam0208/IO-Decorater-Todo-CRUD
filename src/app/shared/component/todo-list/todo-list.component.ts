import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { config } from 'rxjs';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

 @Input() getTodo !: Array<Itodo>
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()

  @Output() emitEditTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
    
  }


  onTodoRemove(id : string){

    let config = new MatDialogConfig()
    config.width = '400px',
    config.disableClose = true
    config.data = `Are you sure, you want to remove the todo with id ${id}`
    console.log(id);
    
   let MatDialogRef =  this._dialog.open(GetConfirmComponent, config)

    MatDialogRef .afterClosed()
           .subscribe((getConfirmation: boolean) =>{
            if(getConfirmation === true){
                  this.emitRemoveId.emit(id) 
            }
           })
  }

  onEdit(EditTodo : Itodo){
      console.log(EditTodo);
      this.emitEditTodo.emit(EditTodo);
  }
}
