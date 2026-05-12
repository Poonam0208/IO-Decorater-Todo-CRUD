import { Injectable } from "@angular/core";


@Injectable({
    providedIn : 'root'
})

export class UuiService{
    uuid() :string{
        return Date.now().toString()
    }

}