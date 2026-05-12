import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { SnackBarService } from '../services/snaackBar.services';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr : Array<Itodo> = [
        {
            todoItem : 'Angular',
            todoId : '123',
            isComplted : true
        },

         {
            todoItem : 'TypeScript',
            todoId : '124',
            isComplted : false
        },

         {
            todoItem : 'JavaScript',
            todoId : '125',
            isComplted : true
        }
    ]

  editTodoObj !: Itodo

  constructor(
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {

    
  }

  getNewTodo(todo : Itodo){
    this.todoArr.push(todo)

    this._snackBar.openSnackBar(`The new Todo Item ${todo.todoItem} is Addedd Successfully !!!`);
    
  }

  getRemoveId(id: string){
    let GET_INDEX = this.todoArr.findIndex(t=> t.todoId === id)
    let removeItem = this.todoArr.splice(GET_INDEX,1)
    this._snackBar.openSnackBar(`The todo Item ${removeItem[0].todoItem} is removed Successfully !!!`)

  }

  getEditTodo(EditTodo : Itodo){
    console.log(EditTodo)
    this.editTodoObj = EditTodo
  }

  getUpdateTodo(UpdateTodo : Itodo){
      let GET_INDEX = this.todoArr.findIndex(t => t.todoId === UpdateTodo.todoId)
      this.todoArr[GET_INDEX] = UpdateTodo
      this._snackBar.openSnackBar(`The todo Item ${UpdateTodo.todoItem} is Update successfully !!!`)
  }
}
