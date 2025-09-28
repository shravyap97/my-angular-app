import { Component } from '@angular/core';
import { Book } from '../book';
import { BookService } from '../book.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-book',
  templateUrl: './update-book.component.html',
  styleUrls: ['./update-book.component.css']
})
export class UpdateBookComponent {

  declare id:number;

  book:Book=new Book();

  constructor(private bookService: BookService,  private route:ActivatedRoute  , private router: Router){  }

  ngOnInit():void{
    this.id=this.route.snapshot.params['id'];

    this.bookService.getBookById(this.id).subscribe({ next:(data)=> {
      this.book=data;
    },
    error: (error) => {
      console.log(error);

    }
  });
    
  }

  onSubmit(){
    this.bookService.updateBook(this.id,this.book).subscribe({ next : (data) => {
      this.goToBookList();
    },
    error: (error) => { 
      console.log(error);
    } });
  
  }
 

  goToBookList(){
    this.router.navigate(['/books']);
  }


}
